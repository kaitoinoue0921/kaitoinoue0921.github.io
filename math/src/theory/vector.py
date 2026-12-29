"""「ベクトル」の原稿。公式・例題・手順・注意・前からある図は、公開中のページのものをそのまま使う"""
import vector_f
from dsl import *

T('vector-basic', '矢印は「横にいくつ、縦にいくつ」で表せる。', '成分から大きさを出し、平行の条件を書く',
 ['矢印 $\\vec a$ を、横 $a_1$ と縦 $a_2$ に分ける。これが<b>成分</b>。', '直角三角形の斜辺なので、大きさは $\\sqrt{a_1^2+a_2^2}$。', '向きが同じで、長さが3倍。<b>何倍かで重なる</b>なら平行。場所は関係ない。'],
 [why('平行の条件は、なぜ掛け算の差か', '$\\vec b=k\\vec a$ なら、$b_1=ka_1,\\ b_2=ka_2$。', '$k$ を消すと $a_1b_2-a_2b_1=0$。', '分数にしないので、成分が0でも使える。'),
  ex('逆向き', '$k$ が負なら逆向き。これも平行。')])

T('vector-dot', '相手の線に落とした影の長さを、掛ける。', '内積を2通りで計算し、角を出す',
 ['$\\vec b$ を $\\vec a$ の線に落とした<b>影</b>。長さは $|\\vec b|\\cos\\theta$。', '影の長さと $|\\vec a|$ を掛ける。これが内積 $|\\vec a||\\vec b|\\cos\\theta$。', '成分なら $a_1b_1+a_2b_2$。2つを等しいとおくと、<b>$\\cos\\theta$</b> が出る。'],
 [why('成分の式と、なぜ同じ値になるか', '矢印の先を結んだ三角形で、余弦定理を使う。', '$|\\vec b-\\vec a|^2=|\\vec a|^2+|\\vec b|^2-2|\\vec a||\\vec b|\\cos\\theta$。', '左を成分で計算すると、2乗の項が消えて $a_1b_1+a_2b_2$ が残る。'),
  ex('角の測り方', '2つの矢印の<b>根もと</b>をそろえてから測る。')], ('vector-basic', '成分と大きさ'))

T('vector-perp', '影の長さが0なら、垂直。', '垂直と平行を、式で見分ける',
 ['鋭角。影は同じ向きに落ちる。内積は<b>正</b>。', '直角。影の長さは0。<b>内積も0</b>。', '鈍角。影は逆向きに落ちる。内積は<b>負</b>。'],
 [why('平行は、なぜ内積で調べないか', '平行なら内積は $\\pm|\\vec a||\\vec b|$。大きさの計算が要る。', '「何倍か」で書くほうが早い。'),
  ex('0ベクトル', '$\\vec 0$ との内積も0。垂直と言うときは、どちらも $\\vec 0$ でないことを確かめる。')], ('vector-dot', '内積となす角'))

T('vector-dot-figure', '大きさは、2乗してから開く。', '大きさと内積の3つの値から、図形の長さを出す',
 ['$|\\vec a|$。1つ目の数。', '$|\\vec b|$。2つ目の数。', '$\\vec a\\cdot\\vec b$。3つ目の数。この3つで、中の<b>どの線の長さも</b>計算できる。'],
 [why('なぜ、2乗すると計算できるか', '$|\\vec p|^2=\\vec p\\cdot\\vec p$。同じ向きなので、角は0。', '内積は、文字の式と同じように開ける。', '$|\\vec a+\\vec b|^2=|\\vec a|^2+2\\vec a\\cdot\\vec b+|\\vec b|^2$。'),
  ex('してはいけない計算', '$|\\vec a+\\vec b|$ を $|\\vec a|+|\\vec b|$ に変えない。遠回りの長さになる。')], ('vector-dot', '内積となす角'))

