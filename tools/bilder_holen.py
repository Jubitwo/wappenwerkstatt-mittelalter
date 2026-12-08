#!/usr/bin/env python3
"""
Lädt die in data/bilder.json eingetragenen Bilder von Wikimedia Commons
ins Repository (img/...) und schreibt die Bildnachweise nach data/bildnachweis.js.

- Nur freie Lizenzen werden übernommen (gemeinfrei, CC0, CC BY, CC BY-SA).
- Läuft ohne Zusatzpakete (nur Python-Standardbibliothek).
  Optional: Pillow für die Umwandlung PNG -> JPG ("alsJpg").

Aufruf (im Repository-Ordner):  python3 tools/bilder_holen.py
"""
import html
import json
import os
import re
import sys
import urllib.parse
import urllib.request

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://commons.wikimedia.org/w/api.php"
AGENT = "Wappenwerkstatt-Schulprojekt/1.0 (https://github.com/Jubitwo/wappenwerkstatt-mittelalter)"
ERLAUBT = re.compile(r"^(public domain|pd|cc0|cc by(-sa)? [0-9.]+( [a-z]+)?|cc by(-sa)?)", re.I)


def holen(url, versuche=5):
    """Abruf mit Pause und Wiederholung (Wikimedia drosselt zu schnelle Abrufe mit Fehler 429)."""
    import time
    import urllib.error
    for i in range(versuche):
        try:
            time.sleep(1.5)
            req = urllib.request.Request(url, headers={"User-Agent": AGENT})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == versuche - 1:
                raise
            time.sleep(10 * (i + 1))


def ohne_html(text):
    text = re.sub(r"<div[^>]*display:\s*none[^>]*>.*?</div>", "", text or "", flags=re.S)
    text = re.sub(r"<span[^>]*display:\s*none[^>]*>.*?</span>", "", text, flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", "", text)).strip()


def info(titel, breite):
    params = {
        "action": "query", "format": "json", "prop": "imageinfo",
        "iiprop": "url|size|extmetadata|user", "iiextmetadatalanguage": "de",
        "iiextmetadatafilter": "LicenseShortName|LicenseUrl|Artist|DateTimeOriginal|Credit",
        "titles": titel,
    }
    if breite:
        params["iiurlwidth"] = str(breite)
    daten = json.loads(holen(API + "?" + urllib.parse.urlencode(params)))
    seite = next(iter(daten["query"]["pages"].values()))
    if "imageinfo" not in seite:
        raise RuntimeError("Datei nicht gefunden: " + titel)
    return seite["imageinfo"][0]


def main():
    with open(os.path.join(WURZEL, "data", "bilder.json"), encoding="utf-8") as f:
        liste = json.load(f)["bilder"]

    alt = {}
    pfad_nachweis = os.path.join(WURZEL, "data", "bildnachweis.js")
    if os.path.exists(pfad_nachweis):
        roh = open(pfad_nachweis, encoding="utf-8").read()
        try:
            alt = json.loads(roh[roh.index("{"):roh.rindex("}") + 1])
        except ValueError:
            alt = {}
    neu_laden = "--alle" in sys.argv

    nachweise, fehler = {}, []
    for b in liste:
        if not neu_laden and b["id"] in alt and os.path.exists(os.path.join(WURZEL, b["datei"])) and not b.get("ausschnitt_neu"):
            nachweise[b["id"]] = alt[b["id"]]
            print("da  ", b["id"])
            continue
        try:
            ii = info(b["titel"], None if b.get("original") else b.get("breite", 1000))
            meta = ii.get("extmetadata", {})
            lizenz = ohne_html(meta.get("LicenseShortName", {}).get("value", ""))
            if not ERLAUBT.match(lizenz):
                raise RuntimeError("Lizenz nicht erlaubt: " + (lizenz or "unbekannt"))
            url = ii["url"] if b.get("original") else ii.get("thumburl", ii["url"])
            inhalt = holen(url)
            ziel = os.path.join(WURZEL, b["datei"])
            os.makedirs(os.path.dirname(ziel), exist_ok=True)
            if ziel.lower().endswith((".jpg", ".jpeg")):
                # Rasterbilder verkleinern und sparsam speichern (schnell im Schul-WLAN)
                try:
                    from io import BytesIO
                    from PIL import Image
                    bild = Image.open(BytesIO(inhalt)).convert("RGB")
                    max_breite = b.get("breite", 1000)
                    if b.get("ausschnitt"):
                        # Ausschnitt in Anteilen der Bildgröße: [links, oben, rechts, unten]
                        l, o, r, u = b["ausschnitt"]
                        bild = bild.crop((round(l * bild.width), round(o * bild.height), round(r * bild.width), round(u * bild.height)))
                    if bild.width > max_breite:
                        bild = bild.resize((max_breite, round(bild.height * max_breite / bild.width)), Image.LANCZOS)
                    bild.save(ziel, "JPEG", quality=80, optimize=True, progressive=True)
                except ImportError:
                    with open(ziel, "wb") as f:
                        f.write(inhalt)
            else:
                with open(ziel, "wb") as f:
                    f.write(inhalt)
            nachweise[b["id"]] = {
                "datei": b["datei"],
                "titel": b["titel"].replace("File:", ""),
                "urheber": ohne_html(meta.get("Artist", {}).get("value", "")) or ("siehe Quelle (Commons-Nutzer: " + ii.get("user", "?") + ")"),
                "datum": ohne_html(meta.get("DateTimeOriginal", {}).get("value", "")),
                "lizenz": lizenz,
                "lizenzUrl": meta.get("LicenseUrl", {}).get("value", ""),
                "quelle": ii.get("descriptionurl", ""),
            }
            print("OK  ", b["id"], "->", b["datei"], "|", lizenz)
        except Exception as e:  # noqa: BLE001
            fehler.append(b["id"])
            print("FEHLER", b["id"], ":", e, file=sys.stderr)

    with open(os.path.join(WURZEL, "data", "bildnachweis.js"), "w", encoding="utf-8") as f:
        f.write("/* Automatisch erzeugt von tools/bilder_holen.py – nicht von Hand ändern. */\n")
        f.write("window.BILDNACHWEIS = ")
        json.dump(nachweise, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    if fehler:
        print("Nicht geladen:", ", ".join(fehler), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
