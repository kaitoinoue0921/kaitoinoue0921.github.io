"""資料の読み方ページ（/juken/geo/yomikata/）。型の説明と例題1問ずつを、questions.py の中身から作る。build.py から呼ぶ。"""
import json
from html import escape
from pathlib import Path
S="https://kaitoinoue0921.github.io"
# 広告は画面の下の小さい帯だけ。全画面の広告は AdSense の管理画面で止める
AD='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1744436882685241" data-overlays="collapsed-bottom" crossorigin="anonymous"></script>'
# 住所, 題名, 見出し, 説明, 型
PAGES=[
("uonzu","雨温図の見分け方と読む順番｜共通テスト地理","雨温図の見分け方","雨温図から気候区分や都市を見分ける順番を、半球、熱帯、乾燥帯、温帯、年較差、寒い地域、高山に分けて説明します。例題と、選択肢ごとの理由つき。",["hemi","trop","arid","temp","range","cold","high","rloc"]),
("toukei","統計から国を見分ける方法｜人口・産業・都市の指標｜共通テスト地理","統計から国を見分ける","出生率、高齢化率、産業別の人口、所得、都市人口率から国を決める順番を説明します。最新の統計を使った例題と、選択肢ごとの理由つき。",["pop","ind","kojo","urb"]),
("boueki","農産物・資源・貿易の統計の見分け方｜共通テスト地理","生産・発電・貿易の統計の見分け方","生産量の上位国、発電の内訳、輸出品の割合、日本の輸入相手国から、品目や国を決める順番を説明します。例題と、選択肢ごとの理由つき。",["farm","energy","elec","exp","imp"]),
("chikeizu","地形図の読み方｜扇状地・三角州・断面図・新旧比較｜共通テスト地理","地形図の読み方","扇状地や三角州の見分け方、集落の形、断面図、新旧の地図の比べ方、地形と災害を、実際の地図の例題で説明します。",["land","vill","prof","old","risk","survey"]),
("toshi","街路・空中写真・景観写真の読み方｜共通テスト地理","都市と景観写真の読み方","街路の形から都市の成り立ちを、写真から都市の中の場所や気候を読む順番を説明します。例題と、選択肢ごとの理由つき。",["plan","inner","scene","rscene"]),
("saigai","ハザードマップと災害の資料の読み方｜共通テスト地理","災害の資料とハザードマップの読み方","地震、火山、熱帯低気圧の分布、災害の統計、都市化と洪水、ハザードマップを読む順番を、例題で説明します。",["dmap","dstat","dflood","dhz"]),
("jisa","時差の計算と図法の見分け方｜共通テスト地理","時差と図法","時差の計算と、地図の図法、方位の読み方を、例題で説明します。共通テスト地理の資料の読み取り。",["globe"]),
("chishi","世界地誌の地図問題の解き方｜共通テスト地理","世界地誌の地図問題の読み方","大陸の断面図を選ぶ問題と、文に合う国を地図で選ぶ問題の読む順番を、例題で説明します。",["rsec","rcomp"]),
("kadai","環境・食料・国際協力・交通・観光の読み方｜共通テスト地理","地球的課題と世界の結び付き","交通と通信、観光、国家の結び付き、環境問題、食料、国際協力、日本の国土の課題について、資料を読む順番を説明します。",["move","tour","nation","env","food","coop","japan"]),
]
EN=dict(coal="石炭",gas="天然ガス",oil="石油",nuclear="原子力",hydro="水力",wind="風力",solar="太陽光",other="その他",xfood="食料品",xagri="農産物の原料",xfuel="燃料",xmmtl="鉱石と金属",xmanf="工業製品",xother="その他")
AB="ABCD"
def svg(w,h,label,body): return f'<svg class="ch" viewBox="0 0 {w} {h}" role="img" aria-label="{escape(label)}">{body}</svg>'
def climate(x,lo,hi,mx,k):
    X=lambda i:34+i*19+9.5; Y=lambda t:150-(t-lo)/(hi-lo)*130
    b="".join(f'<rect x="{X(i)-7:.1f}" y="{150-p/mx*130:.1f}" width="14" height="{p/mx*130:.1f}" fill="#7fa6d8"/>' for i,p in enumerate(x["p"]))
    g="".join(f'<line x1="34" x2="262" y1="{Y(t):.1f}" y2="{Y(t):.1f}" stroke="#12121222"/><text x="30" y="{Y(t)+4:.1f}" text-anchor="end">{t}</text>' for t in range(lo,hi+1,10))
    r="".join(f'<text x="266" y="{150-v/mx*130+4:.1f}">{v}</text>' for v in (0,mx//2,mx))
    m="".join(f'<text x="{X(i):.1f}" y="166" text-anchor="middle">{i+1}</text>' for i in (0,3,6,9,11))
    l=f'<polyline points="{" ".join(f"{X(i):.1f},{Y(t):.1f}" for i,t in enumerate(x["t"]))}" fill="none" stroke="#b8431f" stroke-width="2.5"/>'
    return svg(296,172,f'{k}の雨温図。最も暑い月は{max(x["t"])}℃、最も寒い月は{min(x["t"])}℃、年降水量は{sum(x["p"]):.0f}mm',g+b+l+r+m+'<text x="4" y="12">℃</text><text x="292" y="12" text-anchor="end">mm</text>')
def line(v,lo,hi,label,ticks):
    X=lambda i:34+i/(len(v)-1)*250; Y=lambda t:120-(t-lo)/((hi-lo) or 1)*104
    return svg(296,140,label,"".join(f'<line x1="34" x2="284" y1="{Y(t):.1f}" y2="{Y(t):.1f}" stroke="#12121222"/><text x="30" y="{Y(t)+4:.1f}" text-anchor="end">{t:g}</text>' for t in ticks)+f'<polyline points="{" ".join(f"{X(i):.1f},{Y(t):.1f}" for i,t in enumerate(v))}" fill="none" stroke="currentColor" stroke-width="2"/>')
def img(k,wh,alt): return f'<img src="/juken/geo/img/{k}.webp" width="{wh[0]}" height="{wh[1]}" loading="lazy" alt="{escape(alt)}">'
def table(head,rows): return '<div class="tw"><table><thead><tr>'+"".join(f'<th scope="col">{h}</th>' for h in head)+"</tr></thead><tbody>"+"".join("<tr>"+f'<th scope="row">{r[0]}</th>'+"".join(f"<td>{c}</td>" for c in r[1:])+"</tr>" for r in rows)+"</tbody></table></div>"
def material(q,cols):
    k,ps=q["kind"],q["p"]; fig=lambda inner:'<div class="figs">'+"".join(f'<figure>{s}<figcaption>{AB[i]}</figcaption></figure>' for i,s in enumerate(inner))+"</div>"
    top='<div class="figs wide">'+"".join(f'<figure>{img(a,wh,c or q["q"])}<figcaption>{escape(c)}</figcaption></figure>' for a,c,wh in q.get("fig",[]))+"</div>" if q.get("fig") else ""
    if k=="climate":
        t=[v for p in ps for v in p["t"]]; r=[v for p in ps for v in p["p"]]
        lo=int(min(0,min(t)//10*10)); hi=int(-(-max(t)//10)*10); mx=int(max(100,-(-max(r)//100)*100))
        return top+fig([climate(p,lo,hi,mx,AB[i]) for i,p in enumerate(ps)])
    if k=="line": return top+fig([line(p["l"],0,100,f"{AB[i]}の都市人口率の推移。最初は{p['l'][0]}％、最後は{p['l'][-1]}％",(0,50,100)) for i,p in enumerate(ps)])
    if k=="prof":
        a=[v for p in ps for v in p["h"]]; lo,hi=min(a),max(a)
        return top+fig([line(p["h"],lo,hi,f"{AB[i]}の断面図。単位はm",(round(lo),round(hi))) for i,p in enumerate(ps)])
    if k in("map","road","photo"): return top+fig([img(p["img"],p["wh"],f'選択肢{AB[i]}の'+dict(map="地図",road="街路の図",photo="写真")[k]) for i,p in enumerate(ps)])
    if k in cols: return top+table([""]+[n+(f"（{u}）" if u else "") for n,u in cols[k]],[[AB[i]]+p["c"] for i,p in enumerate(ps)])
    if k in("elec","expo"): ks=list(ps[0]["e"]); return top+table([""]+[EN[x]+"（％）" for x in ks],[[AB[i]]+[p["e"][x] for x in ks] for i,p in enumerate(ps)])
    if k in("rank","imp"): return top+table(["","1位","2位","3位","4位","5位"],[[AB[i]]+[f"{a} {b}％" for a,b in p["r"]]+["—"]*(5-len(p["r"])) for i,p in enumerate(ps)])
    assert k in("text","loc"),k; return top
def example(q,D):
    src=D["src"].get(q["kind"],"")
    for f in q.get("fig",[]): src=src or D["src"].get(f[0],"")
    name=lambda p:escape(p.get("txt") or p["name"])
    ol="" if q["kind"] not in("text",) else '<ul class="op">'+"".join(f"<li><b>{AB[i]}</b> {name(p)}</li>" for i,p in enumerate(q["p"]))+"</ul>"
    ans="".join(f'<li><b>{AB[i]} {"○" if i==q["a"] else "×"}</b> {"" if p.get("txt") else name(p)+"。"}{p["why"]}</li>' for i,p in enumerate(q["p"]))
    return f'<div class="ex"><h3>例題</h3><p>{q["q"]}</p>{material(q,D["cols"])}{ol}<details><summary>答えと理由</summary><p>答えは{AB[q["a"]]}。</p><ol>{"".join(f"<li>{s}</li>" for s in q["steps"])}</ol><ul class="op">{ans}</ul></details>'+(f'<p class="fine muted">{src}</p>' if src else "")+"</div>"
def ld(o): return '<script type="application/ld+json">'+json.dumps(o,ensure_ascii=False).replace("<","\\u003c")+"</script>"
def crumbs(l): return {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":S+u} for i,(n,u) in enumerate(l)]}
CSS="""
.ex{margin-top:16px;border-top:1px solid var(--line);padding-top:12px}.ex h3{margin-bottom:4px}.ex summary{cursor:pointer;min-height:44px;display:flex;align-items:center;text-decoration:underline;text-underline-offset:4px}
.figs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0;max-width:720px}.figs.wide{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}.figs figure{margin:0}.figs img,.figs svg{display:block;width:100%;height:auto}.figs figcaption{font-size:.88rem;text-align:center}.ch text{font-size:11px;fill:currentColor}
.tw{overflow-x:auto;margin:12px 0}.tw table{border-collapse:collapse;font-size:.88rem;white-space:nowrap}.tw th,.tw td{border-bottom:1px solid var(--line);padding:7px 10px;text-align:right}.tw th{font-weight:700}
.op{list-style:none;padding:0;margin:10px 0}.op li{padding:5px 0}.pane>ol,.ex ol{padding-left:1.4em;margin:8px 0}.pg{list-style:none;padding:0;margin:14px 0}.pg li{border-top:1px solid var(--line);padding:12px 0}.pg p{font-size:.92rem}.pg a{font-weight:700}
@media(max-width:520px){.tw table{white-space:normal}.tw th,.tw td{padding:7px 5px}.figs{gap:8px}.pane{padding:14px}}
"""
def build(D,root,howto):
    """howto.html の頭と見た目を借りて、一覧と分野ごとのページを書く。住所の一覧を返す"""
    css=howto[howto.index("<style>")+7:howto.index("</style>")]; fonts=howto[howto.index("</style>")+8:howto.index("</head>")]
    T={t["id"]:t for t in D["types"]}; Q={}
    for q in D["q"]:
        if "m" not in q: Q.setdefault(q["type"],q)
    used=[t for p in PAGES for t in p[4]]; assert len(used)==len(set(used)) and set(used)==set(Q),set(used)^set(Q)
    def page(path,title,h1,desc,body,cr,typ="Article"):
        u=S+path; org={"@type":"Organization","name":"小さな実験室","url":S+"/"}
        g=ld({"@context":"https://schema.org","@graph":[{"@type":typ,("headline" if typ=="Article" else "name"):title,"description":desc,"url":u,"inLanguage":"ja","image":S+"/ogp.png","author":org,"publisher":org},crumbs(cr)]})
        html=f'''<!doctype html>
<!-- 自動生成。直すのは juken/geo/src/yomikata.py と questions.py → python3 juken/geo/src/build.py -->
<html lang="ja" data-look="geo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{u}">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{S}/ogp.png">
<link rel="icon" href="/favicon.png">
{g}
{AD}
<style>{css}{CSS}</style>{fonts}</head>
<body>
<header><div class="shell"><a class="brand" href="/juken/geo/">地理 資料の読み取り</a><nav class="fine"><a href="/juken/geo/">問題を解く</a>　<a href="/juken/geo/yomikata/">読み方</a>　<a href="/juken/geo/chishiki/">知識の整理</a></nav></div></header>
<main class="shell">
<h1>{h1}</h1>
{body}
</main>
<footer class="site-footer"><div class="shell fine"><a href="/">小さな実験室</a> ／ <a href="/juken/">受験・学習</a> ／ <a href="/about/">運営者情報</a> ／ <a href="/contact/">お問い合わせ</a><br><a href="/juken/geo/tsukaikata/#data">使っているデータ</a><br>問題はすべて自作で、過去問は載せていません。</div></footer>
<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
'''
        o=root.joinpath(*path.strip("/").split("/")); o.mkdir(parents=True,exist_ok=True); (o/"index.html").write_text(html)
    base=[("受験・学習","/juken/"),("地理 資料の読み取りドリル","/juken/geo/"),("資料の読み方","/juken/geo/yomikata/")]; top="/juken/geo/yomikata/"
    for slug,title,h1,desc,ids in PAGES:
        toc="" if len(ids)<2 else '<nav class="pane" aria-label="目次"><ul class="op">'+"".join(f'<li><a href="#{i}">{T[i]["name"]}</a></li>' for i in ids)+"</ul></nav>"
        secs="".join(f'<h2 id="{i}">{T[i]["name"]}</h2><section class="pane"><p>{T[i]["point"]}</p><ol>{"".join(f"<li>{r}</li>" for r in T[i]["read"])}</ol><p class="fine"><a href="/juken/geo/chishiki/#{D["know"][i]}">覚えることの表</a> ／ <a href="/juken/geo/#{i}">この型の問題を解く</a></p>{example(Q[i],D)}</section>' for i in ids)
        others='<h2>ほかの資料の読み方</h2><ul class="op">'+"".join(f'<li><a href="{top}{p[0]}/">{p[2]}</a></li>' for p in PAGES if p[0]!=slug)+"</ul>"
        page(f"{top}{slug}/",title,h1,desc,f'<p class="lead">{desc}</p>{toc}{secs}{others}',base+[(h1,f"{top}{slug}/")])
    page(top,"共通テスト地理 資料の読み方｜雨温図・統計・地形図・写真","資料の読み方","共通テスト地理で出る雨温図、統計、地形図、写真、ハザードマップを、どこから見て何を消すか。分野ごとに、読む順番と例題をまとめました。",'<p class="lead">図や表を、どこから見て何を消すか。分野ごとに、読む順番と例題をまとめました。</p><ul class="pg">'+"".join(f'<li><a href="{top}{p[0]}/">{p[2]}</a><p>{p[3]}</p></li>' for p in PAGES)+"</ul>",base,"CollectionPage")
    return [top]+[f"{top}{p[0]}/" for p in PAGES]
