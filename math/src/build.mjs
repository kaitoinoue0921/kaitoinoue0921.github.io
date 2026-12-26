// 数学の3ページを作る：node math/src/build.mjs（先に node math/src/check.mjs で検算）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {sheetHtml,loadKatex,makeTex} from '../../tools/sheet/build_sheet.mjs';import figs from './figs.mjs';import {ubar,UNITS} from './unit.mjs';import {parse} from '../../tools/sheet/parse.mjs';import {moreFor} from '../../tools/links/more.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..'),out=path.join(here,'..');
const tex=makeTex(loadKatex(path.join(root,'assets/katex')));
const COUNT='<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
// 章の見出しの下と、星の目録に出す関連ページ（章id → [アドレス, 名前]）
const EXTRA={explog:[['/math/kyotsu-2022-log/','共通テスト2022の対数を解くための知識']]},MORE=moreFor('math',EXTRA);
// 公式一覧の上にも、単元のページと同じ帯を出す。章を変えると行き先も変わる
const LK=JSON.parse(fs.readFileSync(path.join(root,'tools/links/units.json'),'utf8')).math,CH=parse([1,2].map(n=>path.join(here,`formulas-${n}.txt`)));
const BARS=Object.fromEntries(CH.map(c=>[c.id,ubar('math',c.id,c.name+(CH.filter(x=>x.name===c.name).length>1?`（${c.group}）`:''),'sheet','',LK[c.id].pattern?.[0][0].replace('.html','')||'')]));
const SYNC=`<script type="application/json" id="bars">${JSON.stringify(BARS).replace(/</g,'\\u003c')}</script><script>(function(){var M=JSON.parse(document.getElementById('bars').textContent),s=document.getElementById('sel'),c='';function f(){if(s.value===c||!M[s.value])return;c=s.value;document.getElementById('ub').innerHTML=M[c]}new MutationObserver(f).observe(document.getElementById('pos'),{childList:true,subtree:true});s.addEventListener('change',f);f()})()</script>`;
const r=sheetHtml({head:'<link rel="stylesheet" href="../assets/ubar.css"><style>body{--ubh:46px}#ub{height:var(--ubh);overflow:hidden}.book{height:calc(100dvh - var(--bar) - var(--foot) - var(--ubh))}.bar .home{display:none}@media(max-width:720px){body{--ubh:86px}}@media print{#ub{display:none}}</style>',top:`<div id="ub">${BARS[CH[0].id]}</div>`,more:MORE,files:[1,2].map(n=>path.join(here,`formulas-${n}.txt`)),figs,tex,subject:'math',assets:'../assets/',home:'../',homeName:'数学の星図',
  title:'高校数学の公式一覧',desc:'高校数学の公式を22単元・見開きで。成り立つ条件と小さな図つき。式を隠して思い出す、覚えた式に印をつける、何周したかを数える。印刷もできます。',
  canonical:'https://kaitoinoue0921.github.io/math/formulas/',
  href:l=>!l?null:l.startsWith('map:')?[`/todai-math-map/n/${l.slice(4)}.html`,'マップ →']:[`/works/math-notes/items/${l}.html`,'例題 →'],foot:SYNC+COUNT});
fs.mkdirSync(path.join(out,'formulas'),{recursive:true});fs.writeFileSync(path.join(out,'formulas/index.html'),r.html);
console.log(`公式一覧 ${r.chs.length}章 ${r.items}項目 図${r.figs} ${(r.html.length/1024).toFixed(0)}KB`);
for(const f of ['door.mjs','what.mjs','log2022.mjs','unit.mjs'])if(fs.existsSync(path.join(here,f)))await (await import('./'+f)).default({out,tex,chs:r.chs,figs,COUNT,root,more:MORE,extra:EXTRA});
