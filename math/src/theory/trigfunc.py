"""「三角関数」の原稿。公式・例題・手順・注意・前からある図は、公開中のページのものをそのまま使う"""
import trigfunc_f
from dsl import *

T('trigfunc-radian', '角を、弧の長さで測る。', '度と弧度を直し、扇形の弧と面積を出す',
 ['半径 $r$ と同じ長さの弧をとる。そのときの角が1ラジアン。', '円周は $2\\pi r$。だから1周は $2\\pi$、<b>半周の $180^\\circ$ は $\\pi$</b>。', '角が $\\theta$ なら、弧は半径の $\\theta$ 倍。$l=r\\theta$。'],
 [why('扇形の面積は、なぜ $\\frac12r^2\\theta$ か', '円の面積は $\\pi r^2$。1周は $2\\pi$。', '扇形は、そのうちの $\\frac\\theta{2\\pi}$ だけ。', '掛けると $\\pi r^2\\times\\frac\\theta{2\\pi}=\\frac12r^2\\theta$。'),
  ex('度のままだと', '$l=r\\theta$ は、$\\theta$ がラジアンのときだけ使える。先に直してから入れる。')])

T('trigfunc-unitcircle', '横が cos、縦が sin。角が増えても、点を見れば分かる。', 'どんな角の値も、角の変換も、円の上の点から言う',
 ['点の<b>横</b>が $\\cos\\theta$。', '点の<b>縦</b>が $\\sin\\theta$。', '$\\pi$ を足すと、真向かいの点。横も縦も<b>符号が逆</b>になる。'],
 [tbl(('点の動き', 'cos', 'sin'), ('$-\\theta$（上下に折り返す）', '同じ', '符号が逆'), ('$\\pi-\\theta$（左右に折り返す）', '符号が逆', '同じ'), ('$\\theta+\\pi$（真向かい）', '符号が逆', '符号が逆')),
  why('$\\frac\\pi2$ を足すと、なぜ sin と cos が入れかわるか', '点を90°回すと、横だった長さが縦に来る。', 'だから $\\sin(\\theta+\\frac\\pi2)=\\cos\\theta$。', '縦だった長さは、左向きの横になる。$\\cos(\\theta+\\frac\\pi2)=-\\sin\\theta$。'),
  why('$\\tan$ は、なぜ $\\pi$ ごとに同じか', '$\\tan\\theta$ は、原点と点を結ぶ直線の傾き。', '真向かいの点も、同じ直線の上にある。')])

T('trigfunc-graph', '円を回る点の高さを、角の順に並べた線。', '式から周期・振幅・ずれを読む',
 ['角 $\\theta$ だけ回った点を見る。', '点の高さを、横軸が $\\theta$ の所にうつす。', '1周すると元に戻る。だから<b>周期は $2\\pi$</b>。'],
 [why('$\\sin b\\theta$ の周期は、なぜ $\\frac{2\\pi}b$ か', '$b\\theta$ が $2\\pi$ 進めば、1周。', '$b=2$ なら、2倍の速さで回る。$\\theta$ は半分で足りる。'),
  why('なぜ、くくってから、ずれを読むか', '$\\sin(2\\theta-\\frac\\pi3)$ が0から始まるのは、$2\\theta-\\frac\\pi3=0$ のとき。', '解くと $\\theta=\\frac\\pi6$。ここが出発点になる。', '$2(\\theta-\\frac\\pi6)$ とくくると、その値が見える。')], ('trigfunc-unitcircle', '相互関係と角の変換'))

