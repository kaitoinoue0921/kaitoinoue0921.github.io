// 対応表 units.json から、章ごとの関連ページ {章id:[[アドレス,名前]]} を作る
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..');
const PAT={math:'/works/math-patterns/',physics:'/works/physics-patterns/',chemistry:'/chem-lab/patterns/'};
export function moreFor(subject,extra={}){
  const T=JSON.parse(fs.readFileSync(path.join(here,'units.json'),'utf8'))[subject];
  const idx=JSON.parse(fs.readFileSync(path.join(root,'juken/guide/search-index.json'),'utf8')),name=Object.fromEntries(idx.map(x=>[x.href,x.title]));
  return Object.fromEntries(Object.entries(T).map(([id,t])=>{const L=[];
    if(t.page)return [id,[[t.page,'単元のページ（公式・型・例題）'],...(extra[id]||[])]];
    if(subject==='math')L.push([`/works/math-notes/items/#${id}`,'ノート']);
    if(subject==='physics')L.push([`/physics-lab/chapters/${id}.html`,'図と問題'],[`/works/physics-notes/items/#ph-${id}`,'ノート']);
    if(subject==='chemistry')L.push([`/chem-lab/atlas/#u=${id}`,'図鑑の解説']);
    for(const [f,n] of t.pattern||[])L.push([PAT[subject]+f,'解き方の型'+(n?`（${n}）`:'')]);
    for(const g of t.guide||[]){const u=`/juken/guide/${subject}/${g}/`;if(!name[u])throw Error('例題がない '+u);L.push([u,'例題：'+name[u]])}
    if(t.set)L.push([`/juken/guide/challenge/#${t.set}`,'類題セット']);
    if(t.map)L.push([`/todai-math-map/n/#u-${id}`,'つながりと前提（受験数学マップ）']);
    return [id,[...L,...(extra[id]||[])]]}))}
// 章ごとの、解法ガイドの例題 {章id:[[例題id,題]]}。扉の「もう一度やる所」（math/assets/weak.js）で使う
const EMPTY={math:'解法ガイドの例題で「詰まった」を押した所と、下の章の「苦手」を押した所が、ここに集まります。',physics:'解法ガイドの例題で「詰まった」を押した所と、下の章の「苦手」を押した所が、ここに集まります。',chemistry:'図鑑の短問で「わからない」「解説で理解」とした所、解法ガイドの例題で「詰まった」を押した所、下の章の「苦手」を押した所が、ここに集まります。'};
export function weakHtml(subject){
  const T=JSON.parse(fs.readFileSync(path.join(here,'units.json'),'utf8'))[subject],name=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root,'juken/guide/search-index.json'),'utf8')).map(x=>[x.href,x.title]));
  const L=Object.fromEntries(Object.entries(T).map(([c,t])=>[c,[...(t.guide||[]),...(t.setItems||[])].map(g=>{const n=name[`/juken/guide/${subject}/${g}/`];if(!n)throw Error('例題がない '+g);return [g,n]})]).filter(([,v])=>v.length));
  return `<section class="weak" id="weak" aria-labelledby="h-weak" data-empty="${EMPTY[subject]}"><h3 id="h-weak">もう一度やる所</h3><div class="wb" aria-live="polite"></div></section><script type="application/json" id="weak-data">${JSON.stringify(L).replace(/</g,'\\u003c')}</script>`}
