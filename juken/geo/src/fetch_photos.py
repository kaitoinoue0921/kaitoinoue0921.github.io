#!/usr/bin/env python3
"""風景写真を Wikimedia Commons から取り、../img/ と photos.json(撮影者・ライセンス)に保存する。要 Pillow。
足すときは P に 名前: (Commons のファイル名, 説明, 場所) を書く。使えるのは CC0・パブリックドメイン・CC BY・CC BY-SA だけで、ほかは止まる。3:2 に切り抜いて縮める。"""
import html, io, json, re, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
H = Path(__file__).parent; IMG = H.parent/"img"; C = Path(tempfile.gettempdir())/"geo-photos"; C.mkdir(exist_ok=True)
UA = "geo-study-figures/1.0"; WH = (720, 480)
P = {
 "p-fjord": ("Geirangerfjord .jpg", "フィヨルド", "ノルウェー、ガイランゲルフィヨルド"),
 "p-ria": ("Sydney(from air) V2.jpg", "リアス海岸", "オーストラリア、シドニーの湾"),
 "p-hashidate": ("Amanohashidate aerial view 2026.jpg", "砂州", "京都府、天橋立"),
 "p-atoll": ("Tetiaroa from sky.JPG", "環礁", "フランス領ポリネシア、テティアロア"),
 "p-reef": ("ISS-45 StoryOfWater, Great Barrier Reef, Australia.jpg", "堡礁", "オーストラリア、グレートバリアリーフ（宇宙から）"),
 "p-cirque": ("Circosabisko.jpg", "カール", "スウェーデン、アビスコ"),
 "p-uvalley": ("Распадок. Алтай 2011-08авг.JPG", "U字谷", "ロシア、アルタイ山脈"),
 "p-moraine": ("Manang site (54).JPG", "モレーンと氷河湖", "ネパール、マナン"),
 "p-karst": ("87318-Li-River.jpg", "タワーカルスト", "中国、コイリン（桂林）の漓江"),
 "p-glacier": ("Perito Moreno Glacier 2023.jpg", "氷河の末端", "アルゼンチン、ペリトモレノ氷河"),
 "p-fault": ("Aerial-SanAndreas-CarrizoPlain.jpg", "ずれる境界の断層", "アメリカ合衆国、サンアンドレアス断層"),
 "p-rift": ("Þingvellir from the information centre.JPG", "広がる境界の地溝", "アイスランド、シングヴェトリル"),
 "p-fan": ("Alluvial fan 01.JPG", "扇状地", "フランス、ピレネー山脈"),
 "p-sahara": ("Merzouga Dunes 2011.jpg", "亜熱帯高圧帯の砂漠", "モロッコ、サハラ砂漠"),
 "p-takla": ("Taklamakan desert.jpg", "内陸の砂漠", "中国、タクラマカン砂漠"),
 "p-loess": ("Loess landscape china.jpg", "黄土の積もった高原", "中国、シャンシー省（山西省）"),
 "p-rainforest": ("Aerial view of the Amazon Rainforest.jpg", "熱帯雨林", "ブラジル、アマゾン川の流域"),
 "p-savanna": ("Tarangire-Natpark800600.jpg", "サバナ", "タンザニア、タランギーレ国立公園"),
 "p-steppe": ("Grasslands-menggu.JPG", "ステップ", "中国、モンゴル高原の草原"),
 "p-taiga": ("Jack London Lake by bartosh.jpg", "冷帯の針葉樹林", "ロシア、コルイマ地方"),
 "p-tundra": ("Greenland scoresby-sydkapp2 hg.jpg", "ツンドラ", "グリーンランド東部"),
 "p-terrace": ("Banaue-terrace.JPG", "棚田", "フィリピン、ルソン島"),
 "p-pivot": ("Crops Kansas AST 20010624.jpg", "センターピボット", "アメリカ合衆国、カンザス州（宇宙から）"),
 "p-palm": ("Oilpalm malaysia.jpg", "油やしの農園", "マレーシア"),
 "p-tea": ("Tea plantation Haputale.jpg", "茶の農園", "スリランカ、ハプタレ"),
 "p-coffee": ("Fazenda Da Lagoa.jpg", "コーヒーの農園", "ブラジル、ミナスジェライス州"),
 "p-feedlot": ("Feedlot-1.jpg", "フィードロット", "アメリカ合衆国、テキサス州"),
 "p-vine": ("Vineyards in Burgundy France.jpg", "ぶどう畑", "フランス、ブルゴーニュ（地中海沿岸より北の産地）"),
 "p-oasis": ("ISS-64 Jubba with Nefud Desert, Saudi Arabia.jpg", "オアシスの町と農地", "サウジアラビア、ジュッバ（宇宙から）"),
 "p-adobe": ("", "日干しれんがの住居", "モロッコ、アイットベンハドゥ"),
 "p-yurt": ("SK yurt camp (1 of 1)-8.jpg", "移動式の住居", "キルギス、ソンクル湖のほとり"),
 "p-mine": ("This was once Mount Whaleback, iron mine.jpg", "鉄鉱石の露天掘り", "オーストラリア、マウントホエールバック"),
 "p-itaipu": ("Itaipu geral.jpg", "水力発電のダム", "ブラジルとパラグアイの国境、イタイプダム"),
 "p-defense": ("La Défense Juin 2025.jpg", "都心の外に造られた副都心", "フランス、パリ西郊のラ・デファンス"),
 "p-docks": ("", "再開発された港湾地区", "イギリス、ロンドンのドックランズ"),
 "p-slum": ("Dharavi India.jpg", "大都市のスラム", "インド、ムンバイのダーラーヴィー"),
 "p-favela": ("Rocinha 1 by Diego Baravelli.jpg", "斜面に広がるファベーラ", "ブラジル、リオデジャネイロのロシーニャ"),
 "p-gentri": ("", "古い家と建て替えられた家", "アメリカ合衆国、ダラス"),
 # 地誌
 "p-llama": ("Caravana de llamas, Quetena Grande, Bolivia - panoramio.jpg", "高原のリャマの放牧", "ボリビア、アンデス山脈の高原"),
 "p-uyuni": ("03-Salar de Uyuni-nX-17.jpg", "塩湖", "ボリビア、ウユニ塩原"),
 "p-machu": ("Machu Picchu, 2023 (012).jpg", "インカ帝国の遺跡", "ペルー、マチュピチュ"),
 "p-copper": ("Mina de Chuquicamata, Calama, Chile, 2016-02-01, DD 110-112 PAN.JPG", "銅の露天掘り", "チリ、チュキカマタ"),
 "p-dubai": ("Burj Khalifa @ Yellow Boats Tour @ Dubai (15876740342).jpg", "砂漠の沿岸の高層ビル", "アラブ首長国連邦、ドバイ"),
 "p-rub": ("Rub al Khali 002.JPG", "砂丘の広がる砂漠", "アラビア半島、ルブアルハリ砂漠"),
 "p-iranfan": ("Alluvial fan in Iran.jpg", "乾燥地域の扇状地と畑", "イラン（宇宙から）"),
 "p-aral": ("Aral Sea 1964 vs. August 25, 2026.png", "縮んだアラル海", "左が1964年、右が2026年（宇宙から）"),
 "p-suez": ("Iss016e019375.jpg", "スエズ運河", "エジプト（宇宙から）"),
 "p-kili": ("Kilimanjaro from Amboseli.jpg", "高い山とサバナ", "ケニアから見たキリマンジャロ山"),
 "p-cacao": ("Cocoa Pods.JPG", "カカオの実", "熱帯の低地で育つ木。ハワイの植物園で撮影"),
 "p-sahelmosque": ("Mud Mosque - Bani - Sahel Region - Burkina Faso - 02.jpg", "日干しれんがのモスク", "ブルキナファソ、サヘル地方"),
 "p-polder": ("KinderdijkMolens02.jpg", "干拓地の風車", "オランダ、キンデルダイク"),
 "p-alp": ("3434 - View from Fiescheralp.JPG", "山の上の夏の牧場", "スイス、アルプス山脈"),
 "p-olive": ("Olivares en Jaén.jpg", "オリーブ畑", "スペイン、アンダルシア地方"),
 "p-basil": ("Храм Василия Блаженного (20221104151613).jpg", "正教会の聖堂", "ロシア、モスクワ"),
 "p-ganga": ("Varanasi, India, Ghats, Cremation ceremony in progress.jpg", "ガンジス川の岸の火葬場", "インド、ヴァラナシ"),
 "p-borobudur": ("Pradaksina.jpg", "仏教の遺跡", "インドネシア、ボロブドゥール"),
 "p-angkor": ("Angkor Wat.jpg", "石造りの寺院", "カンボジア、アンコールワット"),
 "p-pagoda": ("Shwedagon Pagoda 2017.jpg", "上座仏教の仏塔", "ミャンマー、ヤンゴン"),
 "p-mosque": ("Istanbul (34223582516) (cropped).jpg", "イスラム教のモスク", "トルコ、イスタンブール"),
 "p-shenzhen": ("Commercial area of futian to east2020.jpg", "経済特区の都市", "中国、シェンチェン"),
 "p-silicon": ("Silicon Valley, facing southward towards Downtown San Jose, 2014 (cropped).jpg", "シリコンヴァレー", "アメリカ合衆国、カリフォルニア州"),
 "p-glades": ("Everglades Pa-Hay-Oke Swamp.jpg", "低い湿地", "アメリカ合衆国、フロリダ半島"),
 "p-uluru": ("ULURU.jpg", "乾燥した内陸の一枚岩", "オーストラリア、ウルル"),
 "p-sheep": ("EMC Sheep.jpg", "羊の放牧", "ニュージーランド"),
}
# 長い名前や特殊な文字のあるもの
P["p-adobe"] = ("@Aït Benhaddou",)+P["p-adobe"][1:]; P["p-docks"] = ("@Canary Wharf",)+P["p-docks"][1:]; P["p-gentri"] = ("@Gentrification",)+P["p-gentri"][1:]
def api(host, **k):
    for w in (0, 10, 30):
        time.sleep(w); a = sum([["--data-urlencode", f"{x}={y}"] for x, y in dict(format="json", action="query", **k).items()], [])
        t = subprocess.run(["curl", "-s", "-m", "20", "-A", UA, f"https://{host}/w/api.php", *a], capture_output=True, text=True).stdout
        if t.startswith("{") and '"error"' not in t[:12]: return json.loads(t)["query"]
    sys.exit("取れない "+t[:200])