T('trigfunc-addition', '2点の距離を、2通りで計算する。', '加法定理がどこから来るかを言い、値を出す',
 ['角 $\\alpha$ の点 $(\\cos\\alpha,\\sin\\alpha)$ と、角 $\\beta$ の点をとる。', '距離の2乗を<b>座標</b>で計算する。$2-2(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta)$。', '同じ長さを<b>余弦定理</b>で計算する。$2-2\\cos(\\alpha-\\beta)$。'],
 [why('2つを比べると', '同じ長さなので、$\\cos(\\alpha-\\beta)=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta$。', '$\\beta$ を $-\\beta$ に変えると、$\\cos(\\alpha+\\beta)$ の式。', '$\\alpha$ を $\\frac\\pi2-\\alpha$ に変えると、$\\sin(\\alpha+\\beta)$ の式。'),
  ex('そのまま足せない', '$\\sin(\\alpha+\\beta)$ は $\\sin\\alpha+\\sin\\beta$ ではない。', '$\\alpha=\\beta=\\frac\\pi2$ なら、左は0、右は2。')], ('trigfunc-unitcircle', '相互関係と角の変換'))

T('trigfunc-two-lines', '傾きを角に直し、角の差をとる。', '傾きだけから、2直線のなす角を出す',
 ['急なほうの傾きが $\\tan\\alpha$。', 'ゆるいほうの傾きが $\\tan\\beta$。', '間の角は $\\theta=\\alpha-\\beta$。<b>加法定理</b>で $\\tan\\theta$ を出す。'],
 [why('傾きは、なぜ $\\tan$ か', '傾きは、横に1進むときの縦の変化。', '角でいえば「縦÷横」。それが $\\tan$ になる。'),
  why('$m_1m_2=-1$ のとき、なぜ直角か', '分母 $1+m_1m_2$ が0になる。$\\tan\\theta$ の値がない。', '$\\tan$ の値がないのは $\\frac\\pi2$。だから垂直。')], ('trigfunc-addition', '加法定理'))

T('trigfunc-double', '同じ三角形の面積を、2通りで見る。', '2倍角と半角の式を、使い分けて書く',
 ['頂角が $2\\alpha$、等しい辺が1。面積は $\\frac12\\sin2\\alpha$。', '底辺の半分は $\\sin\\alpha$。', '高さは $\\cos\\alpha$。面積は $\\sin\\alpha\\cos\\alpha$。だから<b>$\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha$</b>。'],
 [why('$\\cos2\\alpha$ に、なぜ3つの形があるか', '加法定理で $\\beta=\\alpha$ とすると、$\\cos^2\\alpha-\\sin^2\\alpha$。', '$\\cos^2\\alpha=1-\\sin^2\\alpha$ を入れると、$\\sin$ だけの式。', '$\\sin^2\\alpha=1-\\cos^2\\alpha$ を入れると、$\\cos$ だけの式。'),
  why('半角の公式は、どう作るか', '$\\cos2\\alpha=1-2\\sin^2\\alpha$ を、$\\sin^2\\alpha$ について解く。', '$\\alpha$ を $\\frac\\alpha2$ に変える。', '平方根をとるときの符号は、角の場所で決める。')], ('trigfunc-addition', '加法定理'))

T('trigfunc-synthesis', '係数を点と見る。距離が振幅、角がずれ。', '$a\\sin\\theta+b\\cos\\theta$ を1つの sin にまとめ、最大・最小を出す',
 ['$\\sin$ の係数を横、$\\cos$ の係数を縦にとる。', '原点からの<b>距離</b> $\\sqrt{a^2+b^2}$ が、前に出る数。', '横軸からの<b>角</b> $\\varphi$ が、$\\theta$ に足す数。'],
 [why('なぜ、これで正しいか', '図から $a=r\\cos\\varphi,\\ b=r\\sin\\varphi$。', '入れると $r(\\sin\\theta\\cos\\varphi+\\cos\\theta\\sin\\varphi)$。', '加法定理を逆に読んで、$r\\sin(\\theta+\\varphi)$。'),
  why('最大値が、いつも $r$ とは限らないのはなぜか', '$\\sin$ が1になるのは、中の角が $\\frac\\pi2$ のとき。', '$\\theta$ の範囲が狭いと、そこまで届かないことがある。', '中の角の範囲を、先に書く。')], ('trigfunc-addition', '加法定理'))

