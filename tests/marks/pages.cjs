// 印の同期を、実際のページで確かめる。端末Aで印を付け、端末Bで同じページを開くと付いている。Bで外すと、Aでも外れる。
// NODE_PATH=… LABS=…（chem-lab・physics-lab・eigo-kouryaku・eigo-tango の置き場所） CHROME_BIN=… node tests/marks/pages.cjs（保存先とは通信せず、同じ決まりのまねを使う）
const {chromium}=require('playwright'),assert=require('assert'),PORT=8125,O='http://127.0.0.1:'+PORT;
const db={};function rpc(fn,b){if(fn==='marks_delete'){delete db[b.p_key];return{ok:true}}
  if(b.p_create)db[b.p_key]={rev:1,items:{}};const r=db[b.p_key];if(!r)return{ok:false,err:'none'};const known=r.rev===(b.p_rev||0),P=b.p_patch||{},K=Object.keys(P);let ok=0;
  for(const n of K){assert(/^[A-Za-z0-9._:\/~-]{1,120}$/.test(n)&&JSON.stringify(P[n][1]).length<=800,n);const t=Math.min(P[n][0],Date.now());if(!r.items[n]||r.items[n][0]<t){r.items[n]=[t,P[n][1]];if(t===P[n][0])ok++}}
  if(K.length)r.rev++;return{ok:true,rev:r.rev,items:known&&ok===K.length?null:r.items}}
