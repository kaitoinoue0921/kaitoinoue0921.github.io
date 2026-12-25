// 化学の3ページを作る：node chemistry/src/build.mjs（先に node chemistry/src/check.mjs で検算）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {sheetHtml,loadKatex,makeTex} from '../../tools/sheet/build_sheet.mjs';import figs from './figs.mjs';import {moreFor} from '../../tools/links/more.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..'),out=path.join(here,'..');
const k=loadKatex(path.join(root,'assets/katex'));new Function('module','exports','require','define',fs.readFileSync(path.join(root,'assets/katex/mhchem.js'),'utf8'))(undefined,undefined,undefined,undefined);const tex=makeTex(k);
const COUNT='<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
const MORE=moreFor('chemistry'); // 対応表は tools/links/units.json
const r=sheetHtml({more:MORE,files:[path.join(here,'formulas.txt')],figs,tex,subject:'chemistry',assets:'/math/assets/',home:'../',homeName:'化学の地底図',head:'<link rel="stylesheet" href="../theme.css">',
  title:'高校化学の公式・反応式一覧',desc:'高校化学の公式と反応式を21章・見開きで。使える条件と小さな図つき。式を隠して思い出す、覚えた式に印をつける、何周したかを数える。印刷もできます。',
  canonical:'https://kaitoinoue0921.github.io/chemistry/formulas/',href:l=>l?[`/chem-lab/atlas/#i=${l}`,'解説 →']:null,foot:COUNT});
fs.mkdirSync(path.join(out,'formulas'),{recursive:true});fs.writeFileSync(path.join(out,'formulas/index.html'),r.html);
console.log(`公式一覧 ${r.chs.length}章 ${r.items}項目 図${r.figs} ${(r.html.length/1024).toFixed(0)}KB`);
for(const f of ['door.mjs','what.mjs'])if(fs.existsSync(path.join(here,f)))await (await import('./'+f)).default({out,tex,chs:r.chs,COUNT,root,more:MORE});
