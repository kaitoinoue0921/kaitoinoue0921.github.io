#!/usr/bin/env python3
"""questions.py と公的データから juken/geo/index.html を作る。python3 juken/geo/src/build.py
検算: 気候区分の再計算、差し込み忘れ、正解の位置の偏り。合わなければ止まる。"""
import json, re, sys
from pathlib import Path
sys.dont_write_bytecode = True
H = Path(__file__).parent; sys.path.insert(0, str(H))
from html import escape
from questions import ST, TYPES, Q, KAKO, KNOW, MAP, PROFN, FIG, M, XY
from knowledge import K as KN, PRODUCTS, POWER, PAST, IMPORTS, EXPORTS, PICS, REGMAP
from units import AREAS, UNITS, LINKS, SITES
MP = json.load(open(H/"maps.json")); CT = json.load(open(H/"city.json")); MP["size"].update(CT["size"]); PH=json.load(open(H/"photos.json")); MP["size"].update({k:[720,480] for k in PH})
RG=json.load(open(H/"regions.json")); MP["size"].update(RG["size"]); MP["prof"].update(RG["prof"])
MAP.update(REGMAP); MAP.update({k:(v["name"],v["place"]) for k,v in PH.items()})
WO = json.load(open(H/"world.json")); MP["size"].update(WO["size"])
HZ = json.load(open(H/"hazard.json")); MP["size"].update(HZ["size"]); MP["pts"]["h-hz"]={k:v[0] for k,v in HZ["hz"].items()}
CL = json.load(open(H/"climate.json")); S = json.load(open(H/"stats.json")); WB = S["wb"]; OW = S["owid"]
TR = json.load(open(H/"trade.json")); WB.update(TR["wb"]); WB["prim"]=CT["prim"]; WB.update({k:{c:[v[i],WO["year"]] for c,v in WO["co2"].items()} for i,k in enumerate(("co2","co2pc"))})
WB.update({k:{c:[x,HZ["span"]] for c,x in v.items()} for k,v in HZ["st"].items()})
JP = dict(HTI="ハイチ",TUR="トルコ",JPN="日本",KOR="韓国",CHN="中国",IND="インド",THA="タイ",SGP="シンガポール",BGD="バングラデシュ",ARE="アラブ首長国連邦",EGY="エジプト",NGA="ナイジェリア",GBR="イギリス",FRA="フランス",DEU="ドイツ",SWE="スウェーデン",NOR="ノルウェー",POL="ポーランド",USA="アメリカ合衆国",CAN="カナダ",BRA="ブラジル",AUS="オーストラリア",
 RUS="ロシア",IDN="インドネシア",VNM="ベトナム",ARG="アルゼンチン",COL="コロンビア",ETH="エチオピア",CIV="コートジボワール",GHA="ガーナ",ECU="エクアドル",SAU="サウジアラビア",IRN="イラン",ESP="スペイン",UKR="ウクライナ",UZB="ウズベキスタン",
 CHL="チリ",NZL="ニュージーランド",MEX="メキシコ",ZAF="南アフリカ共和国",PER="ペルー",PNG="パプアニューギニア",MYS="マレーシア",KWT="クウェート",QAT="カタール",PHL="フィリピン",KHM="カンボジア",MMR="ミャンマー",GTM="グアテマラ",FIN="フィンランド",ZMB="ザンビア")
IMP = dict(coal="石炭",crude="原油",lng="液化天然ガス",iron="鉄鉱石",copper="銅鉱",wheat="小麦",maize="トウモロコシ",soy="大豆",banana="バナナ",coffee="コーヒー豆",beef="牛肉",cloth="衣類",wood="木材")
XP = dict(xfood="食料品",xagri="農産物の原料",xfuel="燃料",xmmtl="鉱石と金属",xmanf="工業製品")
def expo(c):
    d={k:WB[k][c][0] for k in XP}; assert len({WB[k][c][1] for k in XP})==1,c
    d["xother"]=max(0,round(100-sum(d.values()),2)); assert d["xother"]<30,c; return d