T('vector-area', '底辺と高さを、ベクトルの式に直す。', '三角形の面積を、内積や成分から出す',
 ['底辺は $|\\vec a|$。', '横の長さは $|\\vec b|\\cos\\theta$。内積から分かる。', '高さは三平方で $\\sqrt{|\\vec b|^2-(|\\vec b|\\cos\\theta)^2}$。底辺を掛けて<b>半分</b>。'],
 [why('公式の √ の中は、どこから出るか', '$\\sin^2\\theta=1-\\cos^2\\theta$ を使う。', '$|\\vec a|^2|\\vec b|^2\\sin^2\\theta=|\\vec a|^2|\\vec b|^2-(\\vec a\\cdot\\vec b)^2$。'),
  ex('成分の公式', '$\\frac12|a_1b_2-a_2b_1|$ は平面だけ。空間では √ の公式を使う。'),
  ex('3点のとき', '1つの点から出る2本の矢印を作ってから入れる。')], ('vector-dot-figure', '大きさの2乗を開く'))

T('vector-min', '先端は直線の上を動く。いちばん近いのは垂線の足。', '$|\\vec a+t\\vec b|$ の最小値を、2通りで出す',
 ['$t$ を変えると、先端は<b>まっすぐ</b>動く。', 'O からの長さが最小になるのは、<b>垂直</b>のとき。', '動く方向は $\\vec b$。だから $\\vec b\\cdot(\\vec a+t\\vec b)=0$ を解く。'],
 [why('2乗して平方完成しても、同じ答えになるか', '$|\\vec b|^2t^2+2(\\vec a\\cdot\\vec b)t+|\\vec a|^2$。$t$ の2次式。', '頂点は $t=-\\frac{\\vec a\\cdot\\vec b}{|\\vec b|^2}$。垂直の式の解と同じ。'),
  ex('最後に戻す', '2乗の最小値を出したら、√ を付けて答える。')], ('vector-perp', '垂直と平行'))

T('vector-division', '近いほうに、大きい数を掛ける。', '内分点・外分点・重心の位置ベクトルを書く',
 ['A から P までが2、P から B までが1。', '$\\overrightarrow{OP}=\\overrightarrow{OA}+\\frac23\\overrightarrow{AB}$。A まで行ってから、<b>$\\frac23$ 進む</b>。', '開くと $\\frac{\\overrightarrow{OA}+2\\overrightarrow{OB}}3$。近い B に2が付く。'],
 [why('係数の和は、なぜ1か', '$\\overrightarrow{OA}+s(\\overrightarrow{OB}-\\overrightarrow{OA})$ と書ける。', '係数は $1-s$ と $s$。足すと1。', '直線 AB の上にある、という合図になる。'),
  ex('外分', '$m:n$ の小さいほうに負の符号を付けて、内分の式に入れる。'),
  ex('重心', '3つの矢印を足して3で割る。真ん中の線を $2:1$ に分ける点。')], ('vector-basic', '成分と大きさ'))

T('vector-intersect', '同じ点を2通りに書いて、係数を比べる。', '2本の線分の交点を、2つのベクトルで表す',
 ['P は AD の上。$(1-s)\\vec a+\\frac s2\\vec b$。', 'P は BC の上。$\\frac23(1-t)\\vec a+t\\vec b$。', '同じ点なので、<b>$\\vec a$ の係数どうし、$\\vec b$ の係数どうし</b>が等しい。'],
 [why('係数を比べてよいのは、なぜか', '$\\vec a$ と $\\vec b$ は、向きが違い、どちらも $\\vec 0$ でない。', '係数が1つでも違えば、着く場所も違う。', '答案では、この条件を必ず書く。'),
  ex('確かめ方', 'メネラウスの定理で、線分の比を出して比べる。')], ('vector-division', '内分・外分・重心'))

