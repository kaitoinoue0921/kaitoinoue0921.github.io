import fs from 'node:fs';import path from 'node:path';
import {P,C,T,D,arc,fn,star,rings,src,years,views,truth,truthFig,cup,whatHtml} from '../../tools/sheet/what.mjs';
const MT='https://mathshistory.st-andrews.ac.uk/',SEP='https://plato.stanford.edu/entries/',OU='https://www.open.edu/openlearn/science-maths-technology/the-restless-universe/content-section-4';
const {sin,cos,PI,sqrt,abs}=Math;const S=[];
const arr=(x1,y1,x2,y2,c='h')=>{const a=Math.atan2(y2-y1,x2-x1),h=q=>[x2-10*cos(a+q),y2-10*sin(a+q)];return P([[x1,y1],[x2,y2]],c)+P([h(.42),[x2,y2],h(-.42)],c)};
// 1 彗星：離心率 .84 の楕円（本物は .967 で細長すぎるので、図では太らせる）
S.push({h:'起きる前に、なぜ言えるのか',fig:rings(118,220)+(()=>{const a=186,e=.84,b=a*sqrt(1-e*e),sx=118,cx=sx+a*e,pt=t=>[cx-a*cos(t),220-b*sin(t)];let o=P(Array.from({length:91},(_,i)=>pt(i*2*PI/90)),'d')+C(sx,220,13,'f');for(let i=0;i<16;i++){const q=i*PI/8;o+=P([[sx+18*cos(q),220+18*sin(q)],[sx+(i%2?23:28)*cos(q),220+(i%2?23:28)*sin(q)]],'h')}
 // 同じ時間ごとの位置
 for(let k=0;k<24;k++){const M=2*PI*k/24;let E=M;for(let j=0;j<60;j++)E=M+e*sin(E);const p=pt(E);o+=C(p[0],p[1],2.4,'fw')}
 const E=.95,[x,y]=pt(E),d=Math.atan2(y-220,x-sx);for(const w of [-.13,-.05,.04,.12])o+=P([[x,y],[x+76*cos(d+w),y+76*sin(d+w)]],'t');o+=C(x,y,6,'f');
 return o+C(sx,220,36,'t')+T(sx,284,'太陽','s')+T(134,130,'彗星','')+T(330,356,'点は、同じ時間ごとの位置','s')})(),
 b:`<p>1531年、1607年、1682年。よく似た道を通る明るい彗星の記録があった。ハレーは、ニュートンの重力の理論で軌道を計算し、これは同じ一つの彗星だと考えた。そして、1758年に戻ると予言した。</p><p>本人は1742年に亡くなった。彗星は、1758年の12月に見つかった。</p><p>決まりが分かれば、まだ見ていないことまで言える。物理は、その決まりを探している。</p>${src([['NASA「1P/Halley」','https://science.nasa.gov/solar-system/comets/1p-halley'],['Encyclopedia.com「Edmond Halley Successfully Predicts…」','https://encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/edmond-halley-successfully-predicts-return-great-comet-1682']])}`});
// 2 羽根とハンマー
S.push({h:'捨てると、見えてくる',fig:rings()+(()=>{const ham=(x,y)=>`<g transform="translate(${x} ${y.toFixed(1)}) scale(.62)"><path d="M-4 -26V14M4 -26V14M-4 14H4M-17 -38H17V-25H-17Z"/></g>`,fe=(x,y)=>`<g transform="translate(${x} ${y.toFixed(1)}) rotate(18) scale(.68)"><path d="M0 16V-34M0 6Q-13 -8 0 -34Q13 -8 0 6" /><path class="t" d="M0 0L-7 -8M0 -8L-8 -16M0 -16L-7 -23M0 0L7 -8M0 -8L8 -16M0 -16L7 -23"/></g>`;let o='';
 const y=t=>80+16.4*t*t;for(let t=0;t<=4;t++){if(t)o+=P([[42,y(t)],[214,y(t)]],'d');o+=ham(84,y(t))+(t<4||1?fe(170,y(t)):'')}
 const yf=t=>80+36*t-8*(1-Math.exp(-t));for(let t=0;t<=4;t++){o+=ham(310,y(t));o+=fe(396+[0,9,-7,8,-4][t],yf(t))}
 return o+P([[24,362],[232,362]],'')+P([[250,362],[458,362]],'')+P([[240,40],[240,392]],'t')+T(128,396,'空気がないとき','')+T(354,396,'空気があるとき','')})(),
 b:`<p>羽根はゆっくり、ハンマーはすぐに落ちる。けれど、遅れるのは空気が押し返すからだ。空気を捨てて考えると、軽いものも重いものも同じ速さで落ちる。</p><p>1971年、アポロ15号の飛行士が、空気のない月でハンマーと羽根を同時に放した。約1.6mの高さから、2つは同時に着いた。</p><p>いちばん単純な場合をつかまえて、捨てたものを一つずつ戻していく。これが、物理のものの見方である。</p>${src([['NASA「The Apollo 15 Hammer-Feather Drop」','https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html']])}`});