def imports(k): return [[JP[c],v] for c,v in TR["imp"][k] if v>=.5]
RANK = {"wheat":("wheat-production","小麦の生産量"),"barley":("barley-production","大麦の生産量"),"rice":("rice-production","米の生産量"),"potato":("potato-production","ジャガイモの生産量"),"coffee":("coffee-bean-production","コーヒー豆の生産量"),"cocoa":("cocoa-bean-production","カカオ豆の生産量"),"banana":("banana-production","バナナの生産量"),"soy":("soybean-production","大豆の生産量"),"pig":("pig-livestock-count-heads","豚の飼育頭数"),"cattle":("cattle-livestock-count-heads","牛の飼育頭数"),"coal":("coal-production-by-country","石炭の生産量"),"oil":("oil-production-by-country","原油の生産量"),"gas":("gas-production-by-country","天然ガスの生産量")}
COLS = {"pop":[("birth","出生率","‰"),("death","死亡率","‰"),("tfr","合計特殊出生率",""),("old","65歳以上","％")],
 "work":[("agri","第1次産業","％"),("ind","第2次産業","％"),("serv","第3次産業","％"),("gni","1人当たりGNI","ドル")],
 "city":[("agri","第1次産業","％"),("urban","都市人口率","％"),("gni","1人当たりGNI","ドル")],
 "co2":[("co2","国全体の排出量","億t"),("co2pc","1人当たりの排出量","t")],
 "dis":[("dq","地震の死者","人"),("ds","暴風雨の死者","人"),("dm","全災害の被害額","億ドル")],
 "land":[("arable","耕地率","％"),("dens","人口密度","人/km²")]}
EL = dict(coal="Coal",gas="Gas",oil="Oil",nuclear="Nuclear",hydro="Hydropower",wind="Wind",solar="Solar")
def elec(c):
    e=OW["share-elec-by-source"]; v=dict(zip(e["cols"],[float(x or 0) for x in e["v"][c][1:]]))
    d={k:v[n] for k,n in EL.items()}; d["other"]=v["Bioenergy"]+v["Other renewables"]
    assert abs(sum(d.values())-100)<1,(c,sum(d.values())); return d, e["v"][c][0]
def num(k,v): return f"{v:,.0f}" if k in("gni","dens","dq","ds","dm") else f"{v:.2f}" if k=="tfr" else f"{v:.1f}"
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
def panel(kind,o,qid=None,opts=None):
    if kind in("map","road","photo"): n,sub=MAP[o]; return {"name":n,"sub":sub,"img":o,"wh":MP["size"][o]},{}
    if kind=="prof": x=MP["prof"][FIG[qid][0][0][:-2]][o]; return {"name":x.get("name") or PROFN[o],"h":x["h"]},{}
    if kind=="loc": return {"name":o},{}
    if kind=="text" and qid in FIG and FIG[qid][0][0]=="g-azim": return {"name":"","txt":opts[o]},{k+s:f"{v[i]:,}" if i else v[0] for k,v in WO["azim"].items() for i,s in enumerate(("","k","d"))}
    if kind=="text" and qid in FIG and FIG[qid][0][0]=="g-strait": return {"name":"","txt":opts[o]},WO["strait"]
    if kind=="text": return {"name":"","txt":opts[o]},{k:str(v) for k,v in MP["pts"].get(FIG[qid][0][0],{}).items()} if qid in FIG else {}
    if kind=="climate":
        n,name,_=ST[o]; x=CL[n]; t,p=x["t"],x["p"]; g=lambda f,a:a.index(f(a)); m=lambda i:f"{i+1}月"
        la=re.search(r"([\d.]+)([NS])",x["lat"]); place=f"{'北' if la[2]=='N' else '南'}緯{float(la[1]):.0f}度、標高{re.search(r'[0-9]+',x['alt'])[0]}m"
        return {"name":name,"sub":place,"t":t,"p":p}, dict(hot=max(t),cold=min(t),hotm=m(g(max,t)),coldm=m(g(min,t)),rng=f"{max(t)-min(t):.1f}",yr=f"{sum(p):,.0f}",wet=f"{max(p):.0f}",dry=f"{min(p):.0f}",wetm=m(g(max,p)),drym=m(g(min,p)))
    if kind=="line":
        v=CT["line"][o]; at=lambda y:num("urban",v[y-1960]); return {"name":JP[o],"l":v},dict(y60=at(1960),y80=at(1980),y00=at(2000),now=at(CT["last"]))
    if kind=="elec":
        d,_=elec(o); return {"name":JP[o],"e":{k:round(v,1) for k,v in d.items()}},{k:f"{v:.0f}" for k,v in d.items()}
    if kind=="expo":
        d=expo(o); return {"name":JP[o],"e":{k:round(v,1) for k,v in d.items()}},{k:f"{v:.0f}" for k,v in d.items()}
    if kind=="imp":
        r=imports(o); return {"name":IMP[o],"r":r},{str(i+1):f"{a}（{b}％）" for i,(a,b) in enumerate(r)}
    if kind=="rank":
        top=OW[RANK[o][0]]["top"][:5]; r=[[JP[a[1]],a[4]] for a in top]
        return {"name":RANK[o][1],"r":r},{str(i+1):f"{a}（{b}％）" for i,(a,b) in enumerate(r)}
    return {"name":JP[o],"c":[num(k,WB[k][o][0]) for k,_,_ in COLS[kind]]},{k:num(k,v[o][0]) for k,v in WB.items() if o in v}
