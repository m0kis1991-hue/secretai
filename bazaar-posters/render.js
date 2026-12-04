const { chromium } = require('playwright');
const path=require('path');
(async()=>{
  const files=process.argv.slice(2); const scale=+process.env.SCALE||1;
  const b=await chromium.launch();
  for(const f of files){
    const p=await b.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:scale});
    p.on('console',m=>console.log(f,m.text())); p.on('pageerror',e=>console.log(f,'ERR',e.message));
    await p.goto('file://'+path.resolve(f)); await p.waitForSelector('body[data-ready]');
    await p.waitForTimeout(300);
    const out=f.replace('.html',scale>1?'.png':'.preview.png');
    await p.screenshot({path:out});
    if(process.env.PDF) await p.pdf({path:f.replace('.html','.pdf'),width:'1240px',height:'1754px',printBackground:true});
    console.log('wrote',out);
  }
  await b.close();
})();
