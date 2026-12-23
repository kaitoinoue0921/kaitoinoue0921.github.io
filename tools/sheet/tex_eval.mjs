// 画面に出す LaTeX そのものに数を入れて計算する小さな評価器（検算用）
export class Skip extends Error{}
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log};
const fact=n=>{if(n<0||Math.abs(n-Math.round(n))>1e-9)throw new Skip('fact');let r=1;for(let i=2;i<=n;i++)r*=i;return r};
export const nCr=(n,r)=>fact(n)/fact(r)/fact(n-r);
export function tokenize(s){
  s=s.replace(/\\(left|right|,|;|!|displaystyle|dfrac|tfrac)/g,(m,a)=>/frac/.test(a)?'\\frac':'').replace(/\\ /g,' ').replace(/\{\}(?=_)/g,'');
  const t=[];const re=/\\[a-zA-Z]+|\\[{}]|\d+\.\d+|[0-9]|\S/g;let m;while(m=re.exec(s))t.push(m[0]);return t}
export function evalTex(src,env={},sg=1){
  const T=tokenize(src);let i=0;const peek=()=>T[i];
  const eat=x=>{if(T[i]!==x)throw new Skip(`${x} を期待: ${T.slice(i,i+4).join(' ')}`);i++};
  const group=()=>{ // {...} か1文字
    if(peek()==='{'){let d=0,j=i;do{if(T[j]==='{')d++;if(T[j]==='}')d--;j++}while(d);const g=T.slice(i+1,j-1);i=j;return g}
    if(peek()==='\\frac'||peek()==='\\sqrt'){const s=i;atomRaw();return T.slice(s,i)}
    return [T[i++]]};
  const atomRaw=()=>{const c=T[i++];if(c==='\\sqrt'&&peek()==='[')while(T[i++]!==']');group();if(c==='\\frac')group()};
  const sub=(g,e=env)=>evalTex(g.join(' '),e,sg);
  const val=n=>{if(!(n in env))throw new Skip('変数 '+n);return env[n]};
  const starts=x=>x!==undefined&&!['+','-','=',')',']','}','\\}',',','\\pm','\\mp','\\cdot','\\cdots','\\div','|end','\\leqq','\\geqq','<','>','/'].includes(x);
  let absDepth=0;
  function expr(){let s=1;if(peek()==='-'){i++;s=-1}else if(peek()==='\\pm'){i++;s=sg}else if(peek()==='\\mp'){i++;s=-sg}else if(peek()==='+')i++;
    let v=s*term();for(;;){const c=peek();if(c==='+'){i++;v+=term()}else if(c==='-'){i++;v-=term()}else if(c==='\\pm'){i++;v+=sg*term()}else if(c==='\\mp'){i++;v-=sg*term()}else return v}}
  function term(){let v=factor();for(;;){const c=peek();if(c==='\\cdot'){i++;v*=factor();continue}if(c==='|'&&absDepth)return v;if(starts(c)&&c!=='d'||c==='d'&&'d' in env&&!intVar){v*=factor()}else return v}}
  let intVar=null;
  function post(v){for(;;){if(peek()==='^'){i++;const g=group();if(g.join('')==='\\circ')v=v*Math.PI/180;else v=Math.pow(v,sub(g))}else if(peek()==='!'){i++;v=fact(v)}else return v}}
  function funcArg(){if(peek()==='('||peek()==='|')return factor();let v=1,n=0;
    while(starts(peek())&&!(peek().slice(1) in FN&&peek()[0]==='\\')&&peek()!=='('&&!(n&&peek()==='|')&&peek()!=='\\sum'){v*=factor();n++}
    if(!n)throw new Skip('引数なし');return v}
  function name(base){ // 添字・プライムつきの名前
    let n=base;let pr=0;while(peek()==="'"){i++;pr++}
    if(peek()==='_'){i++;n+='_'+group().join('');while(peek()==='{'&&T[i+1]==='}')i+=2;while(peek()==="'"){i++;pr++}}
    return n+"'".repeat(pr)}
  function factor(){
    const c=T[i++];if(c===undefined)throw new Skip('終端');
    if(/^\d/.test(c)){let s=c;while(peek()!==undefined&&/^\d$/.test(peek())&&!c.includes('.'))s+=T[i++];return post(+s)}
    if(c==='\\{'||c==='('||c==='['){const end={'\\{':'\\}','(':')','[':']'}[c];const s=absDepth,iv=intVar;absDepth=0;intVar=null;const v=expr();absDepth=s;intVar=iv;eat(end);
      let pr=0;while(peek()==="'"){i++;pr++}if(pr)throw new Skip('微分');return post(v)}
    if(c==='{'){const v=expr();eat('}');return post(v)}
    if(c==='|'){absDepth++;const v=expr();eat('|');absDepth--;return post(Math.abs(v))}
    if(c==='\\frac'){const a=group(),b=group();if(a[0]==='d'||a[0]==='\\triangle')throw new Skip('微分');return post(sub(a)/sub(b))}
    if(c==='\\sqrt'){let n=2;if(peek()==='['){i++;const g=[];while(peek()!==']')g.push(T[i++]);i++;n=sub(g)}const v=sub(group());return post(v<0?NaN:Math.pow(v,1/n))}
    if(c==='\\pi')return post(Math.PI);
    if(c==='\\infty')return 1e7;
    const f=c[0]==='\\'?c.slice(1):null;
    if(f in FN){let p=1,b=null;for(;;){if(peek()==='^'){i++;p=sub(group())}else if(peek()==='_'){i++;b=sub(group())}else break}
      const a=funcArg();let v=FN[f](a);if(b!==null)v/=Math.log(b);return Math.pow(v,p)}
    if(c==='\\sum'){eat('_');const lo=group();let hi=['n'];if(peek()==='^'){i++;hi=group()}const k=lo[0],s=sub(lo.slice(2)),e=Math.min(sub(hi),4000);const st=i;let v=0;
      for(let q=s;q<=e;q++){i=st;const old=env[k];env[k]=q;v+=term();if(old===undefined)delete env[k];else env[k]=old}return v}
    if(c==='\\int'){eat('_');const lo=sub(group());eat('^');const hi=sub(group());const st=i;let j=i,d=0;for(;;j++){if(T[j]==='{')d++;if(T[j]==='}')d--;if(T[j]==='d'&&!d&&/^[a-z]$|^\\theta$/.test(T[j+1]||''))break;if(j>T.length)throw new Skip('int')}
      const x=T[j+1],body=T.slice(st,j);const N=2000,g=t=>evalTex(body.join(' ')||'1',{...env,[x]:t},sg);
      let v=0;const h=(hi-lo)/N;for(let q=0;q<N;q++)v+=g(lo+(q+.5)*h);i=j+2;return v*h}
    if(c==='\\lim'){eat('_');const g=group(),x=g[0],to=g.slice(2).join('');const inf=to==='\\infty',at=inf?0:sub(g.slice(2));const body=T.slice(i);i=T.length;
      const pts=inf?(x==='n'?[4000]:[200]):[1e-4,-1e-4];return pts.map(e=>evalTex(body.join(' '),{...env,[x]:inf?e:at+e},sg)).reduce((a,b)=>a+b)/pts.length}
    if(c==='_'){const n=sub(group());if(peek()==='\\mathrm'){i++;const k=group().join('');eat('_');const r=sub(group());return post(k==='P'?fact(n)/fact(n-r):k==='H'?nCr(n+r-1,r):nCr(n,r))}throw new Skip('添字')}
    if(/^[a-zA-Z]$/.test(c)||/^\\(alpha|beta|gamma|theta|varphi|omega|sigma|lambda|mu|rho|nu|varepsilon)$/.test(c)){
      const nm=name(c);
      if(typeof env[nm]==='function'){if(peek()!=='('&&peek()!=='\\left')throw new Skip('関数');i++;const a=expr();eat(')');return post(env[nm](a))}
      if(nm==='e'&&!('e' in env))return post(Math.E);
      return post(val(nm))}
    throw new Skip('記号 '+c)}
  const v=expr();if(i<T.length)throw new Skip('残り: '+T.slice(i,i+5).join(' '));return v}