out=[];pos={};last={}
for i,(qid,ty,kind,text,opts,ans,steps,why) in enumerate(Q):
    assert ans in opts and set(why)==set(opts),qid
    ps=[]
    for o in opts:
        p,tok=panel(kind,o,qid,opts); w=re.sub(r"\{(\w+)\}",lambda m:str(tok[m[1]]),why[o]).replace("-","−"); assert "{" not in w; p["why"]=w; ps.append(p)
    a=list(opts).index(ans); pos[a]=pos.get(a,0)+1
    out.append({"id":qid,"type":ty,"kind":kind,"q":text,"a":a,"steps":steps,"p":ps,**({"fig":[[i,c,MP["size"][i]] for i,c in FIG[qid]]} if qid in FIG else {})})
# 組み合わせ
from itertools import permutations
def fill(w,tok): w=re.sub(r"\{(\w+)\}",lambda m:str(tok[m[1]]),w).replace("-","−"); assert "{" not in w,w; return w
def xyval(k,o):
    if k in("jan","jul"): return f"{CL[ST[o][0]]['p'][0 if k=='jan' else 6]:.0f}"
    return f"{elec(o)[0][k]:.0f}" if XY[k][0]=="elec" else num(k,WB[k][o][0])
mpos={}
for qid,ty,kind,text,items,key,steps,why in M:
    assert len(items)==3==len(set(items)) and set(why)==set(items),qid
    ps=[]; m={}
    for o in items:
        if kind=="xy":
            v=[xyval(k,o) for k in key[:2]]; p={"name":ST[o][1] if o in ST else JP[o],"v":v}; tok=dict(x=v[0],y=v[1])
        else: p,tok=panel(kind,o,qid,items)
        p["why"]=fill(why[o],tok); ps.append(p)
    if kind=="xy":
        kx,ky,who,what=key; assert XY[kx][2]==XY[ky][2] and what in(kx,ky)
        opts=[(i,j) for i in range(3) for j in range(2)]; a=opts.index((items.index(who),(kx,ky).index(what)))
        m["xy"]=[XY[kx][1],XY[ky][1]]; m["unit"]=XY[kx][2]; m["o"]=[["アイウ"[i],"XY"[j]] for i,j in opts]; good=ps[items.index(who)]["name"]
        m["w"]=[("" if i==a else "、".join(([f"{'アイウ'[x]}は{ps[x]['name']}"] if items[x]!=who else [])+([f"{'XY'[y]}は{XY[key[y]][1]}"] if key[y]!=what else []))+"。") or f"{good}と{XY[what][1]}で合う。" for i,(x,y) in enumerate(opts)]
    else:
        assert list(key)==list("XYZ") and {v[0] for v in key.values()}==set(items),qid
        opts=list(permutations("XYZ")); right=tuple(next(k for k,v in key.items() if v[0]==o) for o in items); a=opts.index(right)
        m["s"]=[v[1] for v in key.values()]; m["to"]=["アイウ"[items.index(v[0])] for v in key.values()]; m["o"]=[list(o) for o in opts]
        def judge(o):
            bad=["アイウ"[i] for i in range(3) if o[i]!=right[i]]
            return "3つとも合う。" if not bad else "3つとも違う。" if len(bad)==3 else f"{next(c for c in 'アイウ' if c not in bad)}は合うが、{bad[0]}と{bad[1]}が逆。"
        m["w"]=[judge(o) for o in opts]
    mpos[a]=mpos.get(a,0)+1
    if kind=="xy": m["src"]={"wb":"xy-wb","dis":"dis","elec":"elec","climate":"climate"}[XY[key[0]][0]]
    out.append({"id":qid,"type":ty,"kind":kind,"q":text,"a":a,"steps":steps,"p":ps,"m":m,**({"fig":[[i,c,MP["size"][i]] for i,c in FIG[qid]]} if qid in FIG else {})})
