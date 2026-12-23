// 「共通テスト2022 対数を解くための知識」。1見開き＝図1枚＋短い文＋小さな問い。
// 問い Q(id, 問い, 答え, 検算) の検算は log2022.check.mjs がまとめて実行する。
import fs from 'node:fs';import path from 'node:path';
import {P,C,T,D,arc,fn,star,rings,whatHtml} from '../../tools/sheet/what.mjs';
const lg=(a,b)=>Math.log(b)/Math.log(a),eq=(x,y)=>Math.abs(x-y)<1e-9;
// 範囲の答えを、細かい点を全部入れて確かめる
const range=(cond,ans,from,to,skip=[])=>{for(let i=1;i<4000;i++){const x=from+(to-from)*i/4000+1e-7;if(skip.some(s=>Math.abs(x-s)<1e-4))continue;if(cond(x)!==ans(x))return false}return true};
export const QS=[];
const Q=(id,q,a,test)=>{QS.push({id,q,a,test});return `<div class="q" id="q-${id}"><button class="ck" type="button" role="checkbox" aria-checked="false" aria-label="この問いを解けた"></button><div><p>${q}</p><details><summary>答え</summary><div class="an">${a}</div></details></div></div>`};
const use=(...l)=>`<p class="use"><span>効くところ</span>${l.map(s=>`<b>${s}</b>`).join('')}<a href="#1">地図</a></p>`;
const kata=s=>`<p class="kata">${s}</p>`;
// 図の文字
const i=s=>`<tspan class="it">${s}</tspan>`,sub=s=>`<tspan class="sb" dy="5">${s}</tspan><tspan dy="-5">​</tspan>`,sup=s=>`<tspan class="sb" dy="-7">${s}</tspan><tspan dy="7">​</tspan>`;
const LG=(a,b)=>`log${sub(a)} ${b}`;
const Fr=(x,y,a,b,c='')=>{const w=Math.max(String(a).replace(/<[^>]*>/g,'').length,String(b).replace(/<[^>]*>/g,'').length)*4.6+4;return T(x,y-6,a,'n '+c)+P([[x-w,y],[x+w,y]],c.includes('au')?'h1':'')+T(x,y+18,b,'n '+c)};
const head=(x1,y1,x2,y2,c='h')=>{const a=Math.atan2(y2-y1,x2-x1),h=q=>[x2-10*Math.cos(a+q),y2-10*Math.sin(a+q)];return P([h(.45),[x2,y2],h(-.45)],c)};
const arrow=(x1,y1,x2,y2,c='h')=>P([[x1,y1],[x2,y2]],c)+head(x1,y1,x2,y2,c);
const S=[];
/* 1 地図 */
const K=['何乗かを答える数','負と分数の指数','入れ替えると逆数','数とその逆数の大小','負の数を掛けると逆向き','−1・0・1 も対数で書く','底で並ぶ向きが変わる','1 に近い分数の大小'];
const mapFig=(()=>{const ky=k=>44+k*50,by=[72,150,262,384],link=[[0,0],[1,0],[0,1],[2,1],[3,2],[4,2],[5,2],[6,2],[7,3]];
 let o=rings(400,226);link.forEach(([k,b])=>{o+=P([[252,ky(k)],[398,by[b]]],'d')});
 K.forEach((s,k)=>{o+=star(42,ky(k),.5)+T(62,ky(k)+6,`<tspan class="nn">${k+1}</tspan>　${s}`,'st')});
 o+=arrow(424,by[2]+27,424,by[3]-29);by.forEach((y,b)=>{o+=C(424,y,24,'fb')+T(424,y+6,`(${b+1})`,'n')});return o})();
