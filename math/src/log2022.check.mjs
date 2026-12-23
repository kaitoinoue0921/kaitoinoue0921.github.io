// 「共通テスト2022 対数」の答えの検算。node math/src/log2022.check.mjs
import {QS} from './log2022.mjs';
let bad=0;const ids=new Set();
for(const q of QS){if(ids.has(q.id)){console.log('同じid',q.id);bad++}ids.add(q.id);let ok=false;try{ok=q.test()===true}catch(e){console.log(e.message)}if(!ok){console.log('合わない',q.id,q.q);bad++}}
console.log(`検算 ${QS.length}問 合わない ${bad}`);process.exit(bad?1:0);