def main():
    old = json.loads((H/"photos.json").read_text()) if (H/"photos.json").exists() else {}
    # @記事名 は、その英語版記事の代表写真。一度決まったら photos.json のファイル名を使い、写真が入れ替わらないようにする
    name = {k: old.get(k, {}).get("file") or v[0] for k, v in P.items()}; art = [n[1:] for n in name.values() if n[0] == "@"]
    if art:
        q = api("en.wikipedia.org", titles="|".join(art), prop="pageimages", piprop="name", redirects="1"); a = {p["title"]: p["pageimage"].replace("_", " ") for p in q["pages"].values()}
        name = {k: a[n[1:]] if n[0] == "@" else n for k, n in name.items()}
    # 1回に聞けるのは50件まで
    fs = ["File:"+n for n in name.values()]; q = {"pages": {}}
    for j in range(0, len(fs), 50): q["pages"].update(api("commons.wikimedia.org", titles="|".join(fs[j:j+50]), prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth="1280")["pages"])
    info = {p["title"][5:]: p["imageinfo"][0] for p in q["pages"].values() if "imageinfo" in p}; out = {}
    for k, n in name.items():
        i = info.get(n) or sys.exit(f"見つからない {k} {n}"); g = lambda x: re.sub(r"\s+", " ", html.unescape(re.sub("<[^>]+>", "", i["extmetadata"].get(x, {}).get("value", "")))).strip()
        lic = g("LicenseShortName"); re.fullmatch(r"CC0|Public domain|CC BY(-SA)? \d\.\d( \w\w)?", lic) or sys.exit(f"使えないライセンス {k} {lic}")
        out[k] = {"file": n, "name": P[k][1], "place": P[k][2], "by": g("Artist") or "作者の記載なし", "lic": lic, "licurl": g("LicenseUrl"), "page": i["descriptionurl"]}
    def save(k):
        f = C/f"{k}.img"; u = info[name[k]].get("thumburl") or info[name[k]]["url"]
        for w in (0, 6, 15):
            if f.exists(): break
            time.sleep(w); r = subprocess.run(["curl", "-sf", "-m", "30", "-A", UA, u], capture_output=True)
            if r.returncode == 0: f.write_bytes(r.stdout)
        else:
            if not f.exists(): return k
        im = Image.open(f).convert("RGB"); w, h = im.size; r = WH[0]/WH[1]
        nw, nh = (round(h*r), h) if w/h > r else (w, round(w/r)); im = im.crop(((w-nw)//2, (h-nh)//2, (w-nw)//2+nw, (h-nh)//2+nh))
        im.resize(WH, Image.LANCZOS).save(IMG/f"{k}.webp", quality=74, method=6)
    with ThreadPoolExecutor(2) as ex: ng = [x for x in ex.map(save, P) if x]
    if ng: sys.exit(f"写真が取れない。もう一度実行する {ng}")
    (H/"photos.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(len(out), "枚", sum((IMG/f"{k}.webp").stat().st_size for k in P)//1024, "KB")
if __name__ == "__main__": main()