S.push({h:'2022年の|対数の問題を、|8つの知識で解く',fig:mapFig,b:`<p>2022年1月の共通テスト（本試験）数学II・B、第1問〔2〕。問われるのは一つだけで、$\\log_ab$ と、底と真数を入れ替えた $\\log_ba$ の、どちらが大きいか。</p>
<ol class="flow4"><li><b>(1)</b><span>数を入れて、大小が両方ありうることを見る</span></li><li><b>(2)</b><span>$\\log_ab=t$ とおくと、もう一方は $\\dfrac1t$ だと確かめる</span></li><li><b>(3)</b><span>$t>\\dfrac1t$ を解き、その答えを $b$ の範囲に書きかえる</span></li><li><b>(4)</b><span>1 に近い分数で、その範囲に入るかを調べる</span></li></ol>
<nav class="steps" aria-label="知識の目次">${K.map((s,k)=>`<a href="#${k+2}" data-step="${k+2}"><i>${k+1}</i>${s}</a>`).join('')}<a href="#10" data-step="10"><i>＋</i>8つをつなげる</a><a href="#11" data-step="11"><i>→</i>元の問題へ</a></nav>
<p class="src">問題文は載せていない。大学入試センターの<a href="https://www.dnc.ac.jp/kyotsu/kakomondai/">公式ページ</a>にあるのは直近3年分で、2022年のものは無い（2026年12月に確認）。<a href="https://www.toshin.com/kyotsutest/2022/suugaku2b_question_1.html">東進の過去問ページ</a>で見られる。後ろのほうにある〔2〕が、この問題。</p>`});
/* 2 定義 */
const ruler=(y,xs,top,bot,hl=[])=>P([[30,y],[452,y]],'')+head(30,y,456,y,'')+xs.map((x,k)=>P([[x,y-7],[x,y+7]],hl.includes(k)?'h':'')+(typeof top[k]==='string'?T(x,y-18,top[k],'n'+(hl.includes(k)?' au':'')):Fr(x,y-34,...top[k],hl.includes(k)?'au':''))+(typeof bot[k]==='string'?T(x,y+30,bot[k],'n'+(hl.includes(k)?' au':'')):Fr(x,y+30,...bot[k],hl.includes(k)?'au':''))).join('');
S.push({h:'対数は、|「何乗か」を|答える数',fig:rings()+(()=>{const xs=[60,150,240,330,420],y=190;let o=ruler(y,xs,['0','1','2','3','4'],['1','2','4','8','16'],[3]);
 for(let k=0;k<4;k++){const x=xs[k];o+=D(`M${x+6} ${y-46}Q${x+45} ${y-84} ${x+84} ${y-46}`,k<3?'h':'t')+head(x+66,y-60,x+84,y-46,k<3?'h':'t')+T(x+45,y-76,'×2','n'+(k<3?' au':' dim'))}
 return o+T(240,78,'上の段は、2 を何回掛けたか','')+T(240,254,'下の段は、掛けてできた数','')+T(240,326,`2${sup('3')} ＝ 8`,'b')+T(240,356,'⇕','n')+T(240,392,`${LG('2','8')} ＝ 3`,'b au')})(),
 b:`${use('(1) ス','(2) ソ')}<p>$\\log_28$ は「2 を何乗すると 8 になるか」の答えで、3。log という記号が見えたら、まず累乗の式に戻す。</p>
${kata('$\\log_ab=t\\iff a^t=b$')}
<p>$a$ を底（てい）、$b$ を真数という。底 $a$ は、掛ける前も後も底のまま。左下の小さい字が、そのまま累乗の土台になる。</p><p>底は「正で、1 でない数」、真数は「正の数」に限る。1 は何乗しても 1 のままなので、底には使えない。</p>
${Q('def1','$\\log_232$ の値は。','2 を何乗すると 32 か。$2^5=32$ なので $5$。',()=>eq(lg(2,32),5))}
${Q('def2','$\\log_xy=k$ を、累乗の式に直すと。','底は $x$ なので $x^k=y$。土台と答えを取り違えて $y^k=x$ としないこと。',()=>eq(1.7**lg(1.7,5),5))}`});
/* 3 負と分数の指数 */
S.push({h:'答えが負の|分数でも、|「何乗か」は同じ',fig:rings()+(()=>{const xs=[56,130,204,278,352,426];let o=T(240,42,'上の段は、1/9 の何乗か','')+ruler(136,xs,['1',['1','2'],'0',['−1','2'],'−1',['−3','2']],[['1','9'],['1','3'],'1','3','9','27'],[5]);
 [[`マイナス`,`ひっくり返す`,`9${sup('3/2')}`],['分母の 2','平方根をとる','√9 ＝ 3'],['分子の 3','3乗する',`3${sup('3')} ＝ 27`]].forEach(([a,b,c],k)=>{const x=90+k*150;o+=`<rect class="fb" x="${x-62}" y="262" width="124" height="116" rx="3"/>`+T(x,290,a,'au')+T(x,316,b,'')+T(x,354,c,'n');if(k<2)o+=arrow(x+66,320,x+84,320)});return o+T(240,232,`(1/9)${sup('−3/2')} を、3回に分ける`,'')})(),
 b:`${use('(1) セ')}<p>指数がマイナスなら逆数、分数なら分母が「何乗根」、分子が「何乗」。一度に計算せず、この順に分ける。</p>
${kata('$a^{-n}=\\dfrac1{a^n}\\qquad a^{\\tfrac mn}=\\left(\\sqrt[n]a\\right)^m$')}
<p>$\\log_{\\tfrac19}x=-\\dfrac32$ の $x$ を知りたいときも、累乗に戻せば $x=\\left(\\dfrac19\\right)^{-\\tfrac32}=27$ と出る。</p>
<p>図の目盛りを見ると、底が 1 より小さいときは、右へ行くほど何乗かの数が減っている。これは知識7で使う。</p>
${Q('frac1','$\\left(\\dfrac18\\right)^{-\\tfrac23}$ の値は。','ひっくり返して $8^{\\tfrac23}$。3乗根をとって $2$、2乗して $4$。',()=>eq((1/8)**(-2/3),4))}
${Q('frac2','$\\log_{\\tfrac1{25}}x=-\\dfrac32$ となる $x$ は。','$x=\\left(\\dfrac1{25}\\right)^{-\\tfrac32}=25^{\\tfrac32}=5^3=125$。',()=>eq(lg(1/25,125),-1.5))}`});
/* 4 逆数 */
S.push({h:'底と真数を|入れ替えると、|逆数になる',fig:rings()+(()=>{const a=[120,176],b=[360,176];return D('M146 146Q240 74 334 146','h')+head(316,130,334,146)+D('M334 206Q240 278 146 206','h')+head(164,222,146,206)+C(...a,34,'fb')+C(...b,34,'fb')+T(120,184,i('a'),'b')+T(360,184,i('b'),'b')+T(240,96,`${i('t')} 乗`,'b au')+T(240,272,`1/${i('t')} 乗`,'b au')+T(240,181,'行って、戻る','')
 +P([[70,322],[410,322]],'t')+T(150,358,`2${sup('3')} ＝ 8`,'n')+T(330,358,`8${sup('1/3')} ＝ 2`,'n')+T(150,392,`${LG('2','8')} ＝ 3`,'n au')+T(330,392,`${LG('8','2')} ＝ 1/3`,'n au')})(),
 b:`${use('(2) ソ・タ','(3) の出発点')}<p>$a$ を $t$ 乗すると $b$ になる。それなら、$b$ から $a$ に戻るには $\\dfrac1t$ 乗すればよい。</p>
<div class="chain">$$\\log_ab=t$$<span>累乗に戻す</span>$$a^t=b$$<span>両辺を $\\frac1t$ 乗する</span>$$a=b^{\\tfrac1t}$$<span>底を $b$ と見て対数に戻す</span>$$\\log_ba=\\dfrac1t$$</div>
<p>$b\\neq1$ なので $t$ は 0 にならず、$\\dfrac1t$ はいつも計算できる。底の変換公式で $\\log_ba=\\dfrac{\\log_aa}{\\log_ab}=\\dfrac1{\\log_ab}$ としても同じになる。</p>
${Q('inv1','$\\log_ab=\\dfrac52$ のとき、$\\log_ba$ は。','逆数なので $\\dfrac25$。',()=>{const a=3,b=a**2.5;return eq(lg(b,a),2/5)})}
${Q('inv2','$x^{-3}=y$ を、「$x=$」の形に直すと。','両辺を $-\\dfrac13$ 乗して $x=y^{-\\tfrac13}$。対数で書けば $\\log_xy=-3$、$\\log_yx=-\\dfrac13$。',()=>{const x=1.7,y=x**-3;return eq(y**(-1/3),x)&&eq(lg(x,y),-3)&&eq(lg(y,x),-1/3)})}`});
/* 5 t と 1/t */
const gm=(t,y)=>[240+t*62,206-y*62];
const recip=(k,hl)=>{const f=t=>k/t,m=(a,b,g)=>fn(t=>t,a,b,48).map(([t])=>gm(t,g(t))),z=Math.sqrt(k);let o=arrow(28,206,456,206,'t')+arrow(240,410,240,14,'t')+T(452,228,i('t'),'n')+m.length*0;
 o+=P(m(-3.05,-k/2.95,f),'')+P(m(k/2.95,3.05,f),'');o+=P(m(-3,3,t=>t),'');
 if(hl)o+=P(m(-z,0,t=>t),'h3')+P(m(z,3,t=>t),'h3')+P([[gm(-z,0)[0],206],[240,206]],'h3')+P([[gm(z,0)[0],206],[440,206]],'h3');
 return o};