// 3 答えの幅
S.push({h:'答えは、一つに決まっていない',fig:rings()+(()=>{const v=['世界の姿','目に見える範囲','外れうること','時代の手本'];let o='';
 o+=C(240,220,58,'h')+[0,1,2].map(i=>`<ellipse class="h" cx="240" cy="220" rx="58" ry="19" transform="rotate(${i*60} 240 220)"/>`).join('')+C(240,220,6,'f');
 v.forEach((s,k)=>{const a=(-135+90*k)*PI/180,x=240+190*cos(a),y=220+178*sin(a),bx=240+66*cos(a),by=220+66*sin(a),px=-sin(a),py=cos(a);o+=P([[x,y],[bx+30*px,by+30*py]],'d')+P([[x,y],[bx-30*px,by-30*py]],'d')+C(x,y,5,'f')+T(x+(x<240?10:-10),y+(y<220?-14:27),s,'')});return o})(),
 b:`<p>物理の理論は、何を語っているのか。ここにも、代表的な見方がいくつかある。</p>${views([['世界の本当の姿に迫るもの','科学的実在論','電子のように目に見えないものも、よくできた理論が言うとおりに、おおよそ存在している。'],['観察できる範囲を救うもの','構成的経験論（ファン・フラーセン）','理論に求めるのは、観察できることを正しく言い当てることまで。見えないものは、信じきらなくてよい。'],['外れる危険を引き受けるもの','反証主義（ポパー）','起こりうる観測とぶつかる可能性があるからこそ、科学と呼べる。'],['時代ごとの手本に沿うもの','パラダイム論（クーン）','ふだんは共有された手本のもとで謎を解き、行きづまると、手本ごと入れ替わる。']])}<p>どれにも反論があり、議論は続いている。</p>${src([['スタンフォード哲学百科事典「Scientific Realism」',SEP+'scientific-realism/'],['同「Constructive Empiricism」',SEP+'constructive-empiricism/'],['同「Karl Popper」',SEP+'popper/'],['同「Thomas Kuhn」',SEP+'thomas-kuhn/']])}`});
// 4 流れ
const tl=l=>rings()+(()=>{const p=l.map((_,i)=>[66+i*(348/(l.length-1)),i%2?130+((i*37)%50):300-((i*29)%60)]);return P(p,'d')+p.map(([x,y],i)=>C(x,y,7+(i*5)%6,'fb')+C(x,y,3,'f')+T(x,y+(i%2?-24:36),l[i],'n')).join('')})();
S.push({h:'別々のものが、つながっていく',fig:tl(['1638','1687','1847','1865','1900','1905','1925']),
 b:`${years([['1638年','ガリレオ『新科学対話』。落下と放物運動を、数と図で表す。'],['1687年','ニュートン『プリンキピア』。地上の落下と天体の動きを、同じ法則で説明する。'],['1847年','ヘルムホルツ。熱も運動も含めて、エネルギーは保存すると定式化する。'],['1865年','マクスウェル。電気と磁気を一つの方程式にまとめ、光も電磁波だと考える。'],['1900年','プランク。エネルギーは、とびとびの量でやりとりされると仮定する。'],['1905年','アインシュタイン。特殊相対性理論と、光の粒で説明する光電効果を発表。'],['1925年','ハイゼンベルク。原子の世界の力学を、行列で書く。']])}<p>落下と月、熱と運動、電気と光。別々に見えたものが、そのたびに一つの決まりでつながった。</p>${src([['The Open University「Some highlights of physics」',OU],['MacTutor「A history of Quantum Mechanics」',MT+'HistTopics/The_Quantum_age_begins/']])}`});
