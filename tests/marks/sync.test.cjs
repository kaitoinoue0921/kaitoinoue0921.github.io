// 「できた」の印を端末の間でそろえる処理（assets/marks.js）の検査。2台の端末とサーバーをまねて動かす。node tests/marks/sync.test.cjs
const fs=require('fs'),assert=require('assert'),vm=require('vm'),{webcrypto}=require('crypto');
const code=fs.readFileSync(__dirname+'/../../assets/marks.js','utf8');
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
function device(init){const s=new Map(Object.entries(init||{}).map(([k,v])=>[k,JSON.stringify(v)]));
  const ls={getItem:k=>s.has(k)?s.get(k):null,setItem:(k,v)=>void s.set(k,String(v)),removeItem:k=>void s.delete(k),key:i=>[...s.keys()][i],get length(){return s.size}};
  let events=0;const w={localStorage:ls,crypto:webcrypto,TextEncoder,console,navigator:{},setTimeout,clearTimeout,MARKS_MANUAL:1,StorageEvent:class{},dispatchEvent:()=>events++,Date:class extends Date{static now(){return clock}},
    fetch:async(u,o)=>{const j=await rpc(u.split('/').pop(),JSON.parse(o.body));return{ok:true,json:async()=>j}}};
  w.window=w;vm.createContext(w);vm.runInContext(code,w);
  return{M:w.Marks,get:k=>JSON.parse(ls.getItem(k)),set:(k,v)=>ls.setItem(k,JSON.stringify(v)),del:k=>ls.removeItem(k),has:k=>s.has(k),events:()=>events}}
const SH='sci-sheet-v1-math',UN='math-unit-v1',GD='juken-guide:review:v1:',g=(r,s,d,x)=>Object.assign({id:'q1',title:'最大値',subject:'数学',unit:'2次関数',anchor:'/juken/guide/math/q1/',result:r,stage:s,due:d},x);
(async()=>{
  // 1. 初めてつなぐ：両方の印が残る。前の端末の記録は変わらない
  const A=device({[SH]:{done:{a:1.7e12,b:1.7e12},laps:{quad:[1.7e12]},set:{hide:true},weak:{prob:1.7e12}},'math:done':{n1:1},'math-pat-quad':{p01:true,p02:false},[UN]:{quad:{'x:1':['ng',1.7e12]}},[GD+'q1']:g('retry',-1,'2026-12-30',{memo:'秘密のメモ'}),[GD+'e1']:{...g('recall',0,'2026-12-30'),id:'e1',subject:'英語'}});
  const B=device({[SH]:{done:{b:1.75e12,c:1.75e12},laps:{quad:[1.75e12]}},'math:done':{n2:1},[UN]:{quad:{'x:1':['ok',1.75e12],'x:2':['ok',1.75e12]}}});
  const before=JSON.stringify(A.get(SH));const c=await A.M.create();assert.equal(A.M.valid(c.toLowerCase().replace(/(.{4})/g,'$1 ')),c);assert.equal(JSON.stringify(A.get(SH)),before);
  assert(!JSON.stringify(db).includes('秘密')&&!JSON.stringify(db).includes('e1')&&!JSON.stringify(db).includes(c)&&!JSON.stringify(db).includes('hide'));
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
  // 7. 解き直しの評価と復習日。新しいほうが残る。英語の記録には触れない
  let u=A.get(UN);u.quad['x:1']=['ng',tick()];A.set(UN,u);A.set(GD+'q1',g('recall',1,'2027-01-02',{memo:'秘密のメモ'}));await A.M.sync();await B.M.sync();assert.equal(B.get(UN).quad['x:1'][0],'ng');assert.equal(B.get(GD+'q1').due,'2027-01-02');assert.equal(A.get(GD+'e1').subject,'英語');assert(!B.has(GD+'e1'));
  A.set(GD+'q1',{id:'q1',title:'最大値',subject:'数学',memo:'秘密のメモ'});tick();await A.M.sync();await B.M.sync();assert(!B.has(GD+'q1'));assert.equal(A.get(GD+'q1').memo,'秘密のメモ');
  // 8. 周回の取り消し
  s=A.get(SH);s.laps.quad.push(tick());A.set(SH,s);await A.M.sync();await B.M.sync();assert.equal(B.get(SH).laps.quad.length,3);s=A.get(SH);s.laps.quad.pop();A.set(SH,s);tick();await A.M.sync();await B.M.sync();assert.equal(B.get(SH).laps.quad.length,2);
  // 9. 前に外した印を持つ端末を後から足しても、その端末の印は残る
  s=A.get(SH);delete s.done.b;A.set(SH,s);tick();await A.M.sync();const C=device({[SH]:{done:{b:1.6e12}}});tick();await C.M.join(c);assert(C.get(SH).done.b&&C.get(SH).done.c);await A.M.sync();assert(A.get(SH).done.b);
  // 10. はずす・消す：端末の印は残る。消された側は止まる
  C.M.leave();assert(!C.has('marks-sync:v1')&&C.get(SH).done.b);await B.M.remove();assert(B.get(SH).done.c);await assert.rejects(A.M.sync(),/none/);assert.equal(A.M.state().err,'none');assert.equal(await A.M.sync(),null);assert(A.get(SH).done.c);
  assert.equal(A.M.valid('AAAA-AAAA-AAA'),'');assert.equal(A.M.valid('AAAA-AAAA-AAO1'),'');assert.equal(A.M.valid('ａｂｃｄ-2345-wxyz'),'ABCD2345WXYZ');
  console.log('PASS 印の同期 10項目');
})().catch(e=>{console.error(e);process.exit(1)});
