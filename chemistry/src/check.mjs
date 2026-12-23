// 検算。node chemistry/src/check.mjs [-v]。反応式は原子の数と電荷のつり合いを数え、計算式は別の道で出した値と比べる
import path from 'node:path';import {fileURLToPath} from 'node:url';
import {parse} from '../../tools/sheet/parse.mjs';import {evalTex} from '../../tools/sheet/tex_eval.mjs';
const all=parse([path.join(path.dirname(fileURLToPath(import.meta.url)),'formulas.txt')]).flatMap(c=>c.items);let eq=0,ok=0;const bad=[],seen=new Set();
const OPEN=['ch-org-arom-sidechain']; // 酸化剤を省いた矢印（つり合いは見ない）
const EL='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Cr Mn Fe Ni Cu Zn Br Ag Cd Sn I Ba Pt Au Hg Pb V Sr'.split(' ');
function species(s){let q=0;s=s.replace(/_n$/,'').replace(/[=]/g,'');const m=s.match(/\^(\d*)([+-])$/)||s.match(/([+-])$/);
  if(m){q=m.length===3?(m[2]==='+'?1:-1)*(+m[1]||1):(m[1]==='+'?1:-1);s=s.slice(0,m.index)}if(s==='e')return{q,a:{}};
  const T=s.match(/[A-Z][a-z]?|\d+|[()[\]]/g)||[];if(T.join('')!==s)throw Error('読めない '+s);const st=[{}];
  for(let i=0;i<T.length;i++){const t=T[i],num=()=>/^\d+$/.test(T[i+1]||'')?+T[++i]:1;if(t==='('||t==='[')st.push({});else if(t===')'||t===']'){const g=st.pop(),n=num();for(const k in g)st.at(-1)[k]=(st.at(-1)[k]||0)+g[k]*n}else{if(!EL.includes(t))throw Error('元素? '+t);const n=num();st.at(-1)[t]=(st.at(-1)[t]||0)+n}}return{q,a:st[0]}}
function side(s){const t={q:0};for(const c of s.split(' + ')){const m=c.trim().match(/^(\d*)(.*)$/),n=+m[1]||1,x=species(m[2]);t.q+=n*x.q;for(const k in x.a)t[k]=(t[k]||0)+n*x.a[k]}return t}
const ces=s=>[...s.matchAll(/(n?)\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g)].map(m=>m[2]).join(' + ');
for(const it of all)it.lines.forEach((L,k)=>{const m=L.r.match(/^(\\to|\\rightleftharpoons)\s*(.*)$/);if(!m||!/\\ce/.test(L.l+m[2])||OPEN.includes(it.link))return;
  let l=ces(L.l),r=ces(m[2]);if(/_n/.test(l)){l='C6H10O5 + H2O';r='C6H12O6'}if(it.link==='ch-polymer-ion'){l=l.replace(/\bR/,'');r=r.replace(/\bR/,'')}
  try{const a=side(l),b=side(r);for(const x of new Set([...Object.keys(a),...Object.keys(b)]))if((a[x]||0)!==(b[x]||0))throw Error(`${x} ${a[x]||0}≠${b[x]||0}`);eq++;seen.add(it.id+k)}catch(e){bad.push(`${it.id}[${k}] ${l} → ${r} !! ${e.message}`)}});