print("組み合わせ",len(M),"問 正解の位置",dict(sorted(mpos.items()))); assert max(mpos.values())<=6
assert len({q["id"] for q in out})==len(out) and {q["type"] for q in out}=={t["id"] for t in TYPES}
# 標高で答えが決まる問題は、取ってきた標高と合うか確かめる
def pt(q,f): v=MP["pts"][FIG[q][0][0]]; return f(v,key=v.get)
A={q[0]:q[5] for q in Q}
assert A["risk-1"]==pt("risk-1",min) and A["risk-2"]==pt("risk-2",max),"標高と正解が合わない"
# 災害: 地点の近くの火山と熱帯低気圧の数、震源の傾き、ハザードマップの色、国の数値が、正解と合うか確かめる
hn=HZ["near"]; assert [k for k in "ABCD" if hn[k][0] and hn[k][1]]==[A["dmap-1"]] and [k for k in "ABCD" if hn[k][0] and not hn[k][1]]==[A["dmap-2"]] and hn["P"][1]==0 and hn["D"]==[0,0]
assert HZ["deep"]=={"h-sec-jpn":-1,"h-sec-chl":1,"h-sec-atl":0}
hz=HZ["hz"]; assert [k for k in "ABCD" if hz[k][1]]==[A["dhz-1"]] and [k for k in "ABCD" if not hz[k][1] and not hz[k][2]]==[A["dhz-2"]] and hz["B"][2]==hz["D"][2]=="#ff9191"
hs=HZ["st"]; assert max(hs["dm"],key=hs["dm"].get)==A["dstat-1"] and hs["ds"]["PHL"]>hs["dq"]["PHL"]*5 and hs["ds"]["BGD"]>hs["dq"]["BGD"]*1000 and hs["dq"]["IDN"]>hs["ds"]["IDN"]*50
hb=HZ["bgd"]; assert hb["1970"]==max(hb.values()) and hb["2010"]<1000
# 方位・時差・排出量の順位が、解説の言い方と合うか確かめる
AZ=WO["azim"]; assert min(AZ,key=lambda k:abs(AZ[k][2]-90))==A["globe-3"] and abs(AZ["D"][2]-270)<10 and 45<=AZ["A"][2]<67 and abs(AZ["C"][2]-180)<=10 and 10500<AZ["D"][1]<11500
from datetime import datetime as DT, timedelta as TD
o={q[0]:q[4] for q in Q}; ja=lambda t:f"{t.month}月{t.day}日{'午前' if t.hour<12 else '午後'}{t.hour%12}時"+(f"{t.minute}分" if t.minute else "")
assert o["globe-1"][A["globe-1"]]==ja(DT(2026,1,10,9)-TD(hours=(135+75)/15)) and o["globe-2"][A["globe-2"]]==ja(DT(2026,1,10,11)-TD(hours=135/15)+TD(hours=12.5))
assert WO["rank"][:3]==["CHN","USA","IND"] and WO["co2"]["IND"][1]*3<WO["co2"]["JPN"][1] and WO["co2"]["JPN"][0]==min(WO["co2"][c][0] for c in("USA","JPN","CHN","IND")) and WO["co2"]["USA"][1]==max(v[1] for v in WO["co2"].values())
used={o for q in Q if q[2] in("map","road","photo") for o in q[4]}|{o for q in M if q[2] in("map","road","photo") for o in q[4]}|{i for f in FIG.values() for i,_ in f}
used|=set(REGMAP)
assert set(FIG)<={q["id"] for q in out} and used|set(PH)==set(MP["size"]) and all((H.parent/"img"/f"{i}.webp").exists() for i in MP["size"]),used^set(MP["size"])
print(len(out),"問 正解の位置",dict(sorted(pos.items())))
yr=lambda k:max(v[1] for v in WB[k].values())
SRC={"climate":"平年値（1991〜2020年）。気象庁の世界の天候データツールの値を加工して作図。","elec":f"{elec('FRA')[1]}年の発電量の割合。Our World in Data（Ember、Energy Institute）の値を加工。","rank":"上位5か国が世界に占める割合。農畜産物は2024年（FAO）、エネルギーは2025年（Energy Institute）。Our World in Data の値を加工。"}
GSI="国土地理院の地理院タイルを切り抜いて作成。"
yrs={WB["xmanf"][o][1] for q in Q+M if q[2]=="expo" for o in q[4]}; assert len(yrs)==1,yrs
SRC["expo"]=f"輸出額に占める割合、{yrs.pop()}年。世界銀行 World Development Indicators（国連 Comtrade）の値を加工。その他は、金や分類できない品目など。"
SRC["imp"]=f"日本の輸入額に占める割合の上位5か国（0.5％未満は省く）、{TR['year']}年。国連 Comtrade の値を加工。"
CRED='写真は切り抜いて縮めた。撮影者とライセンスは<a href="/juken/geo/chishiki/#credits" target="_blank" rel="noopener">写真の出典</a>。'; SRC["photo"]=CRED; SRC["pfig"]=CRED
SRC["road"]="道路は OpenStreetMap（© OpenStreetMap contributors、ODbL）のデータから作図。上が北。図ごとに縮尺は違う。"
SRC["line"]=f"都市人口率（％）、1960〜{CT['last']}年。世界銀行 World Development Indicators の値から作図。都市の決め方は国によって違う。"
SRC.update({"map":GSI+"地図ごとに縮尺は違う。","prof":GSI+"線と記号を書き加えた。断面は標高タイルから計算。","text":"","loc":"","reg":"地図と断面の標高は Terrain Tiles（Mapzen。ETOPO1、GMTED2010、SRTM など）、海岸線・国境・川は Natural Earth から作図し、印と線を書き加えた。"})
for k,c in COLS.items(): SRC[k]="世界銀行 World Development Indicators。"+"、".join(f"{n}{yr(i)}年" for i,n,_ in c)+"。"
SRC["co2"]=f"化石燃料とセメントから出た量、{WO['year']}年。森林の減少などによる分は含まない。Our World in Data（元の資料は Global Carbon Project）の値を加工。"
SRC["gfig"]="陸の形は Natural Earth から作図。"
SRC["dis"]=f"{HZ['span']}年の合計。死者数は行方不明者を含み、津波の死者は地震に入る。EM-DAT（Our World in Data の集計）の値を加工。被害額は、EM-DAT の対GDP比に世界銀行のGDPを掛けた概算。"
VO="火山は Smithsonian Institution, Global Volcanism Program"; CY="熱帯低気圧の経路は NOAA IBTrACS（直近の約3年分）"; NEL="陸の形は Natural Earth から作図。"
SRC.update({"h-map":NEL,"h-volc":f"{VO}（約1万年前より後に活動した火山）。地震は USGS（2006〜2025年、マグニチュード6.2以上）。{CY}。"+NEL,"h-cyc-p":CY+"。"+NEL,"h-sec-jpn":"USGS の震源のデータ（2006〜2025年、マグニチュード4.5以上）から作図。","h-bgd":"EM-DAT（Our World in Data の集計）の値から作図。","h-hz":"国土地理院の地理院タイルに、「重ねるハザードマップ」（国土交通省）の洪水浸水想定区域（想定最大規模）と土砂災害警戒区域（土石流）を重ね、記号と凡例を書き加えて作成。2026年12月に取得。実際の避難では、市町村の最新の地図を使う。",**{k:"模式図。実在の場所ではない。" for k in("h-flood","h-river","h-evac","h-kazan","h-land")}})
for q in out:
    if q["kind"]=="map" and "m" in q and q["p"][0]["img"].startswith("h-"): q["m"]["src"]=SRC["h-sec-jpn" if "sec" in q["p"][0]["img"] else "h-volc"]; continue
    if q.get("m",{}).get("src")=="xy-wb": it,ks=next((x[4],x[5][:2]) for x in M if x[0]==q["id"]); yy=lambda k:"〜".join(dict.fromkeys(f([WB[k][c][1] for c in it]) for f in (min,max))); q["m"]["src"]="世界銀行 World Development Indicators。"+"、".join(f"{XY[k][1]}{yy(k)}年" for k in sorted(ks))+"。"+("輸出額は、モノとサービスの合計。" if "export" in ks else "")
    elif q.get("m",{}).get("src"): q["m"]["src"]=SRC[q["m"]["src"]]