const box=s=>({on:p=>p.locator(s).first().evaluate(e=>e.click()),is:p=>p.locator(s).first().evaluate(e=>e.checked===undefined?e.getAttribute('aria-checked')==='true':e.checked)});
const quiz={on:async p=>{const q=p.locator('.sp-now .kz-q').first();if(!await q.locator('input').isVisible())await q.locator('summary').click();if(!await q.locator('input').isVisible())await p.locator('.sp-now .quiz43>summary').click();await q.locator('input').click()},is:p=>p.locator('.sp-now .kz-q input').first().isChecked()};
// 印が付くまで少し待つ（届いたお気に入りの例文を写し終えるのも待つ）
const until=(p,f)=>p.evaluate(async s=>{for(let i=0;i<15;i++){if(eval(s))return true;await new Promise(r=>setTimeout(r,100))}return false},f);
const PAGES=[
  ['英語 図鑑','/works/eng-patterns/hikaku.html',box('.got input')],['英文法ノート','/works/eng-grammar-notes/',box('input[data-done]')],
  ['総合文法書 理解した','/eigo-kouryaku/reference/#semicolon',box('#page .done input')],
  ['総合文法書 問題','/eigo-kouryaku/reference/#comma-end',{on:p=>p.locator('#page .g-ok').first().evaluate(e=>e.click()),is:p=>until(p,"document.querySelector('#page .g-ok')?.getAttribute('aria-pressed')==='true'"),once:1}],
  ['総合文法書 構文マップの印','/eigo-kouryaku/map.html',{on:p=>p.evaluate(()=>{const k=Object.values(MAP_DONE)[0];localStorage.setItem('eiko:done:'+k,'1');document.body.click()}),is:p=>until(p,"localStorage.getItem('eiko:done:'+Object.values(MAP_DONE)[0])==='1'"),once:1}],
  ['サクッと英和 お気に入り','/eigo-tango/w/novel.html',{on:p=>p.locator('.star').evaluate(e=>e.click()),is:p=>p.locator('.star').evaluate(e=>e.getAttribute('aria-pressed')==='true')}],
  ['サクッと英和 お気に入りの例文','/eigo-tango/w/earn.html',{on:p=>p.locator('.star').evaluate(e=>e.click()),is:p=>until(p,"document.querySelector('.star').getAttribute('aria-pressed')==='true'&&!!JSON.parse(localStorage.getItem('eigo-tango')).earn[4]"),once:1}],
  ['サクッと英和 単語帳','/eigo-tango/tango.html#eiken-p1',{on:async p=>{await p.locator('#see,.cards summary').first().click();await p.locator('#yes,.cards button[data-v="1"]').first().click();await p.waitForTimeout(300);await p.evaluate(()=>document.body.click())},is:p=>until(p,"Object.keys(JSON.parse(localStorage.getItem('eigo-tango-state')||'{}')).length===1"),once:1}],
  ['数学 公式一覧','/math/formulas/',box('.it .ck')],['数学 図鑑','/works/math-patterns/quad.html',box('.got input')],
  ['物理 公式一覧','/physics/formulas/',box('.it .ck')],['化学 公式一覧','/chemistry/formulas/',box('.it .ck')],
  ['物理 図鑑','/works/physics-patterns/force.html',box('.got input')],['物理ノート','/works/physics-notes/',box('input[data-done]')],
  ['Physics Lab 理解した','/physics-lab/chapters/motion.html',box('input[data-done]')],['Physics Lab 問題','/physics-lab/chapters/motion.html',box('input[data-q]')],
  ['化学 パターン','/chem-lab/patterns/redox.html',box('.got input')],['化学図鑑 演習','/chem-lab/atlas/#i=ch-atom-ion',box('.nt-ck input')],['化学図鑑 短問','/chem-lab/atlas/#i=ch-atom-ion',quiz],
  ['東大数学の地図 過去問の印','/todai-math-map/app.html',{on:p=>p.evaluate(()=>{setMark(SR[0].id,'done');document.body.click()}),is:p=>p.evaluate(()=>MARKS[SR[0].id]==='done')}],
  ['東大数学の地図 習得','/todai-math-map/app.html',{on:p=>p.evaluate(()=>{learn(N[0].id,true);save();document.body.click()}),is:p=>p.evaluate(()=>isDone(N[0].id)&&/^進捗 1\//.test(document.querySelector('#progress-summary').textContent)),once:1}],
  ['共通テスト形式の演習','/juken/kyotsu/',{on:async p=>{await p.locator('button[data-subject]').first().click();await p.locator('[data-answer]').first().click();await p.locator('[data-check]').click()},is:p=>p.evaluate(()=>/^1 /.test(document.querySelector('#solved').textContent)),once:1}],
];
(async()=>{const srv=await require('../../tools/serve.cjs')(PORT),br=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--no-sandbox']}),bad=[];
  const dev=async w=>{const c=await br.newContext({viewport:{width:w,height:900},serviceWorkers:'block'});c.setDefaultTimeout(8000);c.setDefaultNavigationTimeout(25000);
    await c.route(u=>u.origin!==O,async r=>{const q=r.request(),m=/\/rpc\/(\w+)$/.exec(q.url());if(!m)return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}});
      await r.fulfill({status:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify(rpc(m[1],JSON.parse(q.postData())))})});return c};
  const A=await dev(1352),B=await dev(390);
  const a=await A.newPage();await a.goto(O+'/juken/sync/');await a.click('#make');await a.waitForSelector('#on:not([hidden])');const code=await a.locator('#code').innerText();
  const b=await B.newPage();await b.goto(O+'/juken/sync/#'+code.replace(/-/g,''));await b.click('#join');await b.waitForSelector('#on:not([hidden])');await a.close();await b.close();
  // 端末 c で url を開く。前の送り受けの時刻を戻し、開いたときに必ず受け取りに行かせる
  const open=async(c,url,err)=>{const p=await c.newPage();p.on('pageerror',e=>err.push(e.message));await p.addInitScript(()=>{try{const s=JSON.parse(localStorage.getItem('marks-sync:v1'));if(s){s.at=0;localStorage.setItem('marks-sync:v1',JSON.stringify(s))}}catch(e){}});
    const got=p.waitForResponse(r=>r.url().endsWith('/marks_sync')&&r.request().method()==='POST');await p.goto(O+url,{waitUntil:'domcontentloaded'});await got;await p.waitForTimeout(400);return p};
  const run=async([name,url,t])=>{const err=[];try{
      let p=await open(A,url,err);assert(!await t.is(p),'はじめから付いている');let sent=p.waitForResponse(r=>r.url().endsWith('/marks_sync')&&r.request().method()==='POST');await t.on(p);if(!t.once)assert(await t.is(p),'付かない');await sent;await p.waitForTimeout(200);await p.close();
      p=await open(B,url,err);assert(await t.is(p),'Bに届かない');
      if(!t.once){sent=p.waitForResponse(r=>r.url().endsWith('/marks_sync')&&r.request().method()==='POST');await t.on(p);assert(!await t.is(p),'外れない');await sent;await p.waitForTimeout(200);await p.close();p=await open(A,url,err);assert(!await t.is(p),'Aで外れない')}
      await p.close();assert.deepEqual(err,[]);console.log('OK '+name)}catch(e){bad.push(name);console.log('NG '+name+'：'+e.message.split('\n')[0]+' '+err.join(' | '))}};
  for(const x of PAGES)await run(x);
  // 最後に、付けたままの印が両方で同じ数か
  const n=[];for(const c of[A,B]){const p=await open(c,'/math/',[]);n.push(await p.evaluate(()=>Marks.count()));await p.close()}assert.equal(n[0],n[1]);
  await br.close();srv.close();if(bad.length){console.log('不合格 '+bad.join('、'));process.exit(1)}console.log('PASS 印の同期（実際のページ） '+PAGES.length+'か所、印 '+n[0]+'件')})().catch(e=>{console.error(e);process.exit(1)});