// 5 正しさ
S.push({h:'何をもって「正しい」とするか',fig:truthFig(),b:`${truth('phys')}<p>水星の軌道は、100年に約5600秒角（1秒角は1°の3600分の1）ずつ向きを変える。ニュートンの理論で計算すると、43秒角たりない。このずれは、1915年にアインシュタインが一般相対性理論で説明した。</p><p>それでも、ふだんの運動にはニュートンの式で足りる。理論は捨てられたのではなく、使える範囲がはっきりした。</p>${src([['カリフォルニア大学バークレー校の講義資料「Precession of the perihelion of Mercury」','https://aether.lbl.gov/www/classes/p10/gr/PrecessionperihelionMercury.htm'],['MacTutor「General relativity」',MT+'HistTopics/General_relativity/']])}`});
S.push(cup('phys'));
// 7 MRI：首ふり運動と、場所で変わる磁場
S.push({h:'体の中の、小さな磁石を聞く',fig:rings()+(()=>{let o=`<ellipse cx="240" cy="196" rx="168" ry="112" class="fb"/><ellipse cx="240" cy="196" rx="168" ry="112" class="fa"/>`;
 for(let k=0;k<5;k++){const x=112+k*64,y=206,tl=.42,ph=k*1.1;o+=P([[x,y+40],[x,y-52]],'d')+`<ellipse class="t" cx="${x}" cy="${y-38}" rx="19" ry="6"/>`+arr(x,y,x+19*cos(ph),y-38+6*sin(ph))+C(x,y,7,'fw')}
 // 場所ごとに速さの違う波
 o+=P([[72,350],[408,350]],'t');for(let k=0;k<5;k++){const x0=84+k*64,N=1.5+k*.75;o+=P(fn(x=>372+11*sin((x-x0)/56*2*PI*N),x0,x0+56,70),'h')}
 return o+P([[72,344],[408,318],[408,344]],'fg',1)+T(240,52,'磁場をかけると、水素の原子核が首をふる','s')+T(240,410,'磁場が強い場所ほど、速くふれる','s')})(),
 b:`<p>体重のおよそ3分の2は水で、水には水素がある。水素の原子核は小さな磁石のようにふるまい、強い磁場の中で、決まった振動数の電波とやりとりする。1946年、ブロッホとパーセルが、陽子でこの現象を示した。</p><p>磁場の強さを場所ごとに少しずつ変えると、振動数から「どこの水か」が分かる。1973年、ラウターバーはこの方法で断面の像をつくった。マンスフィールドは、信号を計算で像に直す方法を進めた。2人は2003年に、ノーベル生理学・医学賞を受けた。</p><p>原子核を調べる物理が、放射線を使わずに体の中を見る方法になった。MRIである。</p>${src([['ノーベル財団「2003年 生理学・医学賞 プレスリリース」','https://nobelprize.org/prizes/medicine/2003/press-release']])}`});
S.push({h:'次は、自分で確かめる番',fig:rings()+(()=>{let o='';[70,112,156,200].forEach((r,i)=>{o+=`<ellipse class="${i%2?'d':''}" cx="240" cy="226" rx="${r}" ry="${r*.42}"/>`;const a=[2.4,.6,3.9,5.5][i],x=240+r*cos(a),y=226+r*.42*sin(a);o+=C(x,y,9+i*1.6,'fb')+C(x,y,3,'f')});o+=C(240,226,17,'f');for(let i=0;i<20;i++){const q=i*PI/10;o+=P([[240+23*cos(q),226+23*sin(q)],[240+(i%2?28:35)*cos(q),226+(i%2?28:35)*sin(q)]],'h')}return o})(),
 b:`<p>「物理とは何か」に、決まった答えはない。それでも、予測して、測って、外れたら考え直すことは、今日からできる。</p><p>惑星を一つ選んで、そこから始める。</p><nav class="go"><a href="../">物理の太陽系儀</a><a href="../formulas/">公式一覧</a><a href="/physics-lab/">図と問題の見開き</a>NEXTS</nav>`});
export default function({out,COUNT,root}){fs.mkdirSync(path.join(out,'what'),{recursive:true});
 const nexts=[['math','数学とは何か'],['chemistry','化学とは何か']].filter(([k])=>fs.existsSync(path.join(root,k,'src/what.mjs'))).map(([k,t])=>`<a href="/${k}/what/">${t}</a>`).join('');S[S.length-1].b=S[S.length-1].b.replace('NEXTS',nexts);
 const html=whatHtml({title:'物理とは何か',desc:'物理は何を問い、何を捨て、何をもって正しいとするのか。代表的な見方と発見の流れを、図と短い言葉の見開き8枚で。',canonical:'https://kaitoinoue0921.github.io/physics/what/',assets:'/math/assets/',home:'../',homeName:'太陽系儀へ',head:'<link rel="stylesheet" href="../theme.css">',spreads:S,foot:COUNT});
 fs.writeFileSync(path.join(out,'what/index.html'),html);console.log(`何か ${S.length}見開き ${(html.length/1024).toFixed(0)}KB ${/NaN|undefined/.test(html)?'NG':''}`)}
