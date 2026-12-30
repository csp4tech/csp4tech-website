// Regression tests for regional content, localized destinations, and rendered sections.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { sections, marketGrowth } = require("../templates/marketGrowth");
const arPages = require("../data/ar/pages");
const { plain } = require("./audit-onpage");
const translations = new Set(fs.readFileSync(path.join(__dirname,"../data/ar/regional.txt"),"utf8").split("\n").filter(s=>s.includes(" => ")).map(s=>s.split(" => ")[0]));
function validateSource(){
  assert.equal(Object.keys(sections).length,18);
  assert.equal(marketGrowth("/missing"),"");
  for(const [route,section] of Object.entries(sections)){
    assert.ok(arPages[route],"Missing Arabic route: "+route);
    assert.ok(section.items.length || section.lead,"Empty guidance: "+route);
    const html=marketGrowth(route);
    assert.ok(html.startsWith('<section data-market-growth="true">'));
    const links=new Set();
    for(const [label,href] of section.links){
      assert.ok(arPages[href],"Missing localized destination: "+href);
      assert.notEqual(href,route,"Self link: "+route);
      assert.ok(!links.has(href),"Duplicate destination: "+route+" "+href);links.add(href);
      assert.ok(html.includes('href="'+href+'"'));
    }
    for(const copy of [section.heading,section.lead,...section.items.flat(),...section.links.map(l=>l[0])].filter(Boolean))assert.ok(translations.has(copy),"Missing translation: "+copy);
  }
}
function verifyRendered(dist) {
  validateSource();
  const fileFor=route=>[path.join(dist,route.slice(1)+".html"),path.join(dist,route.slice(1),"index.html")].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());
  const block=html=>html.match(/<section data-market-growth="true">([\s\S]*?)<\/section>/)?.[1];
  let pages=0,links=0;
  for(const [route,section] of Object.entries(sections)){
    for(const localized of [false,true]){
      const renderedRoute=localized?arPages[route].path:route;
      const filename=fileFor(renderedRoute);assert.ok(filename,"Missing generated route: "+renderedRoute);
      const source=fs.readFileSync(filename,"utf8"),html=block(source);
      assert.ok(html,"Missing growth section: "+renderedRoute);
      const content=plain(html);
      if(localized) {
        assert.match(content,/[\u0600-\u06ff]/,"Unlocalized content: "+renderedRoute);
        for(const copy of [section.heading,section.lead,...section.items.flat()].filter(Boolean))assert.ok(!content.includes(copy),"Unlocalized copy: "+renderedRoute+" "+copy);
      }else{
        assert.ok(content.includes(section.heading),"Heading missing: "+renderedRoute);
      }
      for(const [,href] of section.links){
        const target=localized?arPages[href].path:href;
        assert.ok(html.includes('href="'+target+'"'),"Missing rendered link: "+renderedRoute+" -> "+target);
        links++;
      }
      pages++;
    }
  }
  console.log("MENA_GROWTH_SUMMARY "+JSON.stringify({sections:Object.keys(sections).length,localizedPages:pages,localizedLinks:links}));
}
module.exports={validateSource,verifyRendered};
if(require.main===module){validateSource();if(process.argv[2])verifyRendered(path.resolve(process.argv[2]));console.log("Market growth regression tests passed.");}