T('trigfunc-sum-product', '加法定理を2本並べて、足す。', '積を和に、和を積に直す式を、その場で作る',
 ['$\\alpha+\\beta$ と $\\alpha-\\beta$ の加法定理を並べる。', '足すと、$\\sin\\alpha\\cos\\beta$ は<b>2倍</b>になる。', 'もう一方は消える。両辺を2で割れば、積の式。'],
 [why('どの組を使うか', '残したい積が入っているほうを選ぶ。', '$\\sin\\cos$ なら $\\sin$ の加法定理、$\\cos\\cos$ や $\\sin\\sin$ なら $\\cos$。', '足すと残るか、引くと残るかは、符号を見て決める。'),
  why('和を積に直すとき', '$\\alpha+\\beta=A,\\ \\alpha-\\beta=B$ とおく。', '$\\alpha=\\frac{A+B}2,\\ \\beta=\\frac{A-B}2$ を入れる。', '積になれば、$=0$ の方程式を分けて解ける。')], ('trigfunc-addition', '加法定理'))

T('trigfunc-equation', '線を1本引き、円と交わる点の角を読む。', '三角方程式の解を、範囲の中で全部書く',
 ['$\\cos\\theta$ は横の位置。$x=-\\frac{\\sqrt3}2$ に<b>縦の線</b>を引く。', '上の交点。$\\frac56\\pi$。', '下の交点。$\\frac76\\pi$。1周で2つある。'],
 [why('中が $2\\theta+\\alpha$ のとき、なぜ範囲を直すか', '円を回るのは $\\theta$ ではなく、中の角 $t$。', '$\\theta$ が半周でも、$2\\theta$ は1周する。', '$t$ の範囲で点を数え、最後に $\\theta$ へ戻す。'),
  ex('範囲がないとき', '1周ごとに同じ点に戻る。$+2n\\pi$（$n$ は整数）をつける。')], ('trigfunc-unitcircle', '相互関係と角の変換'))

T('trigfunc-inequality', '等号の点で切り、合う側の弧を選ぶ。', '三角不等式の答えを、弧の両端の角で書く',
 ['高さ $\\frac12$ に横の線を引く。交点は $\\frac\\pi6$ と $\\frac56\\pi$。', '$\\sin\\theta>\\frac12$ は、線より<b>上の弧</b>。', '$\\sin\\theta<\\frac12$ なら下の弧。$\\theta=0$ をまたぐので、<b>2つに分かれる</b>。'],
 [why('なぜ、2つに分かれるか', '答えは $0$ から $2\\pi$ の順に書く。', '下の弧は、$0$ から $\\frac\\pi6$ までと、$\\frac56\\pi$ から $2\\pi$ まで。', '弧は1本でも、$0$ の所で切れて2つになる。'),
  ex('tan のとき', '$\\frac\\pi2$ と $\\frac32\\pi$ には値がない。その角で必ず区切る。')], ('trigfunc-equation', '三角方程式'))

T('trigfunc-quadratic', '1種類にそろえて $t$ とおく。$t$ は $-1$ から1まで。', '$\\sin$ と $\\cos$ の2次の式の、最大・最小を出す',
 ['$t=\\sin\\theta$ とおく。動けるのは<b>$-1\\leqq t\\leqq1$</b>。', '右端で最大。$t=1$、つまり $\\theta=\\frac\\pi2$。', '左端で最小。$t=-1$、つまり $\\theta=\\frac32\\pi$。'],
 [why('なぜ、2乗のないほうにそろえるか', '$\\cos^2\\theta+2\\sin\\theta$ で、$\\sin\\theta$ は1乗。', '$\\sin\\theta$ を $\\cos\\theta$ に直すと、$\\pm\\sqrt{\\phantom{x}}$ が出てしまう。', '$\\cos^2\\theta$ なら、$1-\\sin^2\\theta$ と根号なしで直せる。'),
  why('$t$ の値が決まっても、なぜ $\\theta$ は2つあることがあるか', '高さが同じ点は、円の左右に2つある。', '$t=1$ と $t=-1$ のときだけ、1つになる。')], ('trigfunc-equation', '三角方程式'))

