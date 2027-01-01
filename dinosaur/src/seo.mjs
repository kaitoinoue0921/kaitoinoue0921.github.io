// 検索向けの題名・構造化データ・広告・文章版。恐竜の全ページが使う
const S='https://kaitoinoue0921.github.io';
// 広告は画面の下の小さい帯だけ（上に出る形と、広がる形は使わない）。全画面の広告は AdSense の管理画面で止める
export const AD='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1744436882685241" data-overlays="collapsed-bottom" crossorigin="anonymous"></script>';
export const TITLES={
 run:'ティラノサウルスは走れた？速さは時速何kmか、骨の強さで確かめる',
 nest:'2トンの恐竜は卵をどう抱いた？つぶさない巣の形',
 grape:'恐竜の絶滅でブドウが広がった？種の化石と森の変化',
 dog:'犬に赤い色が見えにくいのはなぜ？恐竜時代と色の見え方',
 spring:'恐竜を絶滅させた隕石が落ちた季節は？魚の化石で分かったこと',
 polar:'北極にも恐竜がいた？太陽がのぼらない冬の過ごし方',
 days:'恐竜時代の1年は何日？1日の長さと月の距離',
 neck:'首が15mの恐竜マメンキサウルス。長い首を支えたしくみ',
 geyser:'大きな恐竜は卵をどう温めた？温泉の熱を使った巣',
 spino:'スピノサウルスのあごの傷はだれがかんだ？11の傷と歯型',
 swim:'恐竜は泳いだ？ボリビアに残る爪だけの足跡',
 baby:'ティラノサウルスの赤ちゃんの大きさは？約2.5kgの化石'};
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const crumbs=l=>({'@type':'BreadcrumbList',itemListElement:l.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:S+x[1]}))});
const org={'@type':'Organization',name:'小さな実験室',url:S+'/'};
export const ldPage=(name,desc,path,type='Article')=>ld({'@context':'https://schema.org','@graph':[{'@type':type,[type==='Article'?'headline':'name']:name,description:desc,url:S+path,inLanguage:'ja',image:S+'/dinosaur/ogp.png',author:org,publisher:org},crumbs([['小さな実験室','/'],['恐竜、なぜ分かる？','/dinosaur/'],...(path==='/dinosaur/'?[]:[[name,path]])])]});
// 図の操作が要らない文だけを、画面の部品から取り出す。答え・なぜ・だから の3画面ぶん
const OP=/つまみ|みよう|ボタン|動かし|押す|左は|右は|オレンジ色|山の図|1つの山|大きさの比|模式図です|黒い箱|座ったら|色をつけた扇|広さは、数の|大きくかいた/;
// 画面では図の動きに合わせて出る文を、文章版に足す（文は各題の scene.js と同じ中身）。{題:{画面の番号:文}}
const MORE={
 run:{3:'同じ形のまま背が2倍になると、重さは2×2×2で8倍、骨の切り口は2×2で4倍になる。骨1cm²が支える重さは2倍になる。'},
 nest:{2:'卵に体重をのせず、穴の地面にのせた。化石で見つかった巣も、大きいものは穴が236cmある。',3:'2トンの体が卵にじかにのると、卵はつぶれてしまう。'},
 dog:{2:'遠い祖先は、色を感じる細胞を4種類もっていた。暗い所では色を見分ける力があまり役に立たず、2種類がなくなった。犬は2種類のままで、赤と緑の光を同じ細胞で受ける。',4:'赤の光を受ける細胞の遺伝子がコピーされ、片方が少し変わって、緑の光を受けるようになった。2つは今も98%以上同じ。'},
 neck:{2:'中までつまった骨だと、首はとても重い。'},
 geyser:{2:'親が抱かなくても、地面の熱が卵を温めてくれる。',4:'トンガの島の鳥マラウは、火山で温かい土に1.7mまで穴を掘り、卵をうめる。穴の底は31〜34℃。'},
 polar:{2:'恐竜は、北極で子どもを産んでいた。'}};
const clean=h=>h.replace(/<br>/g,'、').replace(/<(?!\/?b>)[^>]*>/g,'').split(/(?<=。)/).filter(s=>s.trim()&&!OP.test(s)).join('').trim();
const text=h=>{const x=h.replace(/<(button|label|svg)\b[\s\S]*?<\/\1>/g,'').replace(/<div class="scale">[\s\S]*$/,'');return [...x.matchAll(/<ol[^>]*>([\s\S]*?)<\/ol>|<p[^>]*>([\s\S]*?)<\/p>/g)].map(m=>{if(m[2]!==undefined){const c=clean(m[2]);return c&&`<p>${c}</p>`}const li=[...m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(l=>clean(l[1].replace(/<i>\d<\/i>/,'').replace(/<\/b><p>/,'</b>：'))).filter(Boolean);return li.length?`<ul>${li.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}).join('')};
export const readable=t=>`<details class="txt"><summary>答えと理由を文章で読む</summary>${t.steps.map((s,i)=>i<2?'':`<h2>${s.h}</h2>${MORE[t.id]?.[i]?`<p>${MORE[t.id][i]}</p>`:''}${text(s.t)}${text(s.b)}`).join('')}</details>`;
export const related=(all,id)=>{const i=all.findIndex(x=>x.id===id),l=[1,2,3,4].map(k=>all[(i+k)%all.length]);return `<nav class="rel" aria-label="ほかの恐竜の話"><h2>ほかの恐竜の話</h2><ul>${l.map(x=>`<li><a href="/dinosaur/${x.id}/">${x.q}</a></li>`).join('')}<li><a href="/dinosaur/zukan/">恐竜図鑑で大きさと時代をくらべる</a></li></ul></nav>`};
