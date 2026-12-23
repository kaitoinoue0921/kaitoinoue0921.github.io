const {chromium}=require('playwright-core');
(async()=>{const jobs=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));const b=await chromium.launch({channel:'chrome'});
await Promise.all(jobs.map(async j=>{const c=await b.newContext({viewport:{width:j.w||1280,height:j.h||800},deviceScaleFactor:j.s||1,colorScheme:j.dark?'dark':'light',hasTouch:!!j.touch});const p=await c.newPage();p.on('pageerror',e=>console.log(j.o,'ERR',e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&console.log(j.o,m.text()));
if(j.ls)await p.addInitScript(s=>{for(const k in s)localStorage.setItem(k,s[k])},j.ls);
await p.goto('http://127.0.0.1:8765'+j.u,{waitUntil:'load'});await p.waitForTimeout(500);if(j.js){const r=await p.evaluate(j.js);if(r!==undefined)console.log(j.o,JSON.stringify(r));await p.waitForTimeout(450)}
if(j.pdf)await p.pdf({path:j.o,preferCSSPageSize:true});else if(j.o)await p.screenshot({path:j.o,fullPage:!!j.full});await c.close()}));await b.close()})();