T('vector-foot', '直線の上にある式と、垂直の式。2つで決まる。', '直線に下ろした垂線の足を求める',
 ['まず A まで行く。$\\overrightarrow{OA}$。', '直線に沿って $t$ 倍進む。$\\overrightarrow{OH}=\\overrightarrow{OA}+t\\overrightarrow{AB}$。', '<b>$\\overrightarrow{OH}\\cdot\\overrightarrow{AB}=0$</b>。これで $t$ が決まる。'],
 [why('文字が1つなのに、なぜ点が決まるか', '直線の上の点は、$t$ だけで決まる。', '垂直の式は1本。文字1つに、式1本。'),
  ex('線対称の点', 'H は、もとの点と対称な点の真ん中。$\\overrightarrow{OP^\\prime}=2\\overrightarrow{OH}$。')], ('vector-perp', '垂直と平行'))

T('vector-region', '係数の和が同じ点は、1本の線に並ぶ。', '$s,\\ t$ の条件から、点の動く範囲を図にかく',
 ['$s+t=1$。<b>直線 AB</b> の上。', '$s+t=\\frac12$。AB と平行で、O からの距離が半分。', '和が1より大きいと、AB の向こう側。$s\\geqq0,\\ t\\geqq0$ なら、<b>O から出る2本の線の間</b>。'],
 [why('和が $k$ なら、なぜ $k$ 倍の場所か', '$s=ks^\\prime,\\ t=kt^\\prime$ とおくと、$s^\\prime+t^\\prime=1$。', '$\\overrightarrow{OP}=k(s^\\prime\\overrightarrow{OA}+t^\\prime\\overrightarrow{OB})$。', 'AB の上の点を、O から $k$ 倍したもの。'),
  ex('$s+2t=2$ のとき', '両辺を2で割り、$\\frac s2+t=1$ にする。', '$\\frac s2(2\\overrightarrow{OA})+t\\overrightarrow{OB}$ と、矢印のほうを直す。')], ('vector-division', '内分・外分・重心'))

T('vector-eq', '直線は「方向」、円は「距離」で決まる。', '直線と円を、ベクトルの式で読み書きする',
 ['通る点 A と、進む方向 $\\vec d$。$\\vec p=\\vec a+t\\vec d$。', '直線に垂直な $\\vec n$。$\\vec n\\cdot(\\vec p-\\vec a)=0$。', '中心 C からの距離が $r$。<b>$|\\vec p-\\vec c|=r$</b>。'],
 [why('$ax+by+c=0$ の $(a,b)$ は、なぜ垂直か', '直線上の2点を式に入れて引くと、$a(x_1-x_2)+b(y_1-y_2)=0$。', '$(a,b)$ と、直線の方向の内積が0。'),
  ex('$|3\\vec p-\\vec a|=6$ の形', '$\\vec p$ の係数で割る。$\\left|\\vec p-\\frac{\\vec a}3\\right|=2$。中心と半径が読める。')], ('vector-perp', '垂直と平行'))

T('vector-space-basic', '高さが1つ増えるだけ。', '空間でも、大きさ・内積・垂直を計算する',
 ['床の上の長さ。$\\sqrt{x^2+y^2}$。', '高さ $z$。床と垂直。', 'もう一度三平方。大きさは<b>$\\sqrt{x^2+y^2+z^2}$</b>。'],
 [why('内積も、足すだけでよいか', '余弦定理は、空間の三角形でも同じ。', '3つの点は、1つの平面にのるから。', '$x$ の積、$y$ の積、$z$ の積を足す。'),
  ex('2つに垂直なベクトル', '$(x,y,z)$ とおくと、内積0の式が2本。', '文字が3つなので1つ余る。向きだけが決まり、長さは自由。')], ('vector-dot', '内積となす角'))

