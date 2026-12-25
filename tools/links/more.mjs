// 対応表 units.json から、章ごとの関連ページ {章id:[[アドレス,名前]]} を作る
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..');
const PAT={math:'/works/math-patterns/',physics:'/works/physics-patterns/',chemistry:'/chem-lab/patterns/'};
export function moreFor(subject,extra={}){
  const T=JSON.parse(fs.readFileSync(path.join(here,'units.json'),'utf8'))[subject];
  const idx=JSON.parse(fs.readFileSync(path.join(root,'juken/guide/search-index.json'),'utf8')),name=Object.fromEntries(idx.map(x=>[x.href,x.title]));
  return Object.fromEntries(Object.entries(T).map(([id,t])=>{const L=[];
    if(subject==='math')L.push([`/works/math-notes/items/#${id}`,'ノート']);
    if(subject==='physics')L.push([`/physics-lab/chapters/${id}.html`,'図と問題'],[`/works/physics-notes/items/#ph-${id}`,'ノート']);
    if(subject==='chemistry')L.push([`/chem-lab/atlas/#u=${id}`,'図鑑の解説']);
    for(const [f,n] of t.pattern||[])L.push([PAT[subject]+f,'解き方の型'+(n?`（${n}）`:'')]);
    for(const g of t.guide||[]){const u=`/juken/guide/${subject}/${g}/`;if(!name[u])throw Error('例題がない '+u);L.push([u,'例題：'+name[u]])}
    if(t.set)L.push([`/juken/guide/challenge/#${t.set}`,'類題セット']);
    if(t.map)L.push([`/todai-math-map/n/#u-${id}`,'つながりと前提（受験数学マップ）']);
    return [id,[...L,...(extra[id]||[])]]}))}
