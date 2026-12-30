// Read-only audit of the rendered, indexable HTML. No crawler requests or
// dependencies; scores are diagnostics, not ranking promises or Yoast scores.
const fs = require("node:fs");
const path = require("node:path");
const ENT = { amp:"&",quot:'"',apos:"'",lt:"<",gt:">",nbsp:" ",ndash:"–",mdash:"—",rsquo:"’",ldquo:"“",rdquo:"”",hellip:"…" };
const decode = s => String(s || "").replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (m, key) => {
  if (key[0] !== "#") return ENT[key] || m;
  const n = key[1].toLowerCase() === "x" ? parseInt(key.slice(2),16) : +key.slice(1);
  return Number.isInteger(n) && n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : m;
});
const withoutCode = s => s.replace(/<!--[^]*?-->|<script\b[^]*?<\/script>|<style\b[^]*?<\/style>|<svg\b[^]*?<\/svg>|<template\b[^]*?<\/template>/gi, " ");
const plain = s => decode(withoutCode(String(s || "")).replace(/<[^>]*>/g," ")).replace(/\s+/g," ").trim();
const words = s => (String(s).match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) || []).length;
const attrs = tag => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4]??"")]));
const elements = (html,tag) => [...html.matchAll(new RegExp("<"+tag+"\\b[^>]*>","gi"))].map(m=>attrs(m[0]));
const canonicalPath = p => p === "/" ? "/" : p.replace(/\/$/,"");
const focusRoutes = {
  "/": [/(?:ERP|CRM)/i, /MENA|Middle East|الشرق الأوسط|المنطقة/i],
  "/solutions/erp-solutions-lebanon": [/ERP|تخطيط موارد/i,/Lebanon|لبنان/i],
  "/solutions/erp-software-saudi-arabia": [/ERP|تخطيط موارد/i,/Saudi|السعودي/i],
  "/solutions/erp-software-uae": [/ERP|تخطيط موارد/i,/UAE|Dubai|Emirates|الإمارات|دبي/i],
  "/solutions/erp-software-iraq": [/ERP|تخطيط موارد/i,/Iraq|العراق/i],
  "/solutions/erp-software-kuwait": [/ERP|تخطيط موارد/i,/Kuwait|الكويت/i],
  "/solutions/erp-software-qatar": [/ERP|تخطيط موارد/i,/Qatar|قطر/i],
  "/solutions/erp-software-bahrain": [/ERP|تخطيط موارد/i,/Bahrain|البحرين/i],
  "/solutions/crm-software-lebanon": [/CRM|إدارة (?:علاقات )?العملاء/i,/Lebanon|لبنان/i],
  "/solutions/crm-software-saudi-arabia": [/CRM|إدارة (?:علاقات )?العملاء/i,/Saudi|السعودي/i],
  "/solutions/crm-software-uae": [/CRM|إدارة (?:علاقات )?العملاء/i,/UAE|Dubai|Emirates|الإمارات|دبي/i],
  "/solutions/accounting-mena": [/accounting|محاسب/i,/MENA|Saudi|UAE|Lebanon|السعودي|الإمارات|لبنان|(?:ال|لل)شرق الأوسط/i],
  "/solutions/inventory-management-software": [/inventory|stock|مخزون/i],
  "/solutions/human-resource-software": [/HR|human resource|موارد بشرية|الموارد البشرية/i],
  "/blog/best-erp-software-saudi-arabia": [/ERP/i,/Saudi|السعودي/i],
  "/blog/best-erp-software-uae-dubai": [/ERP/i,/UAE|Dubai|الإمارات|دبي/i],
  "/blog/best-crm-software-saudi-arabia": [/CRM|إدارة (?:علاقات )?العملاء/i,/Saudi|السعودية/i],
  "/blog/best-crm-software-uae": [/CRM|إدارة (?:علاقات )?العملاء/i,/UAE|Dubai|الإمارات|دبي/i],
  "/blog/business-software-buying-guide-mena": [/business software|برامج الأعمال/i,/MENA|Middle East|الشرق الأوسط|المنطقة/i],
  "/blog/best-crm-software-lebanon-middle-east": [/CRM|إدارة (?:علاقات )?العملاء/i,/Lebanon|Middle East|لبنان|الشرق الأوسط/i]
};
function audit(dist, domain="https://www.csp4tech.com", {log=console.log, strict=false}={}) {
  const xml=fs.readFileSync(path.join(dist,"sitemap.xml"),"utf8");
  const locs=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1]));
  const indexed=new Set(locs.map(x=>canonicalPath(new URL(x).pathname)));
  const results=[], findings={}, emptyImages={}, titles=new Map(), descriptions=new Map();
  const push=(id,route,data={})=>{const f=findings[id] ||= {occurrences:0,routes:new Set(),examples:[]};f.occurrences++;f.routes.add(route);if(f.examples.length<6)f.examples.push({route,...data});};
  const fileFor=route=>[path.join(dist,route.slice(1)+".html"),path.join(dist,route.slice(1),"index.html"),path.join(dist,route.slice(1))].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());
  const size=route=>path.join(dist,route.replace(/^\//,""));
  const exists=p=> !!fileFor(p)|| (fs.existsSync(size(p))&&fs.statSync(size(p)).isFile())||["/markets/lebanon","/ar/markets/lebanon"].includes(p);
  const linkTargets=new Map();
  for(const loc of locs) {
    const route=canonicalPath(new URL(loc).pathname),ar=route==="/ar"||route.startsWith("/ar/"),lang=ar?"ar":"en";
    const f=fileFor(route); if(!f){push("sitemap-file-missing",route);continue}
    const html=fs.readFileSync(f,"utf8"),head=html.split("</head>")[0],m=html.match(/<main\b[^>]*>([^]*?)<\/main>/i);
    const main=m?withoutCode(m[1]):"",title=plain(head.match(/<title\b[^>]*>([^]*?)<\/title>/i)?.[1]),meta=elements(head,"meta"),links=elements(head,"link");
    const desc=meta.find(x=>x.name==="description")?.content||"",can=links.find(x=>x.rel==="canonical")?.href,robots=meta.find(x=>x.name==="robots")?.content||"";
    const alternates=Object.fromEntries(links.filter(x=>x.rel==="alternate"&&x.hreflang).map(x=>[x.hreflang,x.href]));
    const headings=[...main.matchAll(/<h([1-6])\b[^>]*>([^]*?)<\/h\1>/gi)].map(x=>({level:+x[1],text:plain(x[2])}));
    const h1=headings.filter(h=>h.level===1),mainWords=words(plain(main));
    const firstH1=main.match(/<h1\b[^>]*>[^]*?<\/h1>/i),after=firstH1?main.slice(firstH1.index+firstH1[0].length):main;
    const paragraphs=[...after.matchAll(/<p\b[^>]*>([^]*?)<\/p>/gi)].map(x=>plain(x[1])).filter(x=>words(x)>=8);
    const intro=paragraphs[0]||"",longSentenceCount=ar?0:paragraphs.flatMap(p=>p.split(/[.!?]+(?:\s|$)/)).filter(s=>words(s)>35).length;
    const longParagraphs=paragraphs.filter(p=>words(p)>80).length;
    if(!m)push("main-missing",route);
    if(!title)push("title-missing",route);else if(title.length>65)push("title-length-hint",route,{length:title.length,value:title});else if(title.length<25)push("title-short-hint",route,{length:title.length,value:title});
    if(!desc)push("description-missing",route);else if(desc.length>175||desc.length<95)push("description-length-hint",route,{length:desc.length,value:desc});
    if(title){const k=lang+":"+title.toLowerCase();(titles.get(k)||titles.set(k,[]).get(k)).push(route)}
    if(desc){const k=lang+":"+desc.toLowerCase();(descriptions.get(k)||descriptions.set(k,[]).get(k)).push(route)}
    if(can!==domain+route)push("canonical-mismatch",route,{canonical:can});
    if(/noindex/i.test(robots))push("sitemap-noindex",route);
    if(!new RegExp('<html[^>]*\\blang="'+lang+'"','i').test(html))push("language-mismatch",route);
    const en=ar?(route==="/ar"?"/":route.slice(3)):route,other=ar?en:(route==="/" ? "/ar" : "/ar"+route);
    if(indexed.has(other)&&(alternates.en!==domain+en||alternates.ar!==domain+(en==="/" ? "/ar" : "/ar"+en)))push("hreflang-mismatch",route,{alternates});
    if(h1.length!==1)push("h1-count",route,{count:h1.length});
    if(h1.some(h=>!h.text))push("empty-h1",route);
    let prior=0;for(const h of headings){if(prior&&h.level>prior+1)push("heading-level-jump",route,{from:prior,to:h.level,text:h.text.slice(0,100)});prior=h.level;}
    if(mainWords<150&&!["/contact-us","/ar/contact-us"].includes(route))push("short-main-review",route,{words:mainWords});
    if(longParagraphs)push("long-paragraph-review",route,{count:longParagraphs});
    if(longSentenceCount)push("long-sentence-review",route,{count:longSentenceCount});
    const focus=focusRoutes[en];if(focus){
      for(const [field,value] of [["title",title],["h1",h1.map(x=>x.text).join(" ")],["intro",intro],["description",desc]]) {
        if(focus.some(re=>!re.test(value)))push("focus-"+field+"-review",route,{value:value.slice(0,160)});
      }
    }
    const allImgs=elements(withoutCode(html),"img"),mainImgs=elements(main,"img");
    for(const img of allImgs)if(!Object.hasOwn(img,"alt"))push("image-alt-attribute-missing",route,{src:img.src||""});
    for(const img of mainImgs)if(/\/images\/home\/solutions\/[^/]+\.webp$/i.test(img.src||"")&&!img.alt?.trim())push("informative-screen-alt-missing",route,{src:img.src});
    for(const img of mainImgs)if(/\/images\/home\/solutions\/[^/]+\.webp$/i.test(img.src||"")&&ar&&img.alt?.trim()&&!/[\u0600-\u06ff]/.test(img.alt))push("informative-screen-alt-unlocalized",route,{src:img.src,alt:img.alt});
    for(const img of mainImgs)if(Object.hasOwn(img,"alt")&&!img.alt.trim()&&img["aria-hidden"]!=="true"){
      const bucket=(img.src||"").split("/").slice(0,4).join("/");const g=emptyImages[bucket] ||= {count:0,example:"",route:""};g.count++;if(!g.example){g.example=img.src||"";g.route=route}
    }
    // An image-only link needs a name: a decorative image beside visible text does not.
    for(const a of main.matchAll(/<a\b([^>]*)>([^]*?)<\/a>/gi)){
      const at=attrs("<a "+a[1]+">"),imgs=elements(a[2],"img");
      if(imgs.length&&!plain(a[2])&&!at["aria-label"]&&!at["aria-labelledby"]&&!imgs.some(i=>i.alt?.trim())&&at["aria-hidden"]!=="true")push("unnamed-image-link",route,{href:at.href,src:imgs[0].src});
    }
    const hrefs=elements(main,"a").map(a=>a.href).filter(Boolean);
    for(const href of new Set(hrefs)){
      if(href.startsWith("#")||/(?:mailto:|tel:|javascript:)/i.test(href))continue;
      let u;try{u=new URL(href,domain+route)}catch{continue}
      if(u.origin!==domain)continue;
      const target=canonicalPath(decodeURIComponent(u.pathname));
      if(!linkTargets.has(target))linkTargets.set(target,exists(target));
      if(!linkTargets.get(target))push("internal-link-target-missing",route,{href});
    }
    results.push({route,lang,mainWords,titleLength:title.length,descriptionLength:desc.length,allImages:allImgs.length,missingAlt:allImgs.filter(i=>!Object.hasOwn(i,"alt")).length,emptyAlt:allImgs.filter(i=>Object.hasOwn(i,"alt")&&!i.alt.trim()).length,mainImages:mainImgs.length,mainEmpty:mainImgs.filter(i=>Object.hasOwn(i,"alt")&&!i.alt.trim()).length,focus:!!focus});
  }
  for(const [value,routes] of titles)if(routes.length>1)for(const route of routes)push("duplicate-title",route,{value:value.slice(3,100),others:routes.filter(x=>x!==route).slice(0,3)});
  for(const [value,routes] of descriptions)if(routes.length>1)for(const route of routes)push("duplicate-description",route,{value:value.slice(3,100),others:routes.filter(x=>x!==route).slice(0,3)});
  const sum=k=>results.reduce((n,r)=>n+r[k],0);
  const summary={sitemapUrls:locs.length,uniqueUrls:indexed.size,scanned:results.length,en:results.filter(r=>r.lang==="en").length,ar:results.filter(r=>r.lang==="ar").length,focusPages:results.filter(r=>r.focus).length,allImages:sum("allImages"),missingAltAttributes:sum("missingAlt"),emptyAlts:sum("emptyAlt"),mainImages:sum("mainImages"),mainEmptyAlts:sum("mainEmpty")};
  log("ONPAGE_SUMMARY "+JSON.stringify(summary));
  const issues={};for(const [id,f] of Object.entries(findings).sort()) {issues[id]={pages:f.routes.size,occurrences:f.occurrences,examples:f.examples};log("ONPAGE_ISSUE "+JSON.stringify({id,...issues[id]}))}
  log("ONPAGE_EMPTY_IMAGE_GROUPS "+JSON.stringify(Object.entries(emptyImages).sort((a,b)=>b[1].count-a[1].count).slice(0,14).map(([group,v])=>({group,...v}))));
  if(strict){
    const blocking=["sitemap-file-missing","main-missing","title-missing","description-missing","canonical-mismatch","sitemap-noindex","language-mismatch","hreflang-mismatch","h1-count","empty-h1","image-alt-attribute-missing","informative-screen-alt-missing","informative-screen-alt-unlocalized","unnamed-image-link","internal-link-target-missing"];
    const fails=blocking.filter(k=>issues[k]?.occurrences);
    if(fails.length)throw new Error("On-page required checks failed: "+fails.join(", "));
  }
  return {summary,issues,emptyImages};
}
module.exports={audit,plain,words,attrs,focusRoutes};
if(require.main===module) audit(path.resolve(process.argv[2]||"dist"),"https://www.csp4tech.com",{strict:process.argv.includes("--strict")});