D={"know":KNOW,"types":TYPES,"q":out,"cols":{k:[[n,u] for _,n,u in v] for k,v in COLS.items()},"src":SRC}
# 単元の地図
def uq(keys):
    r=[q["id"] for q in out if q["type"] in keys or q["id"] in keys]; assert all(any(k in(q["type"],q["id"]) for q in out) for k in keys),keys; return r
D["units"]={u[0]:{"name":u[2],"what":u[3],"q":uq(u[4]),"know":u[5],"gap":u[6],"area":next(a[2] for a in AREAS if a[0]==u[1])} for u in UNITS}; D["links"]=LINKS
assert {q["id"] for q in out}=={i for u in D["units"].values() for i in u["q"]} and {u[1] for u in UNITS}=={a[0] for a in AREAS}
assert all(a in D["units"] and b in D["units"] for a,b,_ in LINKS) and {x for l in LINKS for x in l[:2]}==set(D["units"])
for k,v in SITES.items():
    assert k in D["units"],k
    for href,_,_ in v: assert (H.parents[2]/href.strip("/")/"index.html").is_file(),href
D["sites"]=SITES; UOF={}
for u in UNITS:
    for t in u[5]: UOF.setdefault(t,[]).append(u)
def unode(u):
    n=len(D["units"][u[0]]["q"]); sub=f"{n}問" if n else "表だけ" if u[5] else "準備中"
    return f'<li><button class="unit{"" if n else " none"}" data-unit="{u[0]}" aria-pressed="false"><b>{u[2]}</b><span class="fine muted">{sub}</span><span class="ub" aria-hidden="true"></span></button></li>'
