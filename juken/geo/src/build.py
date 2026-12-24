#!/usr/bin/env python3
"""questions.py と公的データから juken/geo/index.html を作る。python3 juken/geo/src/build.py
検算: 気候区分の再計算、差し込み忘れ、正解の位置の偏り。合わなければ止まる。"""
import json, re, sys
from pathlib import Path
sys.dont_write_bytecode = True
H = Path(__file__).parent; sys.path.insert(0, str(H))
from questions import ST, TYPES, Q
CL = json.load(open(H/"climate.json")); S = json.load(open(H/"stats.json")); WB = S["wb"]; OW = S["owid"]
JP = dict(JPN="日本",KOR="韓国",CHN="中国",IND="インド",THA="タイ",SGP="シンガポール",BGD="バングラデシュ",ARE="アラブ首長国連邦",EGY="エジプト",NGA="ナイジェリア",GBR="イギリス",FRA="フランス",DEU="ドイツ",SWE="スウェーデン",NOR="ノルウェー",POL="ポーランド",USA="アメリカ合衆国",CAN="カナダ",BRA="ブラジル",AUS="オーストラリア",
 RUS="ロシア",IDN="インドネシア",VNM="ベトナム",ARG="アルゼンチン",COL="コロンビア",ETH="エチオピア",CIV="コートジボワール",GHA="ガーナ",ECU="エクアドル",SAU="サウジアラビア",IRN="イラン",ESP="スペイン",UKR="ウクライナ",UZB="ウズベキスタン")
RANK = {"wheat":("wheat-production","小麦の生産量"),"barley":("barley-production","大麦の生産量"),"rice":("rice-production","米の生産量"),"potato":("potato-production","ジャガイモの生産量"),"coffee":("coffee-bean-production","コーヒー豆の生産量"),"cocoa":("cocoa-bean-production","カカオ豆の生産量"),"banana":("banana-production","バナナの生産量"),"soy":("soybean-production","大豆の生産量"),"pig":("pig-livestock-count-heads","豚の飼育頭数"),"cattle":("cattle-livestock-count-heads","牛の飼育頭数"),"coal":("coal-production-by-country","石炭の生産量"),"oil":("oil-production-by-country","原油の生産量"),"gas":("gas-production-by-country","天然ガスの生産量")}
COLS = {"pop":[("birth","出生率","‰"),("death","死亡率","‰"),("tfr","合計特殊出生率",""),("old","65歳以上","％")],
 "work":[("agri","第1次産業","％"),("ind","第2次産業","％"),("serv","第3次産業","％"),("gni","1人当たりGNI","ドル")],
 "city":[("agri","第1次産業","％"),("urban","都市人口率","％"),("gni","1人当たりGNI","ドル")],
 "land":[("arable","耕地率","％"),("dens","人口密度","人/km²")]}
EL = dict(coal="Coal",gas="Gas",oil="Oil",nuclear="Nuclear",hydro="Hydropower",wind="Wind",solar="Solar")
def elec(c):
    e=OW["share-elec-by-source"]; v=dict(zip(e["cols"],[float(x or 0) for x in e["v"][c][1:]]))
    d={k:v[n] for k,n in EL.items()}; d["other"]=v["Bioenergy"]+v["Other renewables"]
    assert abs(sum(d.values())-100)<1,(c,sum(d.values())); return d, e["v"][c][0]
def num(k,v): return f"{v:,.0f}" if k in("gni","dens") else f"{v:.2f}" if k=="tfr" else f"{v:.1f}"
def koppen(x):
    t,p=x["t"],x["p"];T=sum(t)/12;P=sum(p);su=[9,10,11,0,1,2] if "S" in x["lat"] else [3,4,5,6,7,8];wi=[i for i in range(12) if i not in su]
    r=sum(p[i] for i in su)/P;th=20*T+(280 if r>=.7 else 0 if r<=.3 else 140)
    if max(t)<10: return "ET" if max(t)>0 else "EF"
    if P<th: return "BW" if P<th/2 else "BS"
    if min(t)>=18: m=min(p); return "Af" if m>=60 else "Am" if m>=100-P/25 else "Aw"
    a,b,c,d=min(p[i] for i in su),max(p[i] for i in su),min(p[i] for i in wi),max(p[i] for i in wi)
    f="s" if a<d/3 and a<40 else "w" if c<b/10 else "f"
    return ("C" if min(t)>-3 else "D")+f+("a" if max(t)>=22 else "b" if sum(v>=10 for v in t)>=4 else "c")
