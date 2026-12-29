// 「できた」の印を端末の間でそろえる処理（assets/marks.js）の検査。2台の端末とサーバーをまねて動かす。node tests/marks/sync.test.cjs
const fs=require('fs'),assert=require('assert'),vm=require('vm'),{webcrypto}=require('crypto');
const code=fs.readFileSync(__dirname+'/../../assets/marks.js','utf8'),OLD=process.env.OLD_MARKS&&fs.readFileSync(process.env.OLD_MARKS,'utf8');
let clock=1.8e12;const tick=n=>clock+=n||1000;
// juken/sync/marks-schema.sql と同じ決まり
const db={};let down=false,during=null;
async function rpc(fn,b){if(down)throw new Error('offline');if(during){const f=during;during=null;f()}
  if(fn==='marks_delete'){delete db[b.p_key];return{ok:true}}
  if(b.p_create){if(db[b.p_key])return{ok:false,err:'exists'};db[b.p_key]={rev:1,items:{}}}
  const r=db[b.p_key];if(!r)return{ok:false,err:'none'};const known=r.rev===(b.p_rev||0),P=b.p_patch||{},K=Object.keys(P);
  for(const n of K)assert(/^[A-Za-z0-9._:\/~-]{1,120}$/.test(n)&&JSON.stringify(P[n][1]).length<=800,n);
  let ok=0;for(const n of K){const t=Math.min(P[n][0],clock);if(!r.items[n]||r.items[n][0]<t){r.items[n]=[t,P[n][1]];if(t===P[n][0])ok++}}if(ok||K.length)r.rev++;
  return{ok:true,rev:r.rev,items:known&&ok===K.length?null:JSON.parse(JSON.stringify(r.items))}}
function device(init,src){const s=new Map(Object.entries(init||{}).map(([k,v])=>[k,JSON.stringify(v)]));
  const ls={getItem:k=>s.has(k)?s.get(k):null,setItem:(k,v)=>void s.set(k,String(v)),removeItem:k=>void s.delete(k),key:i=>[...s.keys()][i],get length(){return s.size}};
  let events=0;const w={localStorage:ls,crypto:webcrypto,TextEncoder,console,navigator:{},setTimeout,clearTimeout,MARKS_MANUAL:1,StorageEvent:class{},dispatchEvent:()=>events++,Date:class extends Date{static now(){return clock}},
    fetch:async(u,o)=>{const j=await rpc(u.split('/').pop(),JSON.parse(o.body));return{ok:true,json:async()=>j}}};
  w.window=w;vm.createContext(w);vm.runInContext(src||code,w);
  return{M:w.Marks,dump:()=>Object.fromEntries([...s].map(([k,v])=>[k,JSON.parse(v)])),get:k=>JSON.parse(ls.getItem(k)),set:(k,v)=>ls.setItem(k,JSON.stringify(v)),del:k=>ls.removeItem(k),has:k=>s.has(k),events:()=>events}}