T('vector-coplanar', '3つの係数の和が1なら、平面 ABC の上。', '平面と直線の交点を、係数の和で出す',
 ['O から A、B、C への3本の矢印。1つの平面には<b>のらない</b>。', '平面 ABC。この上の点は $s\\vec a+t\\vec b+u\\vec c$ で、<b>$s+t+u=1$</b>。', '$\\overrightarrow{OP}$ の係数を足して、1になるかを見る。'],
 [why('なぜ、和が1か', 'A から出発して、AB と AC の方向へ進む。', '$\\vec a+t(\\vec b-\\vec a)+u(\\vec c-\\vec a)$。', '$\\vec a$ の係数は $1-t-u$。全部足すと1。'),
  ex('平面との交点', '$\\overrightarrow{OQ}=k\\overrightarrow{OP}$ とおき、係数の和を1にして $k$ を出す。')], ('vector-intersect', '交点の位置ベクトル'))

T('vector-sphere', '球を平らに切ると、いつも円。', '直線と平面、球と平面の交わりを求める',
 ['球の<b>半径 $r$</b>。中心から、切り口のふちまで。', '中心から平面までの<b>距離 $d$</b>。', '切り口の円の半径は $\\sqrt{r^2-d^2}$。'],
 [why('切り口が、なぜ円になるか', '中心から平面に、垂線を下ろす。', 'ふちのどの点でも、直角三角形の斜辺は $r$、高さは $d$。', '残りの1辺も同じ長さ。だから、垂線の足から等しい距離。'),
  ex('直線と平面', '直線の上の点を $t$ で書き、平面の条件に入れる。$xy$ 平面なら $z=0$。')], ('vector-space-basic', '空間の成分と内積'))

T('vector-plane-eq', '平面は、垂直な矢印1本で向きが決まる。', '平面の方程式を作り、点との距離を出す',
 ['平面に垂直な矢印 $\\vec n=(a,b,c)$。<b>法線ベクトル</b>。', '平面の上の矢印は、どれも $\\vec n$ と垂直。$\\vec n\\cdot\\overrightarrow{AP}=0$。', '外の点からの距離は、$\\vec n$ と<b>同じ方向</b>に測る。'],
 [why('距離の公式は、どこから出るか', '外の点を Q、平面の上の点を A とする。', '$\\overrightarrow{AQ}$ を $\\vec n$ の線に落とした影の長さが、距離。', '$\\frac{|\\vec n\\cdot\\overrightarrow{AQ}|}{|\\vec n|}$。分子が、方程式の左辺になる。'),
  ex('3点を通る平面', '2本の矢印を作り、両方に垂直な $\\vec n$ を出す。')], ('vector-eq', 'ベクトル方程式'))

X('vector-division', 'bs', '角の二等分線の長さ', '二等分線の比で、内分点を書く', '$OA=3$、$OB=2$、$\\angle AOB=60^\\circ$ の三角形 OAB で、$\\angle AOB$ の二等分線と辺 AB の交点を D とする。OD の長さを求めよ。',
 '$|\\vec a|=3$、$|\\vec b|=2$、$\\vec a\\cdot\\vec b=3$ の3つ。', ('D は、A と B のどちらに近いか', 'B。辺の短いほうに寄る。'),
 [('内積。', '$\\vec a\\cdot\\vec b=3\\times2\\times\\frac12=3$'), ('分ける比。', '$AD:DB=OA:OB=3:2$'), ('位置ベクトル。', '$\\overrightarrow{OD}=\\frac{2\\vec a+3\\vec b}5$'), ('2乗して開く。', '$|2\\vec a+3\\vec b|^2=36+36+36=108$'), ('答え。', '$OD=\\frac{6\\sqrt3}5$')])

