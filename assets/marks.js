/* 「できた」の印を、合言葉で端末の間にそろえる。画面は /juken/sync/、保存先の作りは juken/sync/marks-schema.sql。
   合言葉を設定した端末だけで動く（設定していなければ通信しない）。印の置き場所と名前は各教材の localStorage のまま変えない。
   送るもの：印の名前・日付・自己評価（単語帳のお気に入りは、単語と訳・読みも）。送らないもの：採点メモ、表示の設定、合言葉そのもの（合言葉から作った値だけを送る）。
   教科を足すときは SUBJECTS に1行、決まった形でない記録を足すときは rows で1つ足す。
   すでにつないだ端末では、足した分だけを「初めてつなぐ」のと同じに扱い、両方の端末の印を残す（run の fresh）。 */
(function(){
'use strict';
if(window.Marks)return;
var API='https://dlodldpdrlvpweqvwidp.supabase.co/rest/v1/rpc/',KEY='sb_publishable_mtrFLgfGGTqvVrennVD3Tw_jVPEKhbD',ST='marks-sync:v1',GD='juken-guide:review:v1:',ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
var SUBJECTS=[
  {id:'m',sheet:['math','math-log2022'],notes:'math:done',unit:'math-unit-v1',pat:'math-pat-',pats:['quad','prob','vec','seq','trig','explog','diff','integ'],guide:'数学'},
  {id:'p',sheet:['physics'],notes:'physics:done',pat:'phys-pat-',pats:['kin','force','energy','momentum','circ','wave','gas','circuit'],guide:'物理・物理基礎'},
  {id:'c',sheet:['chemistry'],pat:'chem-pat-',pats:['atom','bond','mol','electro','eq','thermo','ab','redox','gas','sol','rate','inorg','org','poly'],guide:'化学・化学基礎'},
  {id:'e',sheet:[],notes:'eng-grammar:done',pat:'eng-pat-',pats:['bunkei','jisei','jodoshi','futei','bunshi','kankei','hikaku','setsuzoku'],guide:'英語'}];
function raw(k){try{return localStorage.getItem(k)}catch(e){return null}}
function get(k){try{var v=JSON.parse(raw(k));return v&&typeof v==='object'?v:null}catch(e){return null}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

/* ---- 印の置き場所 ---- each：いまある印を [名前,値,印の時刻] で渡す。write：届いた値（null は印なし）を書く */
var SRC=[];
function flags(p,k,f,stamp){SRC.push({p:p,k:k,each:function(cb){var o=get(k)||{};if(f)o=o[f]||{};Object.keys(o).forEach(function(i){if(o[i])cb(i.replace(/#/g,'~'),stamp?+o[i]||1:1,stamp?+o[i]||0:0)})},
  eq:function(a,b){return !!a===!!b},
  write:function(ch){var o=get(k)||{},t=f?(o[f]=o[f]||{}):o;Object.keys(ch).forEach(function(n){var i=n.replace(/~/g,'#');if(ch[n])t[i]=stamp?+ch[n]||1:f?ch[n]:k.indexOf('-pat-')>0?true:1;else delete t[i]});put(k,o)}})}
/* 印の名前に使えない文字（空白や ' など）を含む見出しは、~ と4桁の符号に置きかえて送る */
function enc(w){return w.replace(/[^A-Za-z0-9.-]/g,function(c){return '~'+('000'+c.charCodeAt(0).toString(16)).slice(-4)})}
function dec(n){return n.replace(/~([0-9a-f]{4})/g,function(a,h){return String.fromCharCode(parseInt(h,16))})}
/* 1件ごとに中身のある記録。word は、名前が英単語のとき true。pack：[送る値, 記録した時刻（分からなければ0）]。open：届いた値を、その教材の形に戻す（形が合わなければ null で、何もしない） */
function rows(p,k,f,pack,open,word,eq){SRC.push({p:p,k:k,eq:eq||same,each:function(cb){var o=get(k)||{};if(f)o=o[f]||{};Object.keys(o).forEach(function(i){var v=pack(o[i],i);if(v)cb(word?enc(i):i,v[0],v[1])})},
  write:function(ch){var o=get(k)||{},t=f?(o[f]=o[f]||{}):o;Object.keys(ch).forEach(function(n){var i=word?dec(n):n;if(ch[n]===null)delete t[i];else{var v=open(ch[n],i,t[i]);if(v)t[i]=v}});put(k,o)}})}
function ints(a,n){return Array.isArray(a)&&a.length===n&&a.every(function(x){return typeof x==='number'&&isFinite(x)&&x>=0})}
SUBJECTS.forEach(function(S){
  S.sheet.forEach(function(n,j){var k='sci-sheet-v1-'+n,q=S.id+(j||'')+'/';flags(q+'s/',k,'done',1);flags(q+'w/',k,'weak',1);
    /* 周回：1周ずつを別の印として数えるので、両方の端末の周回が残る */
    SRC.push({p:q+'l/',k:k,eq:function(a,b){return !!a===!!b},each:function(cb){var l=(get(k)||{}).laps||{};Object.keys(l).forEach(function(c){(l[c]||[]).forEach(function(t){cb(c+'/'+t,1,+t)})})},
      write:function(ch){var o=get(k)||{};o.laps=o.laps||{};Object.keys(ch).forEach(function(i){var a=i.split('/'),t=+a[1],l=(o.laps[a[0]]||[]).filter(function(x){return x!==t});if(ch[i])l.push(t);o.laps[a[0]]=l.sort(function(x,y){return x-y})});put(k,o)}})});
  if(S.notes)flags(S.id+'/n/',S.notes);S.pats.forEach(function(u){flags(S.id+'/p/'+u+'/',S.pat+u)});
  /* 単元のページの「できた・もう一度」 */
  if(S.unit)SRC.push({p:S.id+'/u/',k:S.unit,eq:same,each:function(cb){var o=get(S.unit)||{};Object.keys(o).forEach(function(c){Object.keys(o[c]||{}).forEach(function(i){var v=o[c][i];if(v&&v[0])cb(c+'/'+i,[v[0],+v[1]||0],+v[1]||0)})})},
    write:function(ch){var o=get(S.unit)||{};Object.keys(ch).forEach(function(i){var n=i.indexOf('/'),c=i.slice(0,n),q=i.slice(n+1),v=ch[i];o[c]=o[c]||{};if(v&&(v[0]==='ok'||v[0]==='ng'))o[c][q]=[v[0],+v[1]||0];else delete o[c][q]});put(S.unit,o)}});
  /* 解法ガイドの自己評価と復習日。メモは送らず、届いても手元のメモは残す */
  SRC.push({p:S.id+'/g/',eq:function(a,b){return !!a&&!!b&&a.r===b.r&&a.s===b.s&&a.d===b.d},each:function(cb){for(var n=0;n<localStorage.length;n++){var k=localStorage.key(n);if(k.indexOf(GD)!==0)continue;var g=get(k);if(!g||typeof g.title!=='string'||g.subject!==S.guide||!(g.due||g.result))continue;
      cb(k.slice(GD.length),{r:g.result||'',s:g.stage===undefined?null:g.stage,d:g.due||'',t:g.title.slice(0,80),u:String(g.unit||'').slice(0,40),a:String(g.anchor||'').slice(0,120)},0)}},
    write:function(ch){Object.keys(ch).forEach(function(i){var k=GD+i,g=get(k)||{},v=ch[i];delete g.result;delete g.stage;delete g.due;
      if(v&&typeof v.t==='string'){g.id=i;g.title=v.t;g.subject=S.guide;g.unit=String(v.u||'');g.anchor=/^\/juken\/guide\//.test(v.a)?v.a:'';if(v.r==='retry'||v.r==='recall')g.result=v.r;if(Number.isInteger(v.s))g.stage=v.s;if(/^\d{4}-\d\d-\d\d$/.test(v.d))g.due=v.d}
      if(g.due||g.memo||g.result==='retry')put(k,g);else localStorage.removeItem(k)})}})});
/* 物理のサイトの問題（id に # が入るので、送る名前では ~ に置きかえる）、化学の図鑑の短問・演習・4段階の自己評価・予想問題 */
flags('p/q/','physics-lab:q');flags('c/q/','chem-atlas-quiz-v1');flags('c/x/','chem-atlas-drill-v1',null,1);
var WAIT=[1,1,3,7]; /* 自己評価から次の復習までの日数（chem-lab/atlas/read.js と同じ）。記録した時刻は、ここから逆算する */
rows('c/r/','chem-atlas-review-43',null,function(v){return v&&typeof v==='object'&&WAIT[v.grade]&&v.next>0?[[v.grade,v.next,v.count||0,v.correct||0],v.next-WAIT[v.grade]*864e5]:null},
  function(a){return ints(a,4)&&WAIT[a[0]]?{grade:a[0],next:a[1],count:a[2],correct:a[3]}:null});
rows('c/e/','chem-atlas-common-2027-v1',null,function(v){return v&&typeof v==='object'&&v.attempts>0?[[+!!v.first,+!!v.right,v.attempts],0]:null},
  function(a){return ints(a,3)?{first:!!a[0],right:!!a[1],attempts:a[2]}:null});
/* 共通テスト形式の演習：解いた回数、前回の正誤、復習に残すか。途中の演習は送らない */
rows('k/r/','kyotsu-study-v1','results',function(v){return v&&v.attempts>0?[[v.attempts,+!!v.last,+!!v.review],0]:null},
  function(a){return ints(a,3)?{attempts:a[0],last:!!a[1],review:!!a[2]}:null});
/* 東大数学の地図：習得と復習の時期、合図当ての記録、過去問の印。EXP・所持品・自分で入れた得点は送らない */
rows('t/r/','todai-math-v2','rec',function(v){return v&&v.t>0?[[v.t,v.s||0,v.r||0],v.t]:null},function(a){return ints(a,3)&&a[1]>0?{t:a[0],s:a[1],r:a[2]}:null});
rows('t/c/','todai-math-v2','rcg',function(v){return v&&v.t>0?[[v.ok||0,v.ng||0,v.t],v.t]:null},function(a){return ints(a,3)?{ok:a[0],ng:a[1],t:a[2]}:null});
rows('t/k/','marks',null,function(v){return /^(done|wrong|later)$/.test(v)?[v,0]:null},function(v){return /^(done|wrong|later)$/.test(v)?v:null});
/* 英語。日付だけの記録は、今日のものは「いま」、前の日のものはその日の終わりに付けたとみなす */
var DAY=864e5;function at(ms){return Math.min(Date.now(),ms+DAY-1)}
/* 総合文法書：「理解した」、できた問題、復習の予定、学習した日 */
SRC.push({p:'b/d/',eq:function(a,b){return !!a===!!b},each:function(cb){for(var n=0;n<localStorage.length;n++){var k=localStorage.key(n);if(k.indexOf('eiko:done:')===0&&raw(k)==='1')cb(k.slice(10),1,0)}},
  write:function(ch){Object.keys(ch).forEach(function(i){localStorage.setItem('eiko:done:'+i,ch[i]?'1':'0')})}});
flags('b/q/','eiko:quiz');
var BG=[1,3,7,14,30],YMD=/^\d{4}-\d\d-\d\d$/; /* 復習の間隔（eigo-kouryaku/reference/study.js と同じ） */
rows('b/r/','eiko:rev',null,function(v){if(!v||!YMD.test(v.d)||!(v.s>=0&&v.s<=5))return null;var r=v.r===0||v.r===1?v.r:null;return [[v.s,v.d,r],at(new Date(v.d+'T00:00:00').getTime()-(r===null?3:v.s?BG[v.s-1]:1)*DAY)]},
  function(a){return Array.isArray(a)&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<=5&&YMD.test(a[1])?{s:a[0],d:a[1],r:a[2]===0||a[2]===1?a[2]:null}:null});
SRC.push({p:'b/y/',k:'eiko:days',eq:function(a,b){return !!a===!!b},each:function(cb){var l=get('eiko:days');if(Array.isArray(l))l.forEach(function(d){if(YMD.test(d))cb(d,1,0)})},
  write:function(ch){var l=get('eiko:days');l=Array.isArray(l)?l.filter(function(d){return !(d in ch)}):[];Object.keys(ch).forEach(function(d){if(ch[d]&&YMD.test(d))l.push(d)});put('eiko:days',l.sort())}});
/* サクッと英和：語ごとの [段階, 次に出す日, 直前に「まだ」か]、お気に入り。お気に入りは訳と読みだけを送り、例文などは届いた端末が単語ページから写す（assets/search.js） */
var WG=[0,1,3,7,14,30];
rows('w/s/','eigo-tango-state',null,function(s){return ints(s,3)&&s[0]<6?[s,at((s[1]-WG[s[0]])*DAY+new Date().getTimezoneOffset()*6e4)]:null},function(a){return ints(a,3)&&a[0]<6?a:null},true);
rows('w/f/','eigo-tango',null,function(c){return Array.isArray(c)?[[String(c[1]||'').slice(0,80),String(c[2]||'').slice(0,40),c[3]||c[4]?1:0],0]:null},
  function(a,w,had){if(had)return had;if(!Array.isArray(a)||typeof a[0]!=='string'||typeof a[1]!=='string')return null;if(a[2]){var l=get('eigo-tango-fill');l=Array.isArray(l)?l:[];l.push(w);put('eigo-tango-fill',l)}return [w,a[0],a[1],'','','','']},true,function(a,b){return !!a===!!b});
var ALL=SRC.map(function(s){return s.p});
function src(name){for(var i=0;i<SRC.length;i++)if(name.indexOf(SRC[i].p)===0)return SRC[i]}
function collect(){var o={};SRC.forEach(function(s){s.each(function(i,v,t){var n=s.p+i;if(n.length<=120&&/^[A-Za-z0-9._:\/~-]+$/.test(n))o[n]=[t,v]})});return o}

/* ---- 手元と、前に受け取った内容との差 ---- */
/* first：その印の置き場所を、この端末が初めてそろえるかどうか（true なら全部） */
function diff(cur,seen,first){var now=Date.now(),P={},gone={},one=function(n){return first===true||!!first&&!!first[src(n).p]};
  Object.keys(cur).forEach(function(n){var s=seen[n],c=cur[n];if(s&&s[1]!==null&&(one(n)?!(src(n).eq===same&&c[0]>s[0]):src(n).eq(s[1],c[1])))return;P[n]=[Math.max(c[0]||now,s?s[0]+1:0),c[1]]});
  if(first===true)return P;
  Object.keys(seen).forEach(function(n){if(seen[n][1]===null||cur[n])return;var s=src(n);if(!s||one(n))return;(gone[s.p]=gone[s.p]||[]).push(n)});
  Object.keys(gone).forEach(function(p){var l=gone[p],s=src(l[0]);
    /* 保存の箱ごと無くなったときや、一度に多くの復習の記録が消えたときは、印を外したのではなく端末の記録が消えたと見て、消さずに書き戻す */
    if(s.k?raw(s.k)===null:l.length>=10)return;
    l.forEach(function(n){P[n]=[Math.max(now,seen[n][0]+1),null]})});
  return P}
function apply(cur,seen,P){var now=collect(),by={},c=0;
  Object.keys(seen).forEach(function(n){var s=src(n);if(!s)return;var v=seen[n][1],h=now[n]?now[n][1]:null,b=cur[n]?cur[n][1]:null;
    if(!same(h,b))return; /* 通信の間に手元で変えた印は、次の回に送る */
    if(v===null?h===null:h!==null&&s.eq(v,h))return;(by[s.p]=by[s.p]||{})[n.slice(s.p.length)]=v;c++});
  Object.keys(by).forEach(function(p){src(p).write(by[p])});
  if(c)dispatchEvent(new StorageEvent('storage',{key:null}));return c}

/* ---- 通信 ---- */
function hex(code){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('kaito-marks-v1:'+code)).then(function(b){return [].map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
function call(fn,body,keep){return fetch(API+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:!!keep}).then(function(r){if(!r.ok)throw new Error('http');return r.json()},function(){throw new Error('net')}).then(function(j){if(!j||!j.ok)throw new Error(j&&j.err||'http');return j})}
function lock(f){return navigator.locks?navigator.locks.request('marks-sync',f):f()}
function state(){return get(ST)}
/* この端末がまだそろえたことのない置き場所。st.src がない記録は、数学だけだったときのもの */
function fresh(st){var h=st.src,o={},c=0;ALL.forEach(function(p){if(h?h.indexOf(p)<0:!/^m1?\//.test(p)){o[p]=1;c++}});return c?o:null}
function known(o){var r={};Object.keys(o||{}).forEach(function(n){if(src(n))r[n]=o[n]});return r}
function run(keep){return lock(function(){var st=state();if(!st||st.err)return null;var nw=fresh(st);
  /* 足した置き場所があるときは、先に合言葉の先の中身を見て、両方の印を残す */
  return (nw?call('marks_sync',{p_key:st.key}):Promise.resolve(null)).then(function(f){var seen=known(st.seen),cur=collect();
    if(f){Object.keys(seen).forEach(function(n){if(nw[src(n).p])delete seen[n]});Object.keys(f.items||{}).forEach(function(n){var s=src(n);if(s&&nw[s.p])seen[n]=f.items[n]})}
    var P=diff(cur,seen,nw);
  return call('marks_sync',{p_key:st.key,p_rev:st.rev||0,p_patch:P},keep).then(function(j){var s=state();if(!s||s.key!==st.key)return null;
    if(j.items)seen=known(j.items);else Object.keys(P).forEach(function(n){seen[n]=P[n]});
    var c=apply(cur,seen,P);s.seen=seen;s.src=ALL;s.rev=j.rev;s.at=Date.now();put(ST,s);return {sent:Object.keys(P).length,got:c}
  })}).catch(function(e){if(e.message==='none'){var s=state();if(s&&s.key===st.key){s.err='none';put(ST,s)}}throw e})})}
function clean(t){return String(t||'').normalize('NFKC').toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/[1I]/g,'L').replace(/0/g,'O')}
function valid(t){var c=clean(t);return c.length===12&&c.split('').every(function(x){return ABC.indexOf(x)>=0})?c:''}
function newCode(){var a=crypto.getRandomValues(new Uint8Array(12));return [].map.call(a,function(x){return ABC[x&31]}).join('')}
var M=window.Marks={
  state:state,valid:valid,count:function(){return Object.keys(collect()).length},
  show:function(c){return c.replace(/(.{4})(?=.)/g,'$1-')},
  create:function(){var c=newCode();return hex(c).then(function(k){var P=diff(collect(),{},true);return call('marks_sync',{p_key:k,p_rev:0,p_patch:P,p_create:true}).then(function(j){put(ST,{code:c,key:k,rev:j.rev,seen:j.items||P,src:ALL,at:Date.now()});return c})})},
  /* 合言葉の先に何件あるかだけを見る（手元は変えない） */
  peek:function(c){return hex(c).then(function(k){return call('marks_sync',{p_key:k})}).then(function(j){var n=0,o=j.items||{};Object.keys(o).forEach(function(i){if(o[i][1]!==null)n++});return n})},
  /* 初めてつなぐ：両方の端末の印を残す */
  join:function(c){return hex(c).then(function(k){return call('marks_sync',{p_key:k}).then(function(){put(ST,{code:c,key:k,rev:0,seen:{},src:[],at:0});return run()})})},
  leave:function(){localStorage.removeItem(ST)},
  remove:function(){var st=state();return call('marks_delete',{p_key:st.key}).then(function(){localStorage.removeItem(ST)})},
  sync:function(){return run()}};

/* ---- いつ動くか：開いたとき、印を付けた少し後、離れるとき、戻ったとき ---- */
var t;function quiet(p){return p.catch(function(){})}
function due(ms){var s=state();return s&&!s.err&&Date.now()-(s.at||0)>ms}
function changed(){var s=state();if(!s||s.err)return false;var f=fresh(s);return !!f||Object.keys(diff(collect(),known(s.seen))).length>0}
if(!window.MARKS_MANUAL){
  if(due(20000)||changed())quiet(run());
  var later=function(){clearTimeout(t);t=setTimeout(function(){if(changed())quiet(run())},2500)};
  addEventListener('click',later);addEventListener('change',later);
  document.addEventListener('visibilitychange',function(){if(document.hidden){if(changed())quiet(run(true))}else if(due(60000))quiet(run())})}
})();