const SH='sci-sheet-v1-math',UN='math-unit-v1',GD='juken-guide:review:v1:',g=(r,s,d,x)=>Object.assign({id:'q1',title:'最大値',subject:'数学',unit:'2次関数',anchor:'/juken/guide/math/q1/',result:r,stage:s,due:d},x);
(async()=>{
  // 1. 初めてつなぐ：両方の印が残る。前の端末の記録は変わらない
  const A=device({[SH]:{done:{a:1.7e12,b:1.7e12},laps:{quad:[1.7e12]},set:{hide:true},weak:{prob:1.7e12}},'math:done':{n1:1},'math-pat-quad':{p01:true,p02:false},[UN]:{quad:{'x:1':['ng',1.7e12]}},[GD+'q1']:g('retry',-1,'2026-12-30',{memo:'秘密のメモ'}),[GD+'e1']:{...g('recall',0,'2026-12-30'),id:'e1',subject:'国語'}});
  const B=device({[SH]:{done:{b:1.75e12,c:1.75e12},laps:{quad:[1.75e12]}},'math:done':{n2:1},[UN]:{quad:{'x:1':['ok',1.75e12],'x:2':['ok',1.75e12]}}});
  const before=JSON.stringify(A.get(SH));const c=await A.M.create();assert.equal(A.M.valid(c.toLowerCase().replace(/(.{4})/g,'$1 ')),c);assert.equal(JSON.stringify(A.get(SH)),before);
  const kept=JSON.stringify(Object.values(db));assert(!kept.includes('秘密')&&!kept.includes('e1')&&!JSON.stringify(db).includes(c)&&!kept.includes('hide'));
  assert.equal(await B.M.peek(c),8);assert(!B.has('marks-sync:v1'));tick();await B.M.join(c);tick();await A.M.sync();
  for(const d of[A,B]){assert.deepEqual(Object.keys(d.get(SH).done).sort(),['a','b','c']);assert.deepEqual(d.get(SH).laps.quad,[1.7e12,1.75e12]);assert.deepEqual(Object.keys(d.get('math:done')).sort(),['n1','n2']);assert.equal(d.get('math-pat-quad').p01,true);assert.equal(d.get(UN).quad['x:1'][0],'ok');assert.equal(d.get(UN).quad['x:2'][0],'ok');assert.equal(d.get(SH).weak.prob,1.7e12)}
  assert.equal(A.get(SH).set.hide,true);assert.equal(B.get(SH).set,undefined);assert.equal(B.get(GD+'q1').result,'retry');assert.equal(B.get(GD+'q1').memo,undefined);assert.equal(A.get(GD+'q1').memo,'秘密のメモ');assert(B.events()>0);
  // 2. 外した印は、もう1台でも外れる。もう一度付ければ戻る
  let s=A.get(SH);delete s.done.a;A.set(SH,s);tick();await A.M.sync();tick();await B.M.sync();assert(!B.get(SH).done.a);
  s=B.get(SH);s.done.a=tick();B.set(SH,s);await B.M.sync();tick();await A.M.sync();assert(A.get(SH).done.a);
  // 3. 電波がない間の印：両方で別の印を付けても、どちらも残る
  down=true;s=A.get(SH);s.done.x=tick();A.set(SH,s);await assert.rejects(A.M.sync());s=B.get(SH);s.done.y=tick();B.set(SH,s);await assert.rejects(B.M.sync());down=false;await A.M.sync();await B.M.sync();await A.M.sync();for(const d of[A,B])assert(d.get(SH).done.x&&d.get(SH).done.y);
  // 4. 通信の間に付けた印が消えない
  s=B.get(SH);s.done.z=tick();B.set(SH,s);await B.M.sync();during=()=>{const t=A.get(SH);t.done.w=tick();A.set(SH,t)};await A.M.sync();assert(A.get(SH).done.w&&A.get(SH).done.z);tick();await A.M.sync();await B.M.sync();assert(B.get(SH).done.w);
  // 5. 端末の記録が箱ごと消えても、もう1台の印は消えず、書き戻される
  const n=Object.keys(B.get(SH).done).length;A.del(SH);tick();await A.M.sync();await B.M.sync();assert.equal(Object.keys(B.get(SH).done).length,n);assert.equal(Object.keys(A.get(SH).done).length,n);
  // 6. 変わりがなければ何も書かない
  const e=A.events(),snap=JSON.stringify(A.get(SH));tick();const r=await A.M.sync();assert.deepEqual({...r},{sent:0,got:0});assert.equal(A.events(),e);assert.equal(JSON.stringify(A.get(SH)),snap);
  // 7. 解き直しの評価と復習日。新しいほうが残る。国語の記録には触れない
  let u=A.get(UN);u.quad['x:1']=['ng',tick()];A.set(UN,u);A.set(GD+'q1',g('recall',1,'2027-01-02',{memo:'秘密のメモ'}));await A.M.sync();await B.M.sync();assert.equal(B.get(UN).quad['x:1'][0],'ng');assert.equal(B.get(GD+'q1').due,'2027-01-02');assert.equal(A.get(GD+'e1').subject,'国語');assert(!B.has(GD+'e1'));
  A.set(GD+'q1',{id:'q1',title:'最大値',subject:'数学',memo:'秘密のメモ'});tick();await A.M.sync();await B.M.sync();assert(!B.has(GD+'q1'));assert.equal(A.get(GD+'q1').memo,'秘密のメモ');
  // 8. 周回の取り消し
  s=A.get(SH);s.laps.quad.push(tick());A.set(SH,s);await A.M.sync();await B.M.sync();assert.equal(B.get(SH).laps.quad.length,3);s=A.get(SH);s.laps.quad.pop();A.set(SH,s);tick();await A.M.sync();await B.M.sync();assert.equal(B.get(SH).laps.quad.length,2);
  // 9. 前に外した印を持つ端末を後から足しても、その端末の印は残る
  s=A.get(SH);delete s.done.b;A.set(SH,s);tick();await A.M.sync();const C=device({[SH]:{done:{b:1.6e12}}});tick();await C.M.join(c);assert(C.get(SH).done.b&&C.get(SH).done.c);await A.M.sync();assert(A.get(SH).done.b);
  // 10. はずす・消す：端末の印は残る。消された側は止まる
  C.M.leave();assert(!C.has('marks-sync:v1')&&C.get(SH).done.b);await B.M.remove();assert(B.get(SH).done.c);await assert.rejects(A.M.sync(),/none/);assert.equal(A.M.state().err,'none');assert.equal(await A.M.sync(),null);assert(A.get(SH).done.c);
  assert.equal(A.M.valid('AAAA-AAAA-AAA'),'');assert.equal(A.M.valid('AAAA-AAAA-AAO1'),'');assert.equal(A.M.valid('ａｂｃｄ-2345-wxyz'),'ABCD2345WXYZ');
  // 11. 物理・化学・東大数学の地図・共通テスト形式の記録も、両方向に届く。送らないものは送らない
  const D=864e5,T=1.75e12,SP='sci-sheet-v1-physics',SC='sci-sheet-v1-chemistry',PQ='physics-lab:q',CR='chem-atlas-review-43',CE='chem-atlas-common-2027-v1',KS='kyotsu-study-v1',TM='todai-math-v2';
  const E=device({[SP]:{done:{f1:T}},'physics:done':{'ph-kinem-vel':1},[PQ]:{'ph-atom-bohr#1':1},'phys-pat-force':{p01:true},'chem-pat-eq':{p02:true},'chem-atlas-quiz-v1':{'ch-mol-mol-ex1':1},'chem-atlas-drill-v1':{'b1a-mix3':T},
    [CR]:{last:'ch-mol-mol','ch-mol-mol-ex1':{grade:2,next:T+3*D,count:2,correct:1}},[CE]:{'mol-mol':{first:false,right:true,attempts:2}},
    [KS]:{results:{q1:{attempts:1,last:false,review:true}},active:{ids:['q1'],index:0},latest:null,subject:'chemistry'},[TM]:{rec:{n1:{t:T,s:1.5,r:0}},rcg:{n1:{ok:1,ng:0,t:T}},exp:123456,name:'ひみつ',exams:[{score:98765}]},marks:{r1:'wrong'},[GD+'p1']:{...g('retry',-1,'2026-12-31'),id:'p1',subject:'物理・物理基礎'}});
  const F=device({[SC]:{done:{k1:T}},[PQ]:{'ph-atom-bohr#2':1},[CR]:{'ch-mol-mol-ex1':{grade:3,next:T+D+7*D,count:1,correct:1},'pure-1':{grade:0,next:T+D,count:1,correct:0}},[TM]:{rec:{n1:{t:T+D,s:4,r:1},n2:{t:T,s:1.5,r:0}},exp:5},marks:{r1:'done',r2:'later'},[KS]:{results:{q1:{attempts:3,last:true,review:false},q2:{attempts:1,last:true,review:false}}}});
  const c2=await E.M.create();tick();await F.M.join(c2);tick();await E.M.sync();
  const txt=JSON.stringify(Object.values(db));assert(!txt.includes('123456')&&!txt.includes('ひみつ')&&!txt.includes('98765')&&!txt.includes('chemistry')&&!txt.includes('#'));
  for(const d of[E,F]){assert(d.get(SP).done.f1&&d.get(SC).done.k1);assert.deepEqual(d.get(PQ),{'ph-atom-bohr#1':1,'ph-atom-bohr#2':1});assert.equal(d.get('physics:done')['ph-kinem-vel'],1);assert.equal(d.get('phys-pat-force').p01,true);assert.equal(d.get('chem-pat-eq').p02,true);assert.equal(d.get('chem-atlas-quiz-v1')['ch-mol-mol-ex1'],1);assert.equal(d.get('chem-atlas-drill-v1')['b1a-mix3'],T);
    assert.deepEqual(d.get(CR)['ch-mol-mol-ex1'],{grade:3,next:T+8*D,count:1,correct:1});assert.equal(d.get(CR)['pure-1'].grade,0);assert.deepEqual(d.get(CE)['mol-mol'],{first:false,right:true,attempts:2});
    assert.deepEqual(d.get(TM).rec.n1,{t:T+D,s:4,r:1});assert(d.get(TM).rec.n2);assert.equal(d.get(TM).rcg.n1.ok,1);assert.equal(d.get('marks').r1,'wrong');assert.equal(d.get('marks').r2,'later');assert(d.get(KS).results.q1&&d.get(KS).results.q2);assert.equal(d.get(GD+'p1').subject,'物理・物理基礎')}
  assert.equal(E.get(CR).last,'ch-mol-mol');assert.equal(F.get(CR).last,undefined);assert.equal(E.get(TM).exp,123456);assert.equal(F.get(TM).exp,5);assert.equal(E.get(KS).subject,'chemistry');assert.equal(E.get(KS).active.index,0);
  s=F.get(PQ);delete s['ph-atom-bohr#1'];F.set(PQ,s);s=F.get(CR);s['pure-1']={grade:2,next:tick()+3*D,count:2,correct:1};F.set(CR,s);await F.M.sync();tick();await E.M.sync();assert(!E.get(PQ)['ph-atom-bohr#1']);assert.equal(E.get(CR)['pure-1'].grade,2);
  // 12. 数学だけだったときにつないだ端末：合言葉も数学の印もそのまま使え、物理や化学の印は、どちらの端末の分も消えない
  const old=x=>{const st=x.get('marks-sync:v1');delete st.src;return st};
  const G=device({[SH]:{done:{a:T,b:T}},[SP]:{done:{g1:T}},[TM]:{rec:{n9:{t:T,s:1.5,r:0}}}},OLD),H=device({[SH]:{done:{c:T}},[SP]:{done:{h1:T}},[TM]:{rec:{n8:{t:T,s:1.5,r:0}}}},OLD);
  const c3=await G.M.create();tick();await H.M.join(c3);tick();await G.M.sync();
  if(!OLD)for(const[x,n]of[[G,'h1'],[H,'g1']]){x.set('marks-sync:v1',old(x));s=x.get(SP);delete s.done[n];x.set(SP,s);s=x.get(TM);delete s.rec[n==='h1'?'n8':'n9'];x.set(TM,s)}
  s=H.get(SH);delete s.done.a;H.set(SH,s); // 版が変わる前に外した印は、版が変わった後でも外れたまま届く
  const H2=device(H.dump());tick();await H2.M.sync();tick();if(OLD)await G.M.sync();const G2=device(G.dump());tick();await G2.M.sync();tick();await H2.M.sync();
  for(const d of[G2,H2]){assert.deepEqual(Object.keys(d.get(SH).done).sort(),['b','c']);assert.deepEqual(Object.keys(d.get(SP).done).sort(),['g1','h1']);assert.deepEqual(Object.keys(d.get(TM).rec).sort(),['n8','n9']);assert.equal(d.get('marks-sync:v1').code,c3)}
  const q=JSON.stringify(G2.get(SP));tick();assert.deepEqual({...await G2.M.sync()},{sent:0,got:0});assert.equal(JSON.stringify(G2.get(SP)),q);
  // 13. 英語：文法ノート・図鑑・総合文法書・サクッと英和。空白や ' のある見出しも届き、お気に入りの例文は送らずに、届いた端末で写す語として控える
  const EN='eng-grammar:done',RV='eiko:rev',WS='eigo-tango-state',WB='eigo-tango',day=n=>new Date(clock+n*D).toISOString().slice(0,10),dn=Math.floor(clock/D);
  const I=device({[EN]:{'eg-a':1},'eng-pat-hikaku':{p01:true},'eiko:done:ba-1':1,'eiko:done:ba-2':0,'eiko:quiz':{'symbols.html:0':1},[RV]:{colon:{s:2,d:day(2),r:1},semi:{s:0,d:day(1),r:0}},'eiko:days':['2026-12-22'],[WS]:{novel:[2,dn+1,0],"o'clock":[0,dn,1]},
      [WB]:{'take care of':['take care of','世話をする','テイク','','ひみつの例文','訳',''],"o'clock":["o'clock",'〜時','','','','','']},[GD+'e9']:{id:'e9',title:'比較',subject:'英語',unit:'文法',anchor:'/juken/guide/english/q1/',result:'recall',stage:0,due:'2027-01-02'}}),
    J=device({[RV]:{colon:{s:1,d:day(-9),r:1}},'eiko:days':['2026-12-23'],[WS]:{novel:[0,dn-5,1]},[WB]:{novel:['novel','小説','','','He wrote a novel.','訳','']}});
  const c4=await I.M.create();assert(!JSON.stringify(db).includes('ひみつの例文'));tick();await J.M.join(c4);tick();await I.M.sync();
  for(const d of[I,J]){assert.equal(d.get(EN)['eg-a'],1);assert.equal(d.get('eng-pat-hikaku').p01,true);assert.equal(d.get('eiko:done:ba-1'),1);assert.equal(d.get('eiko:quiz')['symbols.html:0'],1);assert.deepEqual(d.get(RV),{colon:{s:2,d:day(2),r:1},semi:{s:0,d:day(1),r:0}});
    assert.deepEqual(d.get('eiko:days'),['2026-12-22','2026-12-23']);assert.deepEqual(d.get(WS),{novel:[2,dn+1,0],"o'clock":[0,dn,1]});assert.deepEqual(Object.keys(d.get(WB)).sort(),['novel',"o'clock",'take care of']);assert.equal(d.get(GD+'e9').due,'2027-01-02')}
  assert.deepEqual(J.get(WB)['take care of'],['take care of','世話をする','テイク','','','','']);assert.deepEqual(J.get('eigo-tango-fill'),['take care of']);assert.deepEqual(I.get('eigo-tango-fill'),['novel']);assert.equal(I.get(WB)['take care of'][4],'ひみつの例文');
  // 例文を写しても、送り直しも書き戻しも起きない。外したものと付け直した段階は届く
  s=J.get(WB);s['take care of'][4]='写した例文';J.set(WB,s);tick();assert.deepEqual({...await J.M.sync()},{sent:0,got:0});delete s.novel;J.set(WB,s);J.set('eiko:done:ba-1',0);s=J.get(WS);s.novel=[0,dn,1];J.set(WS,s);await J.M.sync();tick();await I.M.sync();
  assert(!I.get(WB).novel);assert.equal(I.get('eiko:done:ba-1'),0);assert.deepEqual(I.get(WS).novel,[0,dn,1]);
  console.log('PASS 印の同期 13項目');
})().catch(e=>{console.error(e);process.exit(1)});