T('trigfunc-sincos-t', '和を $t$ とおくと、積は2乗から出る。', '$\\sin\\theta+\\cos\\theta$ と積の混じる式を、$t$ だけの式にする',
 ['$x+y=t$ は、右下がりの線。$t$ が変わると、線が動く。', '円に右上で接するとき。$t=\\sqrt2$。これより<b>大きくはならない</b>。', '左下で接するとき。$t=-\\sqrt2$。これが最小。'],
 [why('積は、なぜ $t$ で書けるか', '$t^2=\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta$。', '$\\sin^2\\theta+\\cos^2\\theta=1$ なので、$t^2=1+2\\sin\\theta\\cos\\theta$。', '積について解くと $\\frac{t^2-1}2$。'),
  ex('差のとき', '$t=\\sin\\theta-\\cos\\theta$ なら、積は $\\frac{1-t^2}2$。符号が変わる。')], ('trigfunc-synthesis', '合成'))

T('trigfunc-homogeneous', '2次の式を、$2\\theta$ の1次の式に下げる。', '$\\sin^2,\\ \\sin\\cos,\\ \\cos^2$ の式の最大・最小を出す',
 ['$\\sin^2\\theta,\\ \\sin\\theta\\cos\\theta,\\ \\cos^2\\theta$ は、どれも2次。', '$2\\theta$ を使うと、$\\sin2\\theta$ と $\\cos2\\theta$ の1次で書ける。', '書きかえに使うのは、<b>半角と2倍角</b>の公式。'],
 [why('なぜ、1次にすると解けるか', '$\\sin2\\theta$ と $\\cos2\\theta$ は、角が同じ。', '合成すれば、$\\sin$ 1つにまとまる。', '定数を足した分だけ、上下にずれる。'),
  ex('角の範囲', '$0\\leqq\\theta\\leqq\\frac\\pi2$ でも、$2\\theta$ は0から $\\pi$ まで動く。合成したあとの角で範囲を書く。')], ('trigfunc-double', '2倍角・半角'))

X('trigfunc-radian', 'rd', 'まわりの長さが決まった扇形', '弧の長さを半径で表し、2次関数にする', '周の長さが12の扇形がある。面積が最大になるときの半径と中心角、そのときの面積を求めよ。',
 '半径2本と弧を合わせて、いつも12。', ('文字は、半径と角のどちらを使うか', '半径。面積が $\\frac12rl$ で、すぐ書ける。'),
 [('弧の長さ。', '$l=12-2r$'), ('面積。', '$S=\\frac12r(12-2r)=-r^2+6r$'), ('平方完成。', '$S=-(r-3)^2+9$'), ('半径と面積。', '$r=3$ のとき、最大値9'), ('中心角。', '$l=6$ なので $\\theta=\\frac lr=2$（ラジアン）。$0<2<2\\pi$ で、扇形になる')])

X('trigfunc-graph', 'gp', 'グラフから式を決める', '周期から $b$、山の場所から $c$ を出す', '図は $y=a\\sin(bx-c)$ のグラフの一部である。$x=\\frac5{12}\\pi$ で最大値3をとり、次に最小になるのは $x=\\frac{11}{12}\\pi$ のときである。$a>0,\\ b>0,\\ 0<c<2\\pi$ として、$a,\\ b,\\ c$ を求めよ。',
 '山から次の谷までは、周期の半分。', ('最初に決まるのは、どれか', '$a$。最大値がそのまま3。'),
 [('$a$ を読む。', '$a=3$'), ('周期。', '$2\\times\\left(\\frac{11}{12}\\pi-\\frac5{12}\\pi\\right)=\\pi$'), ('$b$ を出す。', '$\\frac{2\\pi}b=\\pi$ より $b=2$'), ('山の条件。', '$2\\times\\frac5{12}\\pi-c=\\frac\\pi2+2n\\pi$'), ('$c$ を出す。', '$0<c<2\\pi$ より $c=\\frac\\pi3$')])

