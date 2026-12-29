// 公式一覧のHTMLを作る。各教科の src/build.mjs から呼ぶ
import fs from 'node:fs';import {createRequire} from 'node:module';import {parse} from './parse.mjs';
const require=createRequire(import.meta.url);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export function loadKatex(dir){const k=require(dir+'/katex.js');global.katex=k;globalThis.katex=k;return k}
export function makeTex(k){const cache={};return (s,d=true)=>cache[d+s]??=k.renderToString((d?'\\displaystyle ':'')+s,{output:'html',throwOnError:true,strict:'ignore'})}
export const inline=(s,tex)=>s.split('$').map((p,i)=>i%2?tex(p,false):esc(p)).join('');
const REL=/^(=|:|\\iff|\\implies|\\to(?![a-z])|\\geqq|\\leqq|\\equiv|\\fallingdotseq|\\rightleftharpoons|\\Rightarrow)\s*/;
export const lineHtml=(L,tex)=>{const m=L.r.match(REL);const rel=m?m[1]:'',r=m?L.r.slice(m[0].length):L.r;
    try{return `<div class="ln">${L.l?`<span class="l">${tex(L.l)}</span>`:''}${rel?`<span class="e">${rel===':'?'：':tex(rel,false)}</span>`:' '}<span class="r">${tex(r)}</span></div>`}catch(e){throw Error(L.at+' '+e.message)}};
export function sheetHtml(o){ // {files,figs,tex,href,head,foot,title,desc,canonical,subject,home,homeName,assets}
  const chs=parse(o.files),{tex}=o;let items=0,figs=0;
  const line=L=>lineHtml(L,tex);
  const body=chs.map((c,i)=>{const h=o.headOf?o.headOf(c,i):{no:i+1,gp:c.group};
    return `<section class="ch" id="${c.id}" data-name="${esc(c.name)}"><header class="ch-head"><span class="no">${h.no}</span><h2><span class="gp">${h.gp}　<span class="cnt">全${c.items.length}項目</span></span>${esc(c.name)}</h2><div class="lap"><span class="tally" role="img"></span><button class="lapb" type="button">1周した</button></div></header>${o.more?.[c.id]?.length?`<p class="more">${o.more[c.id].map(([u,t])=>`<a href="${u}">${esc(t)}</a>`).join('')}</p>`:''}
${c.items.map(it=>{items++;let fig='';if(it.fig){if(!o.figs[it.fig])throw Error(it.at+' 図がない '+it.fig);figs++;fig=`<div class="fig"><svg viewBox="0 0 120 84" aria-hidden="true">${o.figs[it.fig]()}</svg></div>`}
  const [url,lab]=o.href(it.link,c)||[];
  return `<article class="it" id="${it.id}"><h3><button class="ck" type="button" role="checkbox" aria-checked="false" aria-label="${esc(it.title)}を覚えた"></button>${esc(it.title)}${url?`<a href="${url}">${lab}</a>`:''}</h3>${fig}${it.cond?`<p class="cond">${inline(it.cond,tex)}</p>`:''}${it.lines.map(line).join('')}${it.notes.map(n=>`<p class="note">${inline(n,tex)}</p>`).join('')}</article>`}).join('\n')}
<p class="empty">この章の式は、すべて覚えた印がついています。</p></section>`}).join('\n');
  const groups=[...new Set(chs.map(c=>c.group))];
  const html=`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${o.canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${o.canonical}"><meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="${o.assets}sheet.css"><script src="/assets/look.js"></script>${o.head||''}</head>
<body data-subject="${o.subject}">
${o.top||''}<header class="bar"><a class="top" href="/">トップ</a><a class="home" href="${o.home}">←<span> ${esc(o.homeName)}</span></a><h1 class="vh">${esc(o.title)}</h1>
<label class="vh" for="sel">章を選ぶ</label><select id="sel">${groups.map(g=>`<optgroup label="${esc(g)}">${chs.filter(c=>c.group===g).map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</optgroup>`).join('')}</select>
<div class="tools"><button class="tb" id="t-hide" type="button" aria-pressed="false">隠す</button><button class="tb" id="t-todo" type="button" aria-pressed="false">まだの式</button><button class="tb" id="t-sheet" type="button" aria-pressed="false">一覧</button><button class="tb wide" id="t-print" type="button">印刷</button></div></header>
<main class="book"><div class="win"><div class="flow">
${body}
</div></div></main>
<footer class="foot"><button id="prev" type="button">← 前へ</button><div class="pos" id="pos" aria-live="polite"></div><button id="next" type="button">次へ →</button></footer>
<script src="${o.assets}record.js"></script><script src="${o.assets}sheet.js"></script>${o.foot||''}
</body></html>
`;return {html,chs,items,figs}}
