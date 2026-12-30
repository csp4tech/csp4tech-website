const assert=require("node:assert/strict");
const fs=require("node:fs");
const os=require("node:os");
const path=require("node:path");
const {audit}=require("./audit-onpage");
const domain="https://www.csp4tech.com",dir=fs.mkdtempSync(path.join(os.tmpdir(),"onpage-"));
const en='<html lang="en"><head><title>ERP and CRM solutions for MENA</title><meta name="description" content="ERP and CRM solutions for MENA. Choose a platform based on business needs, integration, governance, implementation and support."><link rel="canonical" href="'+domain+'/"><link rel="alternate" hreflang="en" href="'+domain+'/"><link rel="alternate" hreflang="ar" href="'+domain+'/ar"></head><body><main><h1>ERP and CRM solutions for MENA</h1><p>ERP and CRM solutions for MENA businesses help teams choose their software.</p><h2>Selection criteria</h2><img src="/images/logo.svg" alt="" aria-hidden="true"><img src="/images/home/solutions/crm.webp" alt="Illustrative sales pipeline"></main></body></html>';
const ar=en.replace('lang="en"','lang="ar"').replace('rel="canonical" href="'+domain+'/"','rel="canonical" href="'+domain+'/ar"').replace('alt="Illustrative sales pipeline"','alt="مثال على مراحل المبيعات"');
try{
  fs.mkdirSync(path.join(dir,"ar"));fs.writeFileSync(path.join(dir,"sitemap.xml"),'<urlset><url><loc>'+domain+'/</loc></url><url><loc>'+domain+'/ar</loc></url></urlset>');
  fs.writeFileSync(path.join(dir,"index.html"),en);fs.writeFileSync(path.join(dir,"ar","index.html"),ar);
  const run=()=>audit(dir,domain,{log:()=>{},strict:true});
  assert.equal(run().summary.scanned,2);assert.equal(run().summary.missingAltAttributes,0);assert.equal(run().summary.emptyAlts,2);
  fs.writeFileSync(path.join(dir,"index.html"),en.replace(' alt=""',''));
  assert.throws(run,/image-alt-attribute-missing/);
  fs.writeFileSync(path.join(dir,"index.html"),en.replace('alt="Illustrative sales pipeline"','alt=""'));
  assert.throws(run,/informative-screen-alt-missing/);
  fs.writeFileSync(path.join(dir,"index.html"),en.replace('rel="canonical" href="'+domain+'/"','rel="canonical" href="'+domain+'/wrong"'));
  assert.throws(run,/canonical-mismatch/);
  fs.writeFileSync(path.join(dir,"index.html"),en);
  fs.writeFileSync(path.join(dir,"ar","index.html"),ar.replace('مثال على مراحل المبيعات','Illustrative sales pipeline'));
  assert.throws(run,/informative-screen-alt-unlocalized/);
  fs.writeFileSync(path.join(dir,"ar","index.html"),ar);
  assert.equal(run().summary.scanned,2);
  console.log("On-page audit fixture tests passed.");
}finally{fs.rmSync(dir,{recursive:true,force:true})}