X('trigfunc-two-lines', 'tn', '像がいちばん大きく見える場所', '見上げる角の差を、tan で表す', '高さ2 m の台の上に、高さ8 m の像が立っている。地面の点から像の上端と下端を見る角の差を $\\theta$ とする。$\\theta$ が最大になるのは、台から何 m 離れたときか。目の高さは0とする。',
 '台と像の高さは変わらない。動くのは距離 $x$ だけ。', ('近づくほど、大きく見えるか', '近すぎると、上端も下端もほぼ真上になり、差が小さくなる。'),
 [('2つの角。', '$\\tan\\alpha=\\frac{10}x,\\ \\tan\\beta=\\frac2x$'), ('加法定理。', '$\\tan\\theta=\\frac{\\frac{10}x-\\frac2x}{1+\\frac{20}{x^2}}=\\frac8{x+\\frac{20}x}$'), ('分母を小さくする。', '相加・相乗平均で $x+\\frac{20}x\\geqq2\\sqrt{20}=4\\sqrt5$'), ('等号の条件。', '$x=\\frac{20}x$ より $x=2\\sqrt5$'), ('答え。', '$2\\sqrt5$ m（約4.5 m）。$\\tan$ は鋭角で増えるので、$\\theta$ も最大')])

X('trigfunc-double', 'tp', '18°の値', '足して90°になる2つの角で、式を作る', '$\\theta=18^\\circ$ のとき $2\\theta=90^\\circ-3\\theta$ である。これを使って $\\sin18^\\circ$ の値を求めよ。また、図の三角形の底辺の長さを求めよ。',
 '$2\\theta$ と $3\\theta$ を足すと、いつも $90^\\circ$。', ('$\\sin18^\\circ$ は、$\\frac12$ より大きいか', '小さい。$\\sin30^\\circ=\\frac12$ だから。'),
 [('両辺の sin をとる。', '$\\sin2\\theta=\\cos3\\theta$'), ('公式で書く。', '$2\\sin\\theta\\cos\\theta=4\\cos^3\\theta-3\\cos\\theta$'), ('$\\cos\\theta$ で割る。', '$2\\sin\\theta=4\\cos^2\\theta-3=1-4\\sin^2\\theta$'), ('2次方程式。', '$4\\sin^2\\theta+2\\sin\\theta-1=0$'), ('正の解。', '$\\sin18^\\circ=\\frac{\\sqrt5-1}4$'), ('底辺。', '頂点から垂線を下ろすと、半分が $\\sin18^\\circ$。底辺は $\\frac{\\sqrt5-1}2$')])

X('trigfunc-synthesis', 'sy', '半円の上を動く点', '長さを角で表し、合成する', '長さ2の線分 $AB$ を直径とする半円の上を、点 $P$ が動く（$A,\\ B$ は除く）。$\\sqrt3AP+BP$ の最大値を求めよ。',
 '$\\angle APB$ は、いつも直角。', ('$AP$ と $BP$ が等しいときに最大か', '違う。$AP$ に $\\sqrt3$ がついているので、$AP$ が長いほうに寄る。'),
 [('長さを表す。', '$\\angle PAB=\\theta$ として $AP=2\\cos\\theta,\\ BP=2\\sin\\theta$'), ('式に入れる。', '$2\\sqrt3\\cos\\theta+2\\sin\\theta$'), ('合成する。', '$4\\sin\\left(\\theta+\\frac\\pi3\\right)$'), ('範囲を書く。', '$0<\\theta<\\frac\\pi2$ より $\\frac\\pi3<\\theta+\\frac\\pi3<\\frac56\\pi$'), ('答え。', '$\\theta=\\frac\\pi6$ のとき、最大値4')])