UMAP="".join(f'<section class="lane"><h3><span class="no">{i}</span>{a[0]}</h3><p class="code">{a[1]}</p><ul>{"".join(unode(u) for u in UNITS if u[1]==a[0])}</ul></section>' for i,a in enumerate(AREAS,1))
def past(x): return f'<p class="fine muted">似た形の過去問：{x}</p>' if x else ""
def tcard(t):
    n=sum(q["type"]==t["id"] for q in out)
    return f'<article class="pane type" id="{t["id"]}"><p class="fine muted">{t["area"]}</p><h3>{t["name"]}</h3><p>{t["point"]}</p><details><summary>読む順番</summary><ol>{"".join(f"<li>{r}</li>" for r in t["read"])}</ol></details>{past(KAKO.get(t["id"]))}<p class="fine"><a href="/juken/geo/chishiki/#{KNOW[t["id"]]}">この型の知識の整理</a></p><p class="act"><button class="secondary" data-start="{t["id"]}">{n}問を解く</button><span class="fine muted" data-prog="{t["id"]}"></span></p></article>'
def sec(a): return f'<section aria-labelledby="h-{a}"><h2 id="h-{a}">{a}</h2><div class="types">{"".join(tcard(t) for t in TYPES if t["area"]==a)}</div></section>'
# ---- 知識の整理
secs=[list(x) for x in KN]
def top(k): return "、".join(f"{JP[a[1]]} {a[4]:.0f}％" for a in OW[RANK[k][0]]["top"][:5])
def pw(c):
    d,_=elec(c); n=dict(coal="石炭",gas="天然ガス",oil="石油",nuclear="原子力",hydro="水力",wind="風力",solar="太陽光",other="バイオ燃料など")
    return "、".join(f"{n[k]} {v:.0f}％" for k,v in sorted(d.items(),key=lambda x:-x[1])[:2])
