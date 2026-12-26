// 数学の3ページを作る：node math/src/build.mjs（先に node math/src/check.mjs で検算）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {sheetHtml,loadKatex,makeTex} from '../../tools/sheet/build_sheet.mjs';import figs from './figs.mjs';import {moreFor} from '../../tools/links/more.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..'),out=path.join(here,'..');
const tex=makeTex(loadKatex(path.join(root,'assets/katex')));
const COUNT='<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
// 章の見出しの下と、星の目録に出す関連ページ（章id → [アドレス, 名前]）
const MORE=moreFor('math',{explog:[['/math/kyotsu-2022-log/','共通テスト2022の対数を解くための知識']]});
const r=sheetHtml({more:MORE,files:[1,2].map(n=>path.join(here,`formulas-${n}.txt`)),figs,tex,subject:'math',assets:'../assets/',home:'../',homeName:'数学の星図',
  title:'高校数学の公式一覧',desc:'高校数学の公式を22単元・見開きで。成り立つ条件と小さな図つき。式を隠して思い出す、覚えた式に印をつける、何周したかを数える。印刷もできます。',
  canonical:'https://kaitoinoue0921.github.io/math/formulas/',
  href:l=>!l?null:l.startsWith('map:')?[`/todai-math-map/n/${l.slice(4)}.html`,'マップ →']:[`/works/math-notes/items/${l}.html`,'例題 →'],foot:COUNT});
fs.mkdirSync(path.join(out,'formulas'),{recursive:true});fs.writeFileSync(path.join(out,'formulas/index.html'),r.html);
console.log(`公式一覧 ${r.chs.length}章 ${r.items}項目 図${r.figs} ${(r.html.length/1024).toFixed(0)}KB`);
for(const f of ['door.mjs','what.mjs','log2022.mjs','unit.mjs'])if(fs.existsSync(path.join(here,f)))await (await import('./'+f)).default({out,tex,chs:r.chs,figs,COUNT,root,more:MORE});