X('trigfunc-equation', 'eq', '解の個数を数える', '$t$ の個数から、$\\theta$ の個数に直す', '$0\\leqq\\theta<2\\pi$ のとき、方程式 $2\\sin^2\\theta-\\sin\\theta=k$ の解の個数を、定数 $k$ の値で分けて求めよ。',
 '$-1<t<1$ の $t$ 1つに、$\\theta$ が2つ。$t=\\pm1$ には1つ。', ('$k=1$ のとき、解は偶数個か', '奇数個。$t=1$ には $\\theta$ が1つしかない。'),
 [('置きかえる。', '$t=\\sin\\theta$ として $2t^2-t=k,\\ -1\\leqq t\\leqq1$'), ('左辺のグラフ。', '頂点は $t=\\frac14$ で $-\\frac18$。端は $t=-1$ で3、$t=1$ で1'), ('$t$ が2つの所。', '$-\\frac18<k<1$ は4個。$k=1$ は $t=1,-\\frac12$ で3個'), ('$t$ が1つの所。', '$k=-\\frac18$ と $1<k<3$ は2個。$k=3$ は $t=-1$ で1個'), ('$t$ がない所。', '$k<-\\frac18,\\ 3<k$ は0個')])

X('trigfunc-inequality', 'iq', '積の形の三角不等式', '符号の組み合わせを、円の弧で選ぶ', '$0\\leqq\\theta<2\\pi$ のとき、不等式 $\\sin2\\theta<\\sin\\theta$ を解け。',
 '角をそろえてから、左辺に集める。', ('両辺を $\\sin\\theta$ で割ってよいか', 'だめ。負のときは向きが変わり、0のときは割れない。'),
 [('角をそろえる。', '$2\\sin\\theta\\cos\\theta<\\sin\\theta$'), ('積にする。', '$\\sin\\theta(2\\cos\\theta-1)<0$'), ('上の半分。', '$\\sin\\theta>0,\\ \\cos\\theta<\\frac12$ より $\\frac\\pi3<\\theta<\\pi$'), ('下の半分。', '$\\sin\\theta<0,\\ \\cos\\theta>\\frac12$ より $\\frac53\\pi<\\theta<2\\pi$'), ('答え。', '$\\frac\\pi3<\\theta<\\pi,\\ \\frac53\\pi<\\theta<2\\pi$')])

X('trigfunc-sincos-t', 'sc', '範囲が狭いときの置きかえ', '$\\theta$ の範囲から、$t$ の範囲を出し直す', '$0\\leqq\\theta\\leqq\\frac\\pi2$ のとき、$y=\\sin\\theta+\\cos\\theta-2\\sin\\theta\\cos\\theta$ の最大値と最小値を求めよ。',
 '$t=\\sin\\theta+\\cos\\theta$ とおけば、$t$ だけの式になる。', ('$t$ の範囲は $-\\sqrt2$ からか', '違う。どちらも0以上なので、$t$ も正。'),
 [('合成する。', '$t=\\sqrt2\\sin\\left(\\theta+\\frac\\pi4\\right)$'), ('$t$ の範囲。', '$\\frac\\pi4\\leqq\\theta+\\frac\\pi4\\leqq\\frac34\\pi$ より $1\\leqq t\\leqq\\sqrt2$'), ('$t$ の式。', '$y=t-(t^2-1)=-\\left(t-\\frac12\\right)^2+\\frac54$'), ('グラフを読む。', '範囲は軸の右。減っていく'), ('最大。', '$t=1$、つまり $\\theta=0,\\ \\frac\\pi2$ で1'), ('最小。', '$t=\\sqrt2$、つまり $\\theta=\\frac\\pi4$ で $\\sqrt2-1$')])