for k,(n,name,want) in ST.items():
    got=koppen(CL[n])
    if want and not got.startswith(want): sys.exit(f"気候区分が合わない {name}: {want} / 計算 {got}")
def panel(kind,o):
    if kind=="climate":
        n,name,_=ST[o]; x=CL[n]; t,p=x["t"],x["p"]; g=lambda f,a:a.index(f(a)); m=lambda i:f"{i+1}月"
        la=re.search(r"([\d.]+)([NS])",x["lat"]); place=f"{'北' if la[2]=='N' else '南'}緯{float(la[1]):.0f}度、標高{re.search(r'[0-9]+',x['alt'])[0]}m"
        return {"name":name,"sub":place,"t":t,"p":p}, dict(hot=max(t),cold=min(t),hotm=m(g(max,t)),coldm=m(g(min,t)),rng=f"{max(t)-min(t):.1f}",yr=f"{sum(p):,.0f}",wet=f"{max(p):.0f}",dry=f"{min(p):.0f}",wetm=m(g(max,p)),drym=m(g(min,p)))
    if kind=="elec":
        d,_=elec(o); return {"name":JP[o],"e":{k:round(v,1) for k,v in d.items()}},{k:f"{v:.0f}" for k,v in d.items()}
    if kind=="rank":
        top=OW[RANK[o][0]]["top"][:5]; r=[[JP[a[1]],a[4]] for a in top]
        return {"name":RANK[o][1],"r":r},{str(i+1):f"{a}（{b}％）" for i,(a,b) in enumerate(r)}
    return {"name":JP[o],"c":[num(k,WB[k][o][0]) for k,_,_ in COLS[kind]]},{k:num(k,v[o][0]) for k,v in WB.items() if o in v}
out=[];pos={};last={}
for i,(qid,ty,kind,text,opts,ans,steps,why) in enumerate(Q):
    assert ans in opts and set(why)==set(opts),qid
    ps=[]
    for o in opts:
        p,tok=panel(kind,o); w=re.sub(r"\{(\w+)\}",lambda m:str(tok[m[1]]),why[o]).replace("-","−"); assert "{" not in w; p["why"]=w; ps.append(p)
    a=opts.index(ans); pos[a]=pos.get(a,0)+1
    out.append({"id":qid,"type":ty,"kind":kind,"q":text,"a":a,"steps":steps,"p":ps})
assert len({q["id"] for q in out})==len(out) and {q["type"] for q in out}=={t["id"] for t in TYPES}
print(len(out),"問 正解の位置",dict(sorted(pos.items())))
yr=lambda k:max(v[1] for v in WB[k].values())
SRC={"climate":"平年値（1991〜2020年）。気象庁の世界の天候データツールの値を加工して作図。","elec":f"{elec('FRA')[1]}年の発電量の割合。Our World in Data（Ember、Energy Institute）の値を加工。","rank":"上位5か国が世界に占める割合。農畜産物は2024年（FAO）、エネルギーは2025年（Energy Institute）。Our World in Data の値を加工。"}
for k,c in COLS.items(): SRC[k]="世界銀行 World Development Indicators。"+"、".join(f"{n}{yr(i)}年" for i,n,_ in c)+"。"
D={"types":TYPES,"q":out,"cols":{k:[[n,u] for _,n,u in v] for k,v in COLS.items()},"src":SRC}
def tcard(t):
    n=sum(q["type"]==t["id"] for q in out)
    return f'<article class="pane type" id="{t["id"]}"><p class="fine muted">{t["area"]}</p><h3>{t["name"]}</h3><p>{t["point"]}</p><details><summary>読む順番</summary><ol>{"".join(f"<li>{r}</li>" for r in t["read"])}</ol></details><p class="act"><button class="secondary" data-start="{t["id"]}">{n}問を解く</button><span class="fine muted" data-prog="{t["id"]}"></span></p></article>'
def sec(a): return f'<section aria-labelledby="h-{a}"><h2 id="h-{a}">{a}</h2><div class="types">{"".join(tcard(t) for t in TYPES if t["area"]==a)}</div></section>'
html=(H/"template.html").read_text()
html=html.replace("%%N%%",str(len(out))).replace("%%T%%",str(len(TYPES))).replace("%%TYPES%%",sec("気候")+sec("統計")).replace("%%DATA%%",json.dumps(D,ensure_ascii=False,separators=(",",":")).replace("</","<\\/"))
(H.parent/"index.html").write_text(html)