S.push({h:'ある数と、|その逆数は|どちらが|大きいか',fig:rings()+recip(1,1)+[1,-1].map(s=>P([gm(s,0),gm(s,s)],'d')+C(...gm(s,s),5,'fw')).join('')+T(...gm(1.14,-.3),'1','n')+T(...gm(-1,.18),'−1','n')+T(...gm(2.25,2.75),`${i('y')} ＝ ${i('t')}`,'n au')+T(...gm(2.6,.68),`${i('y')} ＝ 1/${i('t')}`,'n')+T(356,306,'金色のところでは','au')+T(356,330,`${i('t')} のほうが大きい`,'au'),
 b:`${use('(3) t と 1/t')}<p>$\\log_ab=t$ とおけば、もう一方は $\\dfrac1t$。だから、2つの対数の比べ合いは、数 $t$ とその逆数の比べ合いに変わる。4つの数で試す。</p>
<table class="cmp"><thead><tr><th>$t$</th><th>$\\dfrac1t$</th><th>大きいほう</th></tr></thead><tbody><tr class="g"><td>$2$</td><td>$\\frac12$</td><td>$t$</td></tr><tr><td>$\\frac12$</td><td>$2$</td><td>$\\frac1t$</td></tr><tr class="g"><td>$-\\frac12$</td><td>$-2$</td><td>$t$</td></tr><tr><td>$-2$</td><td>$-\\frac12$</td><td>$\\frac1t$</td></tr></tbody></table>
<p>入れ替わる場所は $-1$、$0$、$1$ の3か所。$1$ と $-1$ では、逆数が自分と同じになる。$t$ のほうが大きいのは、$-1<t<0$ と $1<t$ のとき。</p>
${Q('rec1','$t=-\\dfrac23$ のとき、$t$ と $\\dfrac1t$ はどちらが大きいか。','$\\dfrac1t=-\\dfrac32$。負の数は 0 に近いほうが大きいので、$t$ のほうが大きい。',()=>-2/3>-3/2)}
${Q('rec2','$t<\\dfrac1t$ となる $t$ の範囲は。','図の金色でないところ。$t<-1$、$0<t<1$。',()=>range(t=>t<1/t,t=>t<-1||(t>0&&t<1),-5,5,[-1,0,1]))}`});
/* 6 符号で分ける */
S.push({h:'負の数を|掛けると、|不等号の|向きが変わる',fig:rings()+(()=>{const X=v=>240+v*62;const line=(y,l)=>P([[36,y],[444,y]],'')+[-3,-2,-1,0,1,2,3].map(v=>P([[X(v),y-5],[X(v),y+5]],'t')).join('')+l;
 return line(126,T(X(-1),102,'−1','n')+T(X(2),102,'2','n'))+line(296,T(X(1),334,'1','n')+T(X(-2),334,'−2','n'))+P([[X(0),126],[X(0),296]],'d')+T(X(0),102,'0','n dim')+T(X(0),334,'0','n dim')+arrow(X(-1),134,X(1)-2,286)+arrow(X(2),134,X(-2)+3,287,'')+C(X(-1),126,6,'f')+C(X(1),296,6,'f')+C(X(2),126,6,'fw')+C(X(-2),296,6,'fw')
 +T(408,218,'×(−1)','n')+T(240,56,'−1 ＜ 2','b')+T(240,390,'1 ＞ −2','b au')})(),
 b:`${use('(3) t の範囲')}<p>両辺に負の数を掛けると、0 をはさんで左右がひっくり返り、大小も逆になる。文字を掛けるときは、その文字の符号を先に分ける。$t>\\dfrac1t$ なら、次のようになる。</p>
<div class="two"><div><h3>$t>0$ のとき</h3><p>向きはそのまま</p>$$t^2>1$$<p>$t>0$ と合わせて</p>$$1<t$$</div><div><h3>$t<0$ のとき</h3><p>向きが逆になる</p>$$t^2<1$$<p>$t<0$ と合わせて</p>$$-1<t<0$$</div></div>
<p>符号を分けずに $t^2>1$ とだけ書くと、$-1<t<0$ が消え、代わりに $t<-1$ が混ざる。</p>
${Q('sgn1','$t<0$ のとき、$t<\\dfrac1t$ の両辺に $t$ を掛けると。','向きが逆になり $t^2>1$。$t<0$ と合わせて $t<-1$。',()=>range(t=>t<1/t,t=>t<-1,-5,0,[-1,0]))}
${Q('sgn2','$t>\\dfrac9t$ を解け。','$t>0$ なら $t^2>9$ で $3<t$。$t<0$ なら $t^2<9$ で $-3<t<0$。',()=>range(t=>t>9/t,t=>(t>-3&&t<0)||t>3,-9,9,[-3,0,3]))}`});
/* 7 -1,0,1 */
S.push({h:'ただの数も、|対数で書ける',fig:rings()+(()=>{const xs=[62,133,204,275,346,417];let o=T(240,60,`上の段は ${i('t')}、下の段は ${i('b')} ＝ 2${sup(i('t'))}`,'')+ruler(170,xs,['−2','−1','0','1','2','3'],[['1','4'],['1','2'],'1','2','4','8'],[1,2,3]);
 [[133,'1/'+i('a'),'−1'],[204,'1','0'],[275,i('a'),'1']].forEach(([x,b,t],k)=>{o+=P([[x,k===0?232:212],[90+k*150,292]],'d');o+=`<rect class="fb" x="${28+k*150}" y="292" width="124" height="62" rx="3"/>`+T(90+k*150,330,`${t} ＝ ${LG(i('a'),b)}`,'n au')});return o+T(240,396,'底が何でも、この3つは同じ形','')})(),
 b:`${use('(3) チ・ツ')}<p>$1<\\log_ab$ のままでは、左が数、右が対数で、真数どうしを比べられない。そこで左も $\\log_a$ の形にする。「$a$ を何乗したか」を思い出せばすぐ書ける。</p>
${kata('$-1=\\log_a\\dfrac1a\\qquad 0=\\log_a1\\qquad 1=\\log_aa$')}
<p>これで、$-1<\\log_ab<0$ は $\\log_a\\dfrac1a<\\log_ab<\\log_a1$ に、$1<\\log_ab$ は $\\log_aa<\\log_ab$ に変わる。</p><p>$t$ の境目 $-1,\\ 0,\\ 1$ が、$b$ の境目 $\\dfrac1a,\\ 1,\\ a$ に対応する。</p>
${Q('num1','$-1$ を、底が 5 の対数で書くと。','$5^{-1}=\\dfrac15$ なので $\\log_5\\dfrac15$。',()=>eq(lg(5,1/5),-1))}
${Q('num2','$2$ を、底が $a$ の対数で書くと。','$a$ の2乗が真数になるので $\\log_aa^2$。',()=>eq(lg(1.7,1.7**2),2))}`});
/* 8 底の向き */
S.push({h:'底が 1 より|小さいと、|向きが変わる',fig:rings()+(()=>{let o='';[[34,2,1],[262,.5,-1]].forEach(([x0,a,s],k)=>{const u=36,ox=x0+18,oy=210,m=(x,y)=>[ox+x*u,oy-y*u];o+=arrow(x0-6,oy,x0+194,oy,'t')+arrow(ox,346,ox,72,'t')+P(fn(t=>t,Math.log(.09),Math.log(4.6),50).map(([l])=>m(Math.exp(l),l/Math.log(a))),'h');
  [[2,1],[4,2]].forEach(([x,y])=>{o+=P([m(x,0),m(x,y*s)],'d')+P([m(0,y*s),m(x,y*s)],'d')+C(...m(x,y*s),4.5,'fw')});o+=C(...m(1,0),4,'f')+T(...m(1.0,s*-.55-(s<0?0:.12)),'1','n')+T(x0+188,oy+(s>0?22:-10),i('b'),'n')
  +T(x0+94,44,k?`底が 1/2`:'底が 2','b')+T(x0+94,382,`${i('b')} が増えると`,'')+T(x0+94,406,k?'何乗かは減る':'何乗かは増える','au')});return o+P([[241,30],[241,410]],'t')})(),
 b:`${use('(3) チ・ツ','(4)')}<p>2 は掛けるほど大きくなり、$\\dfrac12$ は掛けるほど小さくなる。だから log を外すとき、底が 1 より大きければ向きはそのまま、1 より小さければ逆になる。</p>
${kata('$\\log_aM<\\log_aN\\iff\\begin{cases}M<N&(a>1)\\\\M>N&(0<a<1)\\end{cases}$')}
<p>真数は必ず正。$b<\\dfrac12$ という答えが出たら、$0<b<\\dfrac12$ と書く。</p>
${Q('dir1','$\\log_3b>1$ を満たす $b$ は。','$\\log_3b>\\log_33$。底は 1 より大きいので向きはそのまま、$b>3$。',()=>range(b=>lg(3,b)>1,b=>b>3,0,9,[3]))}
${Q('dir2','$\\log_{\\tfrac13}b>1$ を満たす $b$ は。','$\\log_{\\tfrac13}b>\\log_{\\tfrac13}\\dfrac13$。底が 1 より小さいので向きが逆になり、$b<\\dfrac13$。真数は正だから $0<b<\\dfrac13$。',()=>range(b=>lg(1/3,b)>1,b=>b<1/3,0,9,[1/3]))}`});
/* 9 分数 */
S.push({h:'1 に近い分数は、|1 からの|はみ出しで|比べる',fig:rings()+(()=>{const X=v=>70+v*1750;let o=P([[70,70],[70,352]],'')+T(70,54,'1','n')+T(270,54,'1 からのはみ出し','');[[8,7],[7,6],[6,5]].forEach(([a,b],k)=>{const y=112+k*88;o+=`<rect class="fg" x="70" y="${y-18}" width="${(1750/b).toFixed(1)}" height="36"/>`+Fr(38,y-4,a,b)+Fr(X(1/b)+26,y-4,1,b,'au')});return o+T(240,400,'分母が大きいほど、はみ出しは小さい','')})(),
 b:`${use('(4)')}<p>$\\dfrac87$ と $\\dfrac76$ を見比べても、どちらが大きいかは分かりにくい。1 を引くと、分子が 1 にそろう。</p>
<div class="chain c2">$$\\dfrac87=1+\\dfrac17$$$$\\dfrac76=1+\\dfrac16$$$$\\dfrac65=1+\\dfrac15$$</div>
<p>同じケーキを多くの人で分けるほど、1人分は小さい。$\\dfrac17<\\dfrac16<\\dfrac15$ だから、$\\dfrac87<\\dfrac76<\\dfrac65$。</p><p>逆数にするときは、分子と分母を入れ替える。1 より小さい $\\dfrac67$ の逆数は、1 より大きい $\\dfrac76$。</p>
${Q('fr1','$\\dfrac{21}{20}$ と $\\dfrac{20}{19}$ は、どちらが大きいか。','$1+\\dfrac1{20}$ と $1+\\dfrac1{19}$。はみ出しが大きいのは $\\dfrac{20}{19}$。',()=>20/19>21/20)}
${Q('fr2','$a=\\dfrac9{10}$ のとき、$\\dfrac{11}{10}$ は $\\dfrac1a$ より大きいか小さいか。','$\\dfrac1a=\\dfrac{10}9=1+\\dfrac19$、$\\dfrac{11}{10}=1+\\dfrac1{10}$。$\\dfrac{11}{10}$ のほうが小さい。',()=>11/10<10/9)}`});
/* 10 つなげる */
const LINE=v=>44+v*78;
S.push({h:'つなげる：|t の範囲を、|b の範囲に|書きかえる',fig:rings()+`<g id="lab" data-a="2" data-b="4"></g>`,b:`${use('(3) チ・ツ')}<p>知りたいのは $\\log_ab>\\log_ba$ となる $b$ の範囲。$\\log_ab=t$ とおくと $t>\\dfrac1t$、つまり $-1<t<0$ または $1<t$ だった。$a=2$ なら、次のように訳せる。</p>
<table class="cmp tr"><thead><tr><th>$t$ の範囲</th><th>対数にそろえる</th><th>$b$ の範囲</th></tr></thead><tbody><tr><td>$-1<t<0$</td><td>$\\log_2\\frac12<\\log_2b<\\log_21$</td><td>$\\frac12<b<1$</td></tr><tr><td>$1<t$</td><td>$\\log_22<\\log_2b$</td><td>$2<b$</td></tr></tbody></table>
<div class="lab"><p>底 $a$ を選び、$b$ を動かして確かめる。</p><div class="pick" role="group" aria-label="底 a を選ぶ"><button type="button" data-a="3">3</button><button type="button" data-a="2">2</button><button type="button" data-a="0.5">1/2</button><button type="button" data-a="0.3333333333333333">1/3</button></div><label>$b$<input type="range" min="0.05" max="5" step="0.05" value="4" aria-label="b の値"></label><p class="say" aria-live="polite"></p></div>
${Q('join1','$a$ が 1 より大きいとき、$\\log_ab>\\log_ba$ となる $b$ の範囲を $a$ で表すと。','向きはそのまま。$\\dfrac1a<b<1$、$a<b$。',()=>[1.3,2,5].every(a=>range(b=>lg(a,b)>lg(b,a),b=>(b>1/a&&b<1)||b>a,0,12,[1/a,1,a])))}
${Q('join2','$0<a<1$ のときは。','向きが逆になる。$-1<t<0$ は $1<b<\\dfrac1a$、$1<t$ は $0<b<a$（真数は正）。',()=>[.2,.5,.8].every(a=>range(b=>lg(a,b)>lg(b,a),b=>(b>1&&b<1/a)||b<a,0,12,[1/a,1,a])))}`});
/* 11 元の問題 */
S.push({h:'元の問題へ戻る',fig:rings()+(()=>{const L=[['(1)','数で試す','どちらが大きいかは、決まっていない'],['(2)','文字でおく','入れ替えると、逆数になる'],['(3)','t を解く','t の符号で分け、向きに気をつける'],['','b に訳す','底と 1 の大小で、向きを決める'],['(4)','数を当てる','1/p と、はみ出しを比べる']];let o='';L.forEach(([n,a,b],k)=>{const y=54+k*83;if(k<4)o+=arrow(74,y+24,74,y+57);o+=(n?C(74,y,23,'fb')+T(74,y+6,n,'n'):C(74,y,6,'f'))+T(116,y-3,a.replace(/^([tb])/,(m)=>i(m)),'st lab')+T(116,y+21,b.replace(/^t /,i('t')+' ').replace('1/p',`1/${i('p')}`),'st s')});return o})(),
 b:`<p>手元に<a href="https://www.toshin.com/kyotsutest/2022/suugaku2b_question_1.html">問題</a>を開いて、上から解く。止まったら、書いてある知識へ戻る。</p>
<div class="org">${[
 ['o1','(1) ス・セ','累乗の式に戻す。セは、負と分数の指数を3回に分ける。',[2,3],'スは $2$（$3^2=9$）。セは $8$（$\\left(\\frac14\\right)^{-\\tfrac32}=4^{\\tfrac32}=2^3$）。',()=>eq(lg(3,9),2)&&eq(lg(1/4,8),-1.5)&&eq(lg(8,1/4),-2/3)],
 ['o2','(2) ソ・タ','$\\log_ab=t$ を累乗に戻し、$a=$ の形に直す。',[4],'ソは $a^t=b$、タは $a=b^{\\tfrac1t}$。解答群の番号は、どちらも①。',()=>{const a=1.7,t=2.3,b=a**t;return eq(b**(1/t),a)}],
 ['o3','(3) チ・ツ','$t$ の境目を $\\frac1a,\\ 1,\\ a$ に直し、底と 1 の大小で向きを決める。',[7,8,10],'チは $\\frac1a<b<1,\\ a<b$（③）。ツは $0<b<a,\\ 1<b<\\frac1a$（⓪）。',()=>range(b=>lg(2,b)>lg(b,2),b=>(b>.5&&b<1)||b>2,0,9,[.5,1,2])&&range(b=>lg(.5,b)>lg(b,.5),b=>b<.5||(b>1&&b<2),0,9,[.5,1,2])],
 ['o4','(4) テ','$p$ は 1 より小さいので、ツの範囲を使う。$q$ と $r$ は 1 より大きいから、$\\frac1p$ と比べるだけ。',[9,10],'$\\frac1p=1+\\frac1{12}$。$q=1+\\frac1{11}$ は範囲の外、$r=1+\\frac1{13}$ は範囲の中。よって $\\log_pq<\\log_qp$、$\\log_pr>\\log_rp$ で、②。',()=>{const p=12/13,q=12/11,r=14/13;return lg(p,q)<lg(q,p)&&lg(p,r)>lg(r,p)&&eq(1/p,1+1/12)&&eq(q,1+1/11)&&eq(r,1+1/13)}]
 ].map(([id,h,one,ks,a,t])=>Q(id,`<b>${h}</b>${one}<span class="bk">${ks.map(k=>`<a href="#${k}">${k===10?'つなげる':'知識'+(k-1)}</a>`).join('')}</span>`,a,t)).join('')}</div>`});
