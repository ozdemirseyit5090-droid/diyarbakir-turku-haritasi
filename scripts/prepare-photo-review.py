"""Prepare local-only, openly licensed photo candidates for the review page."""
import html
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "tmp" / "photo-review"
ROOT.mkdir(parents=True, exist_ok=True)
FILES = {
    "mardin-kapi": ["Diyarbakır Outside walls South side at Mardin Kapı in 2025 8669.jpg"],
    "yeni-kapi": ["Diyarbakır Outside walls East side 2637 in 2005.jpg",
                   "Diyarbakır Outside walls East side 2638 in 2005.jpg"],
    "ben-u-sen": ["Birca Evlî Beden 2009.jpg"],
    "hevsel": ["Hevsel Gardens, Diyarbakır (2).jpg"],
    "on-gozlu": ["OnGozluBridge.jpg", "Bridge over the Tigris, Diyarbakir.jpg",
                 "On Gözlü Köprü Sis.jpg"],
    "surici-sokaklari": ["Diyarbakır Sheikh Matar Mosque 7933.jpg"],
    "dicle": ["Dicle Nehri ( Diyarbakır ).jpg"],
    "gazi-kosku": ["Gazi Pavillion.jpg"],
}
HEADERS = {"User-Agent": "DiyarbakirCulturalAtlas/1.0 (educational atlas photo review)"}
records = []
for place, names in FILES.items():
    for index, name in enumerate(names, 1):
        filename = f"{place}-{index}.jpg"
        try:
            params = urllib.parse.urlencode(dict(action="query", titles="File:" + name,
                prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=1280, format="json"))
            request = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + params, headers=HEADERS)
            pages = json.load(urllib.request.urlopen(request, timeout=30))["query"]["pages"]
            info = next(iter(pages.values()))["imageinfo"][0]
            metadata = info.get("extmetadata", {})
            value = lambda key: metadata.get(key, {}).get("value", "")
            license_name = value("LicenseShortName")
            if not re.fullmatch(r"CC BY(?:-SA)? \d(?:\.\d)?(?: [A-Z]+)?|CC0(?: 1\.0)?|Public domain", license_name, re.I):
                print("Atlandı, lisans:", name, license_name)
                continue
            artist = html.unescape(re.sub(r"<[^>]+>", "", value("Artist"))).strip()
            if not artist:
                continue
            target = ROOT / filename
            if not target.exists():
                request = urllib.request.Request(info.get("thumburl", info["url"]), headers=HEADERS)
                target.write_bytes(urllib.request.urlopen(request, timeout=45).read())
            records.append(dict(placeId=place, file=filename, title=name, author=artist,
                license=license_name, licenseUrl=value("LicenseUrl"), sourceUrl=info["descriptionurl"]))
            print("Hazır:", place, name)
        except Exception as error:
            print("Atlandı:", name, error)
        time.sleep(0.4)
(ROOT / "extras.json").write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
