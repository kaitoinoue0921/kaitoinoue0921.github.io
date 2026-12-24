#!/usr/bin/env python3
"""世界銀行(国別指標)と Our World in Data(生産量・発電構成)を取り、stats.json に保存する。"""
import csv, io, json, subprocess
from concurrent.futures import ThreadPoolExecutor
def fetch(u):
    """失敗したら2回まで取り直す。相手に負担をかけないよう同時は4件まで。"""
    for _ in range(3):
        t=subprocess.run(["curl","-sL","-m","20",u],capture_output=True,text=True).stdout
        if t.startswith(("[","Entity")): return t
    return ""
CACHE={}
def get(u): return CACHE[u]
C="JPN KOR CHN IND IDN THA VNM PHL SGP BGD SAU ARE TUR EGY NGA ETH KEN ZAF GBR FRA DEU ITA ESP SWE NOR POL RUS USA CAN MEX BRA ARG CHL AUS NZL".split()
W={"tfr":"SP.DYN.TFRT.IN","old":"SP.POP.65UP.TO.ZS","young":"SP.POP.0014.TO.ZS","urban":"SP.URB.TOTL.IN.ZS","gni":"NY.GNP.PCAP.CD","birth":"SP.DYN.CBRT.IN","death":"SP.DYN.CDRT.IN","agri":"SL.AGR.EMPL.ZS","ind":"SL.IND.EMPL.ZS","serv":"SL.SRV.EMPL.ZS","dens":"EN.POP.DNST","pop":"SP.POP.TOTL","arable":"AG.LND.ARBL.ZS","imr":"SP.DYN.IMRT.IN"}
out={"wb":{},"owid":{}}
def wb(i): return f"https://api.worldbank.org/v2/country/{';'.join(C)}/indicator/{i}?format=json&mrnev=1&per_page=500"
def ow(s): return f"https://ourworldindata.org/grapher/{s}.csv"
S="wheat-production rice-production soybean-production coffee-bean-production cocoa-bean-production coal-production-by-country oil-production-by-country gas-production-by-country share-elec-by-source cattle-livestock-count-heads pig-livestock-count-heads banana-production potato-production barley-production".split()
U=[wb(i) for i in W.values()]+[ow(x) for x in S]
with ThreadPoolExecutor(4) as ex: CACHE.update(zip(U,ex.map(fetch,U)))
for k,i in W.items():
    if not CACHE[wb(i)]: print("NG",i); out["wb"][k]={}; continue
    d=json.loads(get(wb(i)))
    out["wb"][k]={x["countryiso3code"]:[round(x["value"],2),x["date"]] for x in d[1]}
for s in S:
    t=get(ow(s))
    if not t.startswith("Entity"): print("NG",s); continue
    r=list(csv.reader(io.StringIO(t))); h=r[0]; b=[x for x in r[1:] if len(x[1])==3]
    if s=="share-elec-by-source":
        last={}
        for x in b: last[x[1]]=x
        out["owid"][s]={"cols":h[3:],"v":{c:last[c][2:] for c in C if c in last}}
        for c in "JPN CHN IND FRA NOR BRA DEU USA CAN GBR AUS SAU KOR SWE POL".split(): print(c,last[c][2:])
        continue
    world={x[2]:float(x[3]) for x in r[1:] if x[0]=="World" and x[3]}
    # 国の合計が世界合計の95%以上そろう、いちばん新しい年を使う
    for y in sorted(world,key=int,reverse=True):
        v=sorted(((float(x[3]),x[0],x[1],x[2]) for x in b if x[2]==y and x[3]),reverse=True); tot=world[y]; cover=sum(z[0] for z in v)/tot
        if .95<=cover<=1.03: break
    else: print("NG 世界合計と合う年が無い",s); continue
    out["owid"][s]={"col":h[3],"total":tot,"cover":round(cover,3),"top":[[a[1],a[2],a[3],a[0],round(a[0]/tot*100,1)] for a in v[:10]]}
    print(s,y,"網羅率",round(cover,3),[(a[1],a[3],round(a[0]/tot*100,1)) for a in v[:6]])
json.dump(out,open("stats.json","w"),ensure_ascii=False,indent=1)
print("国",*W)
for c in C: print(c,*[ (out["wb"][k].get(c) or ["-"])[0] for k in W])
print({k:sorted({v[1] for v in out["wb"][k].values()}) for k in W})
