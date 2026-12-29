import fs from 'fs';import {choices,points} from '../shell.mjs';
const rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),ex=(f,n)=>rd(f).replace(/^import.*\n/gm,'').replace('export const '+n,'const '+n);
const steps=[
{n:'予想',h:'爪だけの足跡。恐竜は、何をしていた？',t:`<p class="lead">ボリビアの岩に、3本の爪でひっかいた跡が、左右交互に続いている。この列には、足の裏の跡がない。</p>`,b:choices(['つま先だけで、速く走っていた','水に浮いて、泳いでいた','どろですべって、ころびかけた'])},
{n:'試す',h:'水を深くすると、足跡はどう変わる？',t:`<p class="lead" id="say"></p><p class="sm" id="say2"></p>`,b:`<label class="spd"><span>水の深さ</span><input type="range" id="v" min="0" max="140" value="0" aria-label="水の深さ" aria-describedby="say"></label><div class="tick"><button data-v="0">水なし</button><button data-v="45">ひざ</button><button data-v="90">腰</button><button data-v="135">もっと深く</button></div><p class="sm">恐竜の腰の高さは、足跡から計算した平均の約90cm。</p>`},
{n:'答え',h:'歩いた岸に水がきて、その上を泳いだ',t:`<p class="lead" id="ts"></p><p class="fb" id="fb"></p><label class="spd"><span>時間</span><input type="range" id="z" min="0" max="100" value="0" aria-label="時間" aria-describedby="ts"></label>`,b:points(['<b>順番</b>：爪の跡が、歩いた足跡の上を横切っている。だから、歩いたのが先。','<b>数</b>：9か所を合わせてサッカー場ほどの岩の面に、歩いた足跡が1万6600個、泳いだ跡が1378個。足跡の数も、続いた泳ぎの跡の数も、世界最多と報告された。'])},
{n:'なぜ',h:'どこへ向かっていた？',t:`<p class="lead" id="ks"></p><div class="tick two"><button data-w="0">歩いた跡</button><button data-w="1">泳いだ跡</button></div>`,b:`<p class="lead">向きがそろい、何列も並ぶ。研究者は、集団で動いていた可能性が高いとみている。</p><p class="sm">足跡どうしが重なる所もあり、1回ではなく、別の時間に何度も通っていた。色をつけた扇は、向きの範囲。広さは、数の多さではない。</p>`},
{n:'だから',h:'同じ90cmの水で、人は立ち、恐竜は浮く',t:`<p class="so2" id="ws"></p><label class="spd"><span>水の深さ</span><input type="range" id="k" min="0" max="140" value="90" aria-label="水の深さ" aria-describedby="ws"></label>`,b:points(['<b>体の向き</b>：人の体は縦に長い。この恐竜は横に長いので、腰の深さで胴が水に入り、軽くなる。','<b>足跡で分かること</b>：骨が残らない場所でも、その日の水の深さと、動き方が残る。'])+`<p class="sm">たしかさ：泳いだ跡という見方と、歩いたのが先という順番は、跡の形と重なり方が根拠です。分かっていないのは、恐竜の種類、泳いだものの大きさ、同じ群れだったか、湖だったか、海とつながった水だったか。</p>`}];
export default {id:'swim',title:'爪だけの足跡。恐竜は、何をしていた？',desc:'ボリビアの岩に残る、爪のひっかき跡のなぞを解く読みもの。水の深さを変えると足跡がどう変わるかを試し、歩いた岸に水がきて恐竜が泳いだ順番を確かめます。出典つき。',steps,
src:[['足跡の数・向き・腰の高さ・泳いだ跡：Esperante ほか 2025（PLOS ONE）','https://doi.org/10.1371/journal.pone.0335973']],
note:['岩の面の広さは、近くにある9か所の合計で7485平方メートル。サッカー場（105m×68m）は7140平方メートルです。','恐竜の種類は分かっていないため、同じくらいの大きさの肉食恐竜の、一般的な体つきでかきました。','深さと足跡の変わり方は、論文の説明をもとにした目安です。この場所では、歩きから泳ぎへ移る途中の跡は見つかっていません。','人と恐竜の浮き方の比べは、体の形からの見積もりです。人の身長は170cmにしました。','岸の景色、足跡の並び、動きは想像です。'],
stage:`<div class="hud"><p><span>水の深さ</span><b id="ct">0</b><span>cm</span></p></div>
<svg id="sv" viewBox="-690 -440 1380 490" role="img" aria-label="岩に残る爪の跡と、水の中の恐竜"><defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a9c6cf"/><stop offset="1" stop-color="#f3ead6"/></linearGradient><linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5f9aa3" stop-opacity=".5"/><stop offset="1" stop-color="#2e6673" stop-opacity=".62"/></linearGradient></defs>
<g id="bg"></g><g id="sl"></g><g class="rex" id="d1"></g><g class="hu" id="hm"></g><g id="wt"></g><g id="fg"></g></svg>`,
js:ex('../bonekit.mjs','B')+ex('../../zukan/limb.mjs','LB')+ex('../../zukan/thero.mjs','TH')+ex('../../zukan/human.mjs','HU')+rd('scene.js')};
