// 物理の3ページを作る：node physics/src/build.mjs（先に node physics/src/check.mjs で検算）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {sheetHtml,loadKatex,makeTex} from '../../tools/sheet/build_sheet.mjs';import figs from './figs.mjs';import {moreFor} from '../../tools/links/more.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..'),out=path.join(here,'..');
const tex=makeTex(loadKatex(path.join(root,'assets/katex')));
const COUNT='<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
// Physics Lab に図つきの章があるものはそこへ、まだのものは文字のノートへ
const ready=JSON.parse(fs.readFileSync(path.join(here,'ready.json'),'utf8'));
const MORE=moreFor('physics'); // 対応表は tools/links/units.json
const r=sheetHtml({more:MORE,files:[path.join(here,'formulas.txt')],figs,tex,subject:'physics',assets:'/math/assets/',home:'../',homeName:'物理の太陽系儀',head:'<link rel="stylesheet" href="../theme.css">',
  title:'高校物理の公式一覧',desc:'高校物理の公式を17章・見開きで。使える条件と小さな図つき。式を隠して思い出す、覚えた式に印をつける、何周したかを数える。印刷もできます。',
  canonical:'https://kaitoinoue0921.github.io/physics/formulas/',
  href:(l,c)=>!l?null:ready.includes(c.id)?[`/physics-lab/chapters/${c.id}.html#${l}`,'図と問題 →']:[`/works/physics-notes/items/${l}.html`,'例題 →'],foot:COUNT});
fs.mkdirSync(path.join(out,'formulas'),{recursive:true});fs.writeFileSync(path.join(out,'formulas/index.html'),r.html);
console.log(`公式一覧 ${r.chs.length}章 ${r.items}項目 図${r.figs} ${(r.html.length/1024).toFixed(0)}KB`);
for(const f of ['door.mjs','what.mjs'])if(fs.existsSync(path.join(here,f)))await (await import('./'+f)).default({out,tex,chs:r.chs,COUNT,root,more:MORE});