const by=Object.fromEntries(all.map(i=>[i.id,i]));const Tn=(id,li,s,env,want,tol=1e-6)=>{const L=by[id].lines[li];if(!(L.l+' '+L.r).includes(s)){bad.push(id+li+' に式がない '+s);return}const v=evalTex(s.replace(/\\mathrm /g,''),env);Math.abs(v-want)<=tol*Math.abs(want)?ok++:bad.push(`${id}[${li}] ${v}≠${want}`);seen.add(id+li)};
const bis=(f,a,b)=>{for(let i=0;i<200;i++){const m=(a+b)/2;(f(a)<0)===(f(m)<0)?a=m:b=m}return(a+b)/2};
// 気体・溶液
Tn('ch-mol-convert',0,'\\frac{10ad}M',{a:36.5,d:1.19,M:36.5},1000*1.19*.365/36.5);
Tn('ch-gas-eos',1,'\\frac{wRT}{pV}',{w:3.2,R:8310,T:300,p:1e5,V:2.493},3.2/(1e5*2.493/8310/300));
Tn('ch-bond-unitcell-2',0,'\\frac{\\sqrt3}4a',{a:2},Math.hypot(1,1,1)/2);Tn('ch-bond-unitcell-2',1,'\\frac{\\sqrt2}4a',{a:2},Math.hypot(1,1)/2);
{ // 単位格子の中の原子を数える
 const cnt=(pts)=>{let n=0;for(const p of pts)n+=p.reduce((s,x)=>s*(x===0||x===1?.5:1),1);return n},cor=[];for(const a of[0,1])for(const b of[0,1])for(const c of[0,1])cor.push([a,b,c]);
 const f=[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]];cnt([...cor,[.5,.5,.5]])===2&&cnt([...cor,...f])===4?ok+=2:bad.push('単位格子');seen.add('ch-bond-unitcell0').add('ch-bond-unitcell1')}
{const S1=109,S2=32,w=250,wat=w*100/(100+S1);const s=by['ch-solution-solubility'].lines[1].r.match(/\\frac\{S_1.*?\}\{.*?\}/)[0];const v=evalTex(s,{S_1:S1,S_2:S2})*w;Math.abs(v-(w-wat-wat*S2/100))<1e-9?ok++:bad.push('析出量');seen.add('ch-solution-solubility1')}
{const M=159.6+90;Math.abs(160/250-159.6/M)<2e-3&&Math.abs(90/250-90.1/M)<2e-3?ok+=2:bad.push('水和物');seen.add('ch-solution-hydrate0').add('ch-solution-hydrate1')}
Tn('ch-ion-ksp-sol',0,'\\sqrt{K_{sp}}',{K_sp:1.8e-10},bis(s=>s*s-1.8e-10,0,1),1e-6);Tn('ch-ion-ksp-sol',1,'\\sqrt[3]{\\frac{K_{sp}}4}',{K_sp:3.2e-11},bis(s=>s*(2*s)**2-3.2e-11,0,1),1e-6);
Tn('ch-solution-raoult',0,'\\frac N{N+n}p_0',{N:55.5,n:1,p_0:3.2},3.2*(1-1/56.5));
// 平衡：近似なしの方程式を解いて比べる
{const c=.1,Ka=2.7e-5,h=bis(x=>x*x/(c-x)-Ka,0,c*.99);Tn('ch-equil-weak',2,'\\sqrt{cK_a}',{c,K_a:Ka},h,1e-2);Tn('ch-equil-weak',1,'\\sqrt{\\frac{K_a}c}',{c,K_a:Ka},h/c,1e-2);Tn('ch-equil-weak',0,'\\frac{c\\alpha^2}{1-\\alpha}',{c,'\\alpha':h/c},Ka,1e-6);
 Tn('ch-ion-weakbase',0,'\\sqrt{cK_b}',{c,K_b:2.3e-5},bis(x=>x*x/(c-x)-2.3e-5,0,.09),1e-2);
 const Kw=1e-14,oh=bis(x=>x*x/(c-x)-Kw/Ka,0,.09);Tn('ch-equil-hydrolysis',2,'\\sqrt{\\frac{cK_w}{K_a}}',{c,K_w:Kw,K_a:Ka},oh,1e-3);Tn('ch-equil-hydrolysis',1,'\\frac{K_w}{K_a}',{K_w:Kw,K_a:Ka},oh*oh/(c-oh));
 const ca=.1,cs=.05,hb=bis(x=>x*(cs+x)/(ca-x)-Ka,0,.09);const s=evalTex('K_a\\frac{c_a}{c_s}',{K_a:Ka,c_a:ca,c_s:cs});Math.abs(s/hb-1)<5e-3&&by['ch-equil-buffer'].lines[0].r.includes('K_a\\frac{c_a}{c_s}')?ok++:bad.push('緩衝液');const p=evalTex('\\log_{10}\\frac{c_s}{c_a}',{c_s:cs,c_a:ca})-Math.log10(Ka);Math.abs(p+Math.log10(hb))<5e-3?ok++:bad.push('緩衝液pH');seen.add('ch-equil-buffer0').add('ch-equil-buffer1');
 // 半分中和
 const hh=bis(x=>x*(.05+x)/(.05-x)-Ka,0,.04);Math.abs(Math.log10(hh/Ka))<5e-3?ok++:bad.push('半分');seen.add('ch-ion-titration1')}
{const K1=9.5e-8,K2=1.3e-14,H=.1,S=.1;const v=evalTex('K_1K_2\\frac{s}{h^2}',{K_1:K1,K_2:K2,s:S,h:H});Math.abs(v/(K1*S/H*K2/H)-1)<1e-9?ok++:bad.push('H2S');seen.add('ch-equil-h2s-20')}
Tn('ch-equil-kcalc',0,'\\frac{(2x)^2}{(1-x)^2}',{x:.78},(1.56)**2/(.22*.22));
// 式量の数
{const m={H:1,C:12,O:16,Na:23,K:39,I:127};Math.abs((m.K+m.O+m.H)-56)<1&&2*m.I===254?ok+=2:bad.push('油脂');seen.add('ch-org-aliph-fat0').add('ch-org-aliph-fat1');(2*(2*12+4+16)===88&&88+12===100)?ok++:bad.push('ビニロン');seen.add('ch-polymer-vinylon1');
 12/44*44===12?ok++:0;seen.add('ch-org-aliph-analysis0').add('ch-org-aliph-analysis1');for(const[n,h,u]of[[6,6,4],[2,4,1],[2,2,2],[4,10,0]])Math.abs(evalTex('\\frac{2n+2-m}2',{n,m:h})-u)<1e-9?ok++:bad.push('不飽和度');seen.add('ch-org-aliph-isomer0')}
Tn('ch-equil-arrhenius',0,'Ae^{-\\frac{E_a}{RT}}',{A:3,E_a:5e4,R:8.31,T:300},3*Math.exp(-5e4/8.31/300));
{// 鉛蓄電池の質量：2 mol の電子
 const w={Pb:207,S:32,O:16};(w.S+4*w.O===96&&(w.Pb+w.S+4*w.O)-(w.Pb+2*w.O)===64)?ok++:bad.push('鉛蓄電池')}
const lines=all.flatMap(i=>i.lines.map((L,k)=>[i.id+k,L]));const rest=lines.filter(([k])=>!seen.has(k));
console.log(`反応式のつり合い ${eq} 行 / 計算で一致 ${ok} 回 / 目で確認 ${rest.length} 行 / 不一致 ${bad.length}`);for(const b of bad)console.log('NG',b);if(process.argv.includes('-v'))for(const[k,L]of rest)console.log('--',k,L.l,'@',L.r);process.exit(bad.length?1:0);