i=[x[0] for x in secs].index("industry")+1
secs[i:i]=[["products","人口・産業","生産の上位の国","上位5か国が世界に占める割合。3位より下と、とびぬけた1位で見分ける。",["品目","上位5か国","見分け方"],[[RANK[k][1],top(k),w] for k,w in PRODUCTS]],
 ["energy","人口・産業","発電の柱","割合の大きい2つと、その理由を結びつける。",["国","大きい順に2つ","理由"],[[JP[c],pw(c),w] for c,w in POWER]]]
i=[x[0] for x in secs].index("energy")+1
def ex(c): return "、".join(f"{XP[k]} {v:.0f}％" for k,v in sorted(((k,v) for k,v in expo(c).items() if k!="xother"),key=lambda x:-x[1])[:2])
secs[i:i]=[["imports","人口・産業","日本の輸入相手国",f"{TR['year']}年の輸入額に占める割合。オーストラリアとアメリカ合衆国は何にでも出るので、一緒に並ぶ国で見分ける。",["品目","上位の国","見分け方"],[[IMP[k],"、".join(f"{a} {b:.0f}％" for a,b in imports(k)[:4]),w] for k,w in IMPORTS]],
 ["exports","人口・産業","輸出品の割合と国の型","輸出額に占める割合の大きい2つ（「その他」を除く）と、その中身を結びつける。",["国","大きい順に2つ","中身と理由"],[[JP[c],ex(c),w] for c,w in EXPORTS]]]
ids=[x[0] for x in secs]; assert len(set(ids))==len(ids) and set(KNOW.values())<=set(ids) and set(PAST)<=set(ids)
D["tables"]={x[0]:x[2] for x in secs}; assert set(D["tables"])=={k for u in D["units"].values() for k in u["know"]}
html=(H/"template.html").read_text()
html=html.replace("%%N%%",str(len(out))).replace("%%T%%",str(len(TYPES))).replace("%%KN%%",str(len(secs))).replace("%%U%%",str(len(UNITS))).replace("%%UQ%%",str(sum(bool(D["units"][u[0]]["q"]) for u in UNITS))).replace("%%UMAP%%",UMAP).replace("%%TYPES%%",sec("気候")+sec("統計")+sec("地形図・地域調査")+sec("都市・景観写真")+sec("災害と防災")+sec("地誌")+sec("地図・時差")+sec("世界の結び付き")+sec("課題と国土像")+sec("組み合わせ")).replace("%%DATA%%",json.dumps(D,ensure_ascii=False,separators=(",",":")).replace("</","<\\/"))
(H.parent/"index.html").write_text(html)
cap=lambda n,p:f'<figcaption class="fine"><span class="k">{escape(n)}</span><span class="muted">{escape(p)}</span></figcaption>'
def pics(i):
    r=PICS.get(i,[])
    for k in r: assert k in MAP and k in MP["size"],k
    wide="".join(f'<figure class="wide"><a href="/juken/geo/img/{k}.webp" target="_blank" rel="noopener"><img src="/juken/geo/img/{k}.webp" width="{MP["size"][k][0]}" height="{MP["size"][k][1]}" style="aspect-ratio:{MP["size"][k][0]}/{MP["size"][k][1]}" loading="lazy" alt="{escape(MAP[k][0])}"></a><figcaption class="fine muted">{escape(MAP[k][1])}</figcaption></figure>' for k in r if k in REGMAP)
    return '<div class="pics">'+wide+"".join(f'<figure><img src="/juken/geo/img/{k}.webp" width="{MP["size"][k][0]}" height="{MP["size"][k][1]}" loading="lazy" alt="{escape(MAP[k][0])}の{"写真" if k in PH else "図"}">{cap(*MAP[k])}</figure>' for k in r if k not in REGMAP)+"</div>" if r else ""
