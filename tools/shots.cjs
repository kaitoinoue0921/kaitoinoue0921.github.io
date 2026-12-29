// 画面を撮る：SHOT="/juken/,/works/xxx/" DARK=1 node tools/shots.cjs 出力先。PC幅（1352）とスマホ幅（390）
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const out=process.argv[2]||'/tmp/shots';fs.mkdirSync(out,{recursive:true});const s=await require('./serve.cjs')(8124);
  const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--no-sandbox']});
  for(const u of (process.env.SHOT||'/').split(',').map(x=>x.trim()).filter(Boolean))for(const w of[1352,390])for(const th of process.env.DARK?['light','dark']:['light']){
    const p=await b.newPage({viewport:{width:w,height:w>1000?900:844}}),err=[];p.on('pageerror',e=>err.push(e.message));
    await p.addInitScript(t=>{if(t==='dark')for(const k of['look-theme','theme'])localStorage.setItem(k,'dark')},th);
    const n=(u.replace(/^\/|\/$|\.html/g,'').replace(/[^A-Za-z0-9_-]+/g,'_')||'top')+'_'+w+(th==='dark'?'_dark':'');
    try{await p.goto('http://127.0.0.1:8124'+u,{timeout:20000});await p.waitForTimeout(1500);
      const wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      await p.screenshot({path:out+'/'+n+'.png'});await p.screenshot({path:out+'/'+n+'_full.png',fullPage:true,scale:'css'}).catch(()=>{});
      fs.appendFileSync(out+'/log.txt',n+' はみ出し '+Math.max(0,wide)+' '+err.join(' | ')+'\n')}catch(e){fs.appendFileSync(out+'/log.txt',n+' 失敗 '+e.message.split('\n')[0]+'\n')}
    await p.close()}
  await b.close();s.close()})();