X('vector-dot-figure', 'cr', '円に内接する三角形', '1つを移項し、2乗して内積を出す', '点 O を中心とする半径1の円に三角形 ABC が内接し、$3\\overrightarrow{OA}+4\\overrightarrow{OB}+5\\overrightarrow{OC}=\\vec 0$ を満たす。$\\angle AOB$ と、三角形 ABC の面積を求めよ。',
 'O から3つの頂点までの長さは、どれも1。', ('O は、三角形の内側か外側か', '内側。係数が全部正だから。'),
 [('移項して2乗。', '$|3\\overrightarrow{OA}+4\\overrightarrow{OB}|^2=|5\\overrightarrow{OC}|^2$'), ('内積を出す。', '$9+24\\,\\overrightarrow{OA}\\cdot\\overrightarrow{OB}+16=25$ より 0。$\\angle AOB=90^\\circ$'), ('残りの内積。', '同じように $\\overrightarrow{OB}\\cdot\\overrightarrow{OC}=-\\frac45,\\ \\overrightarrow{OC}\\cdot\\overrightarrow{OA}=-\\frac35$'), ('sin を出す。', 'それぞれ $\\frac35,\\ \\frac45$'), ('3つに分けて足す。', '$\\frac12\\left(1+\\frac35+\\frac45\\right)=\\frac65$')])

X('vector-intersect', 'pp', '等式から点の場所を読む', '始点を A にそろえ、内分の形を作る', '三角形 ABC の内部の点 P が $\\overrightarrow{PA}+2\\overrightarrow{PB}+3\\overrightarrow{PC}=\\vec 0$ を満たす。直線 AP と BC の交点を D とするとき、$BD:DC$ と、面積の比 $\\triangle PBC:\\triangle PCA:\\triangle PAB$ を求めよ。',
 '等式が成り立つ点 P は、1つだけ。', ('P は、どの頂点にいちばん近いか', 'C。係数がいちばん大きい。'),
 [('始点をそろえる。', '$-\\overrightarrow{AP}+2(\\overrightarrow{AB}-\\overrightarrow{AP})+3(\\overrightarrow{AC}-\\overrightarrow{AP})=\\vec 0$'), ('まとめる。', '$\\overrightarrow{AP}=\\frac{2\\overrightarrow{AB}+3\\overrightarrow{AC}}6$'), ('内分の形にする。', '$\\frac56\\times\\frac{2\\overrightarrow{AB}+3\\overrightarrow{AC}}5$'), ('比を読む。', '$BD:DC=3:2$、$AP:PD=5:1$'), ('全体を1とする。', '$\\triangle PBC=\\frac16$、$\\triangle PCA=\\frac56\\times\\frac25=\\frac13$、$\\triangle PAB=\\frac56\\times\\frac35=\\frac12$'), ('答え。', '面積の比は $1:2:3$')])

X('vector-perp', 'oh', '垂心の位置', '垂直の式を2本立てて、係数を出す', '$OA=4$、$OB=3$、$AB=\\sqrt{13}$ の三角形 OAB の垂心を H とする。$\\overrightarrow{OH}$ を $\\vec a=\\overrightarrow{OA},\\ \\vec b=\\overrightarrow{OB}$ で表せ。',
 'H は、2本の垂線の上にある。', ('式は、何本要るか', '2本。$s\\vec a+t\\vec b$ の文字が2つだから。'),
 [('内積。', '$13=16+9-2\\vec a\\cdot\\vec b$ より $\\vec a\\cdot\\vec b=6$'), ('$AH\\perp OB$。', '$(s\\vec a+t\\vec b-\\vec a)\\cdot\\vec b=0$ より $6s+9t=6$'), ('$BH\\perp OA$。', '$(s\\vec a+t\\vec b-\\vec b)\\cdot\\vec a=0$ より $16s+6t=6$'), ('連立して解く。', '$s=\\frac16,\\ t=\\frac59$'), ('答え。', '$\\overrightarrow{OH}=\\frac16\\vec a+\\frac59\\vec b$')])