def ksec(x):
    i,_,name,lead,cols,rows=x; assert all(len(r)==len(cols) for r in rows),i
    ty=[t for t in TYPES if KNOW[t["id"]]==i]
    link=" ／ ".join(f'<a href="/juken/geo/#{t["id"]}">{t["name"]}</a>' for t in ty)
    body="".join("<tr><th scope=\"row\">"+escape(r[0])+"</th>"+"".join(f'<td data-l="{escape(c)}"><span class="k">{escape(v)}</span></td>' for c,v in zip(cols[1:],r[1:]))+"</tr>" for r in rows)
    return f'<section class="pane" id="{i}"><h3>{name}</h3><p>{lead}</p>{pics(i)}<table><thead><tr>{"".join(f"<th scope=col>{c}</th>" for c in cols)}</tr></thead><tbody>{body}</tbody></table>'+past(PAST.get(i))+(f'<p class="fine">この知識を使う練習：{link}</p>' if link else "")+'<p class="fine">全体マップの項目：'+" ／ ".join(f'<a href="/juken/geo/#u-{u[0]}">{u[2]}</a>' for u in UOF[i])+"</p></section>"
areas=list(dict.fromkeys(x[1] for x in secs))
nav="".join(f'<li><b>{a}</b>'+"".join(f'<a href="#{x[0]}">{x[2]}</a>' for x in secs if x[1]==a)+"</li>" for a in areas)
main="".join(f"<h2>{a}</h2>"+"".join(ksec(x) for x in secs if x[1]==a) for a in areas)
shown={k for r in PICS.values() for k in r}; assert set(PICS)<=set(ids) and set(PH)<=shown,set(PH)-shown
lic=lambda v:f'<a href="{escape(v["licurl"])}">{v["lic"]}</a>' if v["licurl"] else {"Public domain":"パブリックドメイン"}.get(v["lic"],v["lic"])
cred="".join(f'<li>{escape(v["name"])}（{escape(v["place"])}）：{escape(v["by"])}、{lic(v)}、<a href="{escape(v["page"])}">元の写真</a></li>' for v in PH.values())
(H.parent/"chishiki").mkdir(exist_ok=True)
(H.parent/"chishiki"/"index.html").write_text((H/"knowledge.html").read_text().replace("%%NAV%%",nav).replace("%%CRED%%",cred).replace("%%MAIN%%",main).replace("%%N%%",str(len(secs))).replace("%%ROWS%%",str(sum(len(x[5]) for x in secs))))
print("知識の整理",len(secs),"表",sum(len(x[5]) for x in secs),"行")
# ---- 使い方
(H.parent/"tsukaikata").mkdir(exist_ok=True)
(H.parent/"tsukaikata"/"index.html").write_text((H/"howto.html").read_text().replace("%%N%%",str(len(out))).replace("%%T%%",str(len(TYPES))).replace("%%U%%",str(len(UNITS))).replace("%%KN%%",str(len(secs))).replace("%%GAP%%","、".join(u[2] for u in UNITS if not D["units"][u[0]]["q"])))
# ---- 読み方（分野ごと。検索から直接読めるページ）と、全ページの広告
import yomikata
new=yomikata.build(D,H.parents[2],(H/"howto.html").read_text()); print("読み方",len(new),"ページ")
for f in("index.html","chishiki/index.html","tsukaikata/index.html"):
    p=H.parent/f; t=p.read_text(); assert t.count("<style>")==1,f; p.write_text(t.replace("<style>",yomikata.AD+"\n<style>"))