/* 12 類題1 */
S.push({h:'類題1　|数を変えて、|通して解く',fig:rings()+(()=>{const ln=(y,ms,t)=>T(240,y-62,t,'')+arrow(40,y,448,y,'')+C(66,y,4,'fw')+T(66,y+30,'0','n')+ms.map(([x,l])=>P([[x,y-9],[x,y+9]],'')+(l==='f'?Fr(x,y+34,'1',i('a')):T(x,y+30,l,'n'))).join('');return ln(130,[[128,'f'],[212,'1'],[340,i('a')]],`${i('a')} ＞ 1 のとき`)+ln(306,[[128,i('a')],[212,'1'],[340,'f']],`0 ＜ ${i('a')} ＜ 1 のとき`)+T(240,412,'紙に写して、範囲を塗りながら解く','au')})(),
 b:`<p>今度は、不等号が逆の $\\log_ab<\\log_ba$ を考える。$a,b$ は 1 でない正の数。</p>
${Q('a1','<b>(1)</b> $\\log_216$ と $\\log_{16}2$ の値は。また、$\\log_{\\tfrac18}x=-\\dfrac43$ となる $x$ は。','$4$ と $\\dfrac14$。$x=8^{\\tfrac43}=2^4=16$。このとき $\\log_{16}\\dfrac18=-\\dfrac34$ で、$-\\dfrac43<-\\dfrac34$。',()=>eq(lg(2,16),4)&&eq(lg(16,2),1/4)&&eq(lg(1/8,16),-4/3)&&eq(lg(16,1/8),-3/4))}
${Q('a2','<b>(2)</b> $\\log_ab=t$ とおき、$t<\\dfrac1t$ を解け。','$t>0$ なら $t^2<1$ で $0<t<1$。$t<0$ なら $t^2>1$ で $t<-1$。',()=>range(t=>t<1/t,t=>t<-1||(t>0&&t<1),-5,5,[-1,0,1]))}
${Q('a3','<b>(3)</b> $a=5$ のときと $a=\\dfrac15$ のときの、$b$ の範囲は。','$a=5$ なら $0<b<\\dfrac15,\\ 1<b<5$。$a=\\dfrac15$ なら $\\dfrac15<b<1,\\ 5<b$。',()=>range(b=>lg(5,b)<lg(b,5),b=>b<.2||(b>1&&b<5),0,20,[.2,1,5])&&range(b=>lg(.2,b)<lg(b,.2),b=>(b>.2&&b<1)||b>5,0,20,[.2,1,5]))}
${Q('a4','<b>(4)</b> $p=\\dfrac78,\\ q=\\dfrac76,\\ r=\\dfrac98$ のとき、$\\log_pq$ と $\\log_qp$、$\\log_pr$ と $\\log_rp$ の大小は。','$\\dfrac1p=\\dfrac87=1+\\dfrac17$。$q=1+\\dfrac16$ は $\\dfrac1p$ より大きいので $\\log_pq<\\log_qp$。$r=1+\\dfrac18$ は 1 と $\\dfrac1p$ の間なので $\\log_pr>\\log_rp$。',()=>{const p=7/8,q=7/6,r=9/8;return lg(p,q)<lg(q,p)&&lg(p,r)>lg(r,p)&&q>1/p&&r<1/p&&r>1})}`});
/* 13 類題2 */
S.push({h:'類題2　|比べる相手を、|4倍にする',fig:rings()+recip(4,0)+T(...gm(1.18,2.85),`${i('y')} ＝ 4/${i('t')}`,'n en')+T(...gm(2.72,2.2),`${i('y')} ＝ ${i('t')}`,'n')+T(240,436,'2つの線が交わる場所から考える','au'),
 b:`<p>$\\log_ab$ と $4\\log_ba$ の大小を調べる。$a,b$ は 1 でない正の数。境目が動くだけで、進め方は変わらない。</p>
${Q('b1','<b>(1)</b> $\\log_ab=t$ とおく。$4\\log_ba$ を $t$ で表すと。','$\\log_ba=\\dfrac1t$ なので $\\dfrac4t$。',()=>{const a=1.7,b=4;return eq(4*lg(b,a),4/lg(a,b))})}
${Q('b2','<b>(2)</b> $t>\\dfrac4t$ を解け。','$t>0$ なら $t^2>4$ で $2<t$。$t<0$ なら $t^2<4$ で $-2<t<0$。',()=>range(t=>t>4/t,t=>(t>-2&&t<0)||t>2,-7,7,[-2,0,2]))}
${Q('b3','<b>(3)</b> $\\log_ab>4\\log_ba$ となる $b$ の範囲を、$a>1$ と $0<a<1$ に分けて表すと。','$-2=\\log_a\\dfrac1{a^2}$、$2=\\log_aa^2$ と書く。$a>1$ なら $\\dfrac1{a^2}<b<1,\\ a^2<b$。$0<a<1$ なら $0<b<a^2,\\ 1<b<\\dfrac1{a^2}$。',()=>[1.4,2].every(a=>range(b=>lg(a,b)>4*lg(b,a),b=>(b>a**-2&&b<1)||b>a*a,0,9,[a**-2,1,a*a]))&&[.5,.9].every(a=>range(b=>lg(a,b)>4*lg(b,a),b=>b<a*a||(b>1&&b<a**-2),0,9,[a**-2,1,a*a])))}
${Q('b4','<b>(4)</b> $p=\\dfrac9{10},\\ q=\\dfrac54,\\ r=\\dfrac65$ のとき、$\\log_pq$ と $4\\log_qp$、$\\log_pr$ と $4\\log_rp$ の大小は。','$\\dfrac1{p^2}=\\dfrac{100}{81}=1.234\\cdots$。$q=1.25$ は範囲の外なので $\\log_pq<4\\log_qp$。$r=1.2$ は範囲の中なので $\\log_pr>4\\log_rp$。',()=>{const p=.9,q=1.25,r=1.2;return lg(p,q)<4*lg(q,p)&&lg(p,r)>4*lg(r,p)&&(100/81).toFixed(5).startsWith('1.234')})}`});
/* 14 まとめ */
S.push({h:'覚えて|おくのは、|この3つ',fig:rings()+(()=>{let o='';const y=[84,220,356];
 o+=C(110,y[0],26,'fb')+C(226,y[0],26,'fb')+T(110,y[0]+7,i('a'),'b')+T(226,y[0]+7,i('b'),'b')+D(`M130 ${y[0]-24}Q168 ${y[0]-48} 206 ${y[0]-24}`,'h')+head(190,y[0]-34,206,y[0]-24)+D(`M206 ${y[0]+24}Q168 ${y[0]+48} 130 ${y[0]+24}`,'h')+head(146,y[0]+34,130,y[0]+24)+T(286,y[0]-4,'入れ替えたら','st lab')+T(286,y[0]+22,'逆数','st lab au');
 o+=P([[90,y[1]-30],[246,y[1]-30]],'')+P([[90,y[1]+30],[246,y[1]+30]],'')+arrow(124,y[1]-26,212,y[1]+26)+arrow(212,y[1]-26,124,y[1]+26)+T(286,y[1]-4,'負の数を掛けたら','st lab')+T(286,y[1]+22,'不等号が逆','st lab au');
 o+=arrow(92,y[2],250,y[2],'t')+arrow(100,y[2]+48,100,y[2]-44,'t')+P(fn(x=>y[2]-62+21*Math.log((x-100)/1.5),104,244,80),'h')+T(286,y[2]-4,'底が 1 より小さければ','st lab')+T(286,y[2]+22,'log を外すと逆','st lab au');return o})(),
 b:`<p>逆になる場面は2つあって、別々に起きる。$t$ の不等式を解くときと、log を外すときである。答えが合わないときは、どちらかを忘れていることが多い。</p>
<ol class="flow4"><li><b>1</b><span>底と真数が入れ替わった対数を見たら、片方を $t$、もう片方を $\\dfrac1t$ とおく</span></li><li><b>2</b><span>$t$ の符号で分けて、不等式を解く</span></li><li><b>3</b><span>境目の数を $\\log_a$ の形に直す</span></li><li><b>4</b><span>底と 1 の大小で向きを決め、真数は正と書き添える</span></li></ol>
<p>確かめるときは、範囲の中の簡単な数を1つ入れる。$a=2$ なら $b=4$ を入れて、$2>\\dfrac12$ で合っている。</p>
<p><b>次に解くなら</b>　<a href="https://www.dnc.ac.jp/kyotsu/kakomondai/r6/r6_honshiken_mondai.html">2024年 本試験</a>の数学II・B 第1問〔1〕(2)。底も文字の不等式を領域にする問題で、知識6と7がそのまま効く。</p>
<p class="src">2022年の追試験の対数は、数学II の第3問にある。そちらは、ここに無い「対数の性質」「$t$ とおいて二次関数にする」「グラフの対称」も要る。</p>
<nav class="go"><a href="../formulas/#explog">公式一覧　指数・対数</a><a href="/works/math-patterns/explog.html">パターン図鑑　指数・対数</a></nav>`});
export default function({out,tex,COUNT}){
 const dir=path.join(out,'kyotsu-2022-log');fs.mkdirSync(dir,{recursive:true});
 const math=s=>s.replace(/\$\$([^$]+)\$\$/g,(_,m)=>`<div class="fm">${tex(m)}</div>`).replace(/([（「]*)\$([^$]+)\$([、。」）]*)/g,(_,y,m,z)=>y||z?`<span class="nw">${y}${tex(m,false)}${z}</span>`:tex(m,false));
 for(const s of S)s.b=math(s.b);
 // 見出しの | は、折り返してよい場所
 const html=whatHtml({title:'共通テスト2022 対数の問題を解くための知識',desc:'2022年の共通テスト 数学II・B 第1問〔2〕（log_a b と log_b a の大小）を解くための知識を、対数の定義から順に、図と小さな問いの見開きで。',canonical:'https://kaitoinoue0921.github.io/math/kyotsu-2022-log/',assets:'../assets/',home:'../',homeName:'星図へ',spreads:S,
  head:'<link rel="stylesheet" href="../assets/log2022.css">',foot:`<script src="../assets/record.js"></script><script src="../assets/log2022.js"></script>${COUNT}`}).replace(/<h2>([^<]+)<\/h2>/g,(_,h)=>`<h2>${h.split('|').map(t=>`<span>${t}</span>`).join('')}</h2>`).replace(/aria-label="[^"]+"/g,t=>t.replace(/\|/g,''));
 fs.writeFileSync(path.join(dir,'index.html'),html);console.log(`2022対数 ${S.length}見開き 問い${QS.length} ${(html.length/1024).toFixed(0)}KB`)}