X('vector-region', 'rg', '動く範囲の面積', '係数の和を固定して、線を動かす', '面積が5の三角形 OAB がある。$\\overrightarrow{OP}=s\\overrightarrow{OA}+t\\overrightarrow{OB}$、$s\\geqq0,\\ t\\geqq0,\\ 1\\leqq s+t\\leqq2$ を満たす点 P の動く範囲の面積を求めよ。',
 '$s+t$ が同じなら、AB と平行な線の上。', ('範囲は、三角形か四角形か', '四角形。上下が平行な台形になる。'),
 [('$s+t=1$。', '線分 AB'), ('$s+t=2$。', 'O から2倍した点 $A^\\prime,\\ B^\\prime$ を結ぶ線分'), ('範囲。', '台形 $AA^\\prime B^\\prime B$ の周と内部'), ('大きい三角形。', '$\\triangle OA^\\prime B^\\prime$ は、辺が2倍で面積は4倍の20'), ('引いて答え。', '$20-5=15$')])

X('vector-eq', 'ce', '内積が一定の点', '真ん中の点を始点にして、円の式を作る', '$AB=4$ である2点 A、B に対し、$\\overrightarrow{PA}\\cdot\\overrightarrow{PB}=5$ を満たす点 P は、どのような図形の上を動くか。',
 '線分 AB の中点 M。', ('内積が0なら、どんな図形か', 'AB を直径とする円。どこから見ても直角。'),
 [('M を使って書く。', '$\\overrightarrow{PA}=\\overrightarrow{PM}+\\overrightarrow{MA}$、$\\overrightarrow{PB}=\\overrightarrow{PM}-\\overrightarrow{MA}$'), ('内積を開く。', '$|\\overrightarrow{PM}|^2-|\\overrightarrow{MA}|^2$'), ('長さを入れる。', '$|\\overrightarrow{PM}|^2-4=5$'), ('距離が決まる。', '$|\\overrightarrow{PM}|=3$'), ('答え。', 'AB の中点を中心とする、半径3の円')])

X('vector-coplanar', 'cp', '四面体を貫く直線', '実数倍とおき、係数の和を1にする', '四面体 OABC で、辺 AB の中点を M、辺 OC を $2:1$ に内分する点を N、線分 MN の中点を P とする。直線 OP と平面 ABC の交点を Q とするとき、$OP:PQ$ を求めよ。',
 '平面 ABC の上の点は、係数の和が1。', ('Q は、P より O に近いか遠いか', '遠い。P の係数の和が1より小さいから。'),
 [('M と N。', '$\\overrightarrow{OM}=\\frac{\\vec a+\\vec b}2,\\ \\overrightarrow{ON}=\\frac23\\vec c$'), ('P。', '$\\overrightarrow{OP}=\\frac14\\vec a+\\frac14\\vec b+\\frac13\\vec c$'), ('実数倍とおく。', '$\\overrightarrow{OQ}=k\\overrightarrow{OP}$'), ('係数の和。', '$k\\left(\\frac14+\\frac14+\\frac13\\right)=\\frac56k=1$ より $k=\\frac65$'), ('答え。', '$OP:PQ=5:1$')])

X('vector-plane-eq', 'pl', '3つの軸と交わる平面', '法線ベクトルを出し、面積と距離につなげる', '3点 $A(1,0,0)$、$B(0,2,0)$、$C(0,0,3)$ を通る平面の方程式を求めよ。また、原点 O からこの平面までの距離と、三角形 ABC の面積を求めよ。',
 '四面体 OABC の体積は、どの面を底面にしても同じ。', ('O からの距離は、1より大きいか', '小さい。いちばん近い点は、A までの1より近い。'),
 [('2本の矢印。', '$\\overrightarrow{AB}=(-1,2,0),\\ \\overrightarrow{AC}=(-1,0,3)$'), ('垂直な矢印。', '$-x+2y=0,\\ -x+3z=0$ より $\\vec n=(6,3,2)$'), ('方程式。', 'A を通るので $6x+3y+2z=6$'), ('距離。', '$\\frac6{\\sqrt{36+9+4}}=\\frac67$'), ('体積。', '$\\frac13\\times\\left(\\frac12\\times1\\times2\\right)\\times3=1$'), ('面積。', '$\\frac13S\\times\\frac67=1$ より $S=\\frac72$')])
