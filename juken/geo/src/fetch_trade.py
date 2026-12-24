#!/usr/bin/env python3
"""貿易のデータを取り、trade.json に保存する。30秒ほどかかる。
日本の品目別の輸入相手国: 国連 Comtrade(登録なしで使える範囲)。輸出品の割合と輸出依存度: 世界銀行。"""
import json, subprocess, sys, time
YEAR="2025"
P={"coal":"2701","crude":"2709","lng":"271111","iron":"2601","copper":"2603","wheat":"1001","maize":"1005","soy":"1201","banana":"0803","coffee":"0901","beef":"0201,0202","cloth":"61,62","wood":"4407"}
C="JPN KOR CHN IND THA VNM SGP BGD KHM SAU ARE NGA ZAF ZMB CIV KEN GBR FRA DEU NOR USA CAN MEX BRA ARG CHL ECU AUS NZL".split()
W={"xfood":"TX.VAL.FOOD.ZS.UN","xagri":"TX.VAL.AGRI.ZS.UN","xfuel":"TX.VAL.FUEL.ZS.UN","xmmtl":"TX.VAL.MMTL.ZS.UN","xmanf":"TX.VAL.MANF.ZS.UN","export":"NE.EXP.GNFS.ZS"}
def get(u,ok):
    for i in range(5):
        t=subprocess.run(["curl","-s","-m","20",u],capture_output=True,text=True).stdout.lstrip("\ufeff")
        try: return ok(json.loads(t))
        except Exception: time.sleep(2)
    sys.exit("取れない "+u)
iso={r["PartnerCode"]:r["PartnerCodeIsoAlpha3"] for r in get("https://comtradeapi.un.org/files/v1/app/reference/partnerAreas.json",lambda d:d["results"])}
out={"year":YEAR,"imp":{},"wb":{}}
for k,c in P.items():
    v={}
    for r in get(f"https://comtradeapi.un.org/public/v1/preview/C/A/HS?reporterCode=392&period={YEAR}&cmdCode={c}&flowCode=M&partner2Code=0&customsCode=C00&motCode=0",lambda d:d["data"] or 1/0): v[r["partnerCode"]]=v.get(r["partnerCode"],0)+r["primaryValue"]
    w=v.pop(0)
    if abs(sum(v.values())/w-1)>.01: sys.exit(f"相手国の合計が世界計と合わない {k}")
    out["imp"][k]=[[iso[a],round(b/w*100,1)] for a,b in sorted(v.items(),key=lambda x:-x[1])[:5]]
    print(k,out["imp"][k]); time.sleep(1)
for k,i in W.items():
    d=get(f"https://api.worldbank.org/v2/country/{';'.join(C)}/indicator/{i}?format=json&mrnev=1&per_page=500",lambda d:d[1])
    out["wb"][k]={x["countryiso3code"]:[round(x["value"],2),x["date"]] for x in d}
json.dump(out,open("trade.json","w"),ensure_ascii=False,indent=1)
for c in C: print(c,*[(out["wb"][k].get(c) or "-") for k in W],"計",round(sum(out["wb"][k][c][0] for k in list(W)[:5] if c in out["wb"][k]),1))
