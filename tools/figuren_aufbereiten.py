"""
Bereitet die historischen Wappenfiguren aus img/figuren/*.svg für den Konfigurator auf
(einheitliche Größe, umfärbbar) und schreibt data/figuren.js.
Braucht Python mit Playwright und Chrome:  python3 tools/figuren_aufbereiten.py
"""
import asyncio, json, glob, os
from playwright.async_api import async_playwright
import sys, re
WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(WURZEL, "img", "figuren") + os.sep
JS = r"""
(svgText) => {
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const root = doc.documentElement;
  // Ballast entfernen
  root.querySelectorAll("metadata, title, desc").forEach(e => e.remove());
  [...root.querySelectorAll("*")].forEach(e => { if (/^(sodipodi|inkscape)/.test(e.tagName)) e.remove(); });
  const host = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  host.setAttribute("width", "1000"); host.setAttribute("height", "1000");
  document.body.innerHTML = ""; document.body.append(host);
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  [...root.childNodes].forEach(n => {
    if (n.nodeType !== 1) return;
    const imp = document.importNode(n, true);
    if (n.tagName === "defs") defs.append(...imp.childNodes); else g.append(imp);
  });
  // eventuelle Hintergrund-Rechtecke ohne Bedeutung entfernen (volle Fläche, keine Kontur)
  host.append(defs, g);
  // Farben übernehmen und vereinheitlichen
  function lum(c) { const m = c.match(/[\d.]+/g); if (!m) return 1; const v = m.slice(0,3).map(x => { x/=255; return x <= .03928 ? x/12.92 : Math.pow((x+.055)/1.055, 2.4); }); return .2126*v[0]+.7152*v[1]+.0722*v[2]; }
  const alle = [...g.querySelectorAll("path, polygon, circle, ellipse, rect, polyline, line, use")];
  alle.forEach(el => {
    const cs = getComputedStyle(el);
    const fill = cs.fill, stroke = cs.stroke, sw = cs.strokeWidth, op = cs.opacity, fop = cs.fillOpacity;
    let f;
    if (fill === "none") f = "none";
    else if (fill.startsWith("url")) f = "HELL";
    else f = lum(fill) < 0.06 ? "DUNKEL" : "HELL";
    let s = "none";
    if (stroke && stroke !== "none") s = stroke.startsWith("url") ? "HELL" : (lum(stroke) < 0.1 ? "DUNKEL" : "HELL");
    el.removeAttribute("style"); el.removeAttribute("class");
    el.setAttribute("fill", f); el.setAttribute("stroke", s);
    if (s !== "none") el.setAttribute("stroke-width", sw.replace("px",""));
    if (cs.fillRule === "evenodd") el.setAttribute("fill-rule", "evenodd");
    if (cs.strokeLinejoin !== "miter") el.setAttribute("stroke-linejoin", cs.strokeLinejoin);
    if (cs.strokeLinecap !== "butt") el.setAttribute("stroke-linecap", cs.strokeLinecap);
    if (op !== "1") el.setAttribute("opacity", op);
    if (fop !== "1") el.setAttribute("fill-opacity", fop);
  });
  // Gruppen-Stile entfernen
  g.querySelectorAll("g").forEach(e => { e.removeAttribute("style"); e.removeAttribute("class"); });
  // Gradienten werden nicht mehr gebraucht
  defs.querySelectorAll("linearGradient, radialGradient").forEach(e => e.remove());
  const bb = g.getBBox();
  return { defs: defs.innerHTML, inhalt: g.innerHTML, bbox: [bb.x, bb.y, bb.width, bb.height] };
}
"""
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="chrome"); pg=await b.new_page()
        await pg.set_content("<!DOCTYPE html><body></body>")
        for f in sorted(glob.glob(SRC+"*.svg")):
            k=os.path.basename(f)[:-4]
            if k=="krone": continue
            r=await pg.evaluate(JS, open(f,encoding="utf-8").read())
            out[k]=r; print(k, [round(x) for x in r["bbox"]], len(r["inhalt"]))
        await b.close()
    schreiben(out)

# Figuren, die als dunkle Fläche gezeichnet sind (Details hell): dunkel = Figur, hell = Akzent
INVERT = {"adler", "baer"}

def schreiben(d):
    out = {}
    for k, v in d.items():
        x, y, w, h = v["bbox"]; s = 44 / max(w, h); cx = x + w / 2; cy = y + h / 2
        inhalt = (f"<defs>{v['defs']}</defs>" if v["defs"].strip() else "") + v["inhalt"]
        # nicht benötigte IDs entfernen (nur referenzierte behalten)
        benutzt = set(re.findall(r'(?:url\(#|href="#)([^)"]+)', inhalt))
        inhalt = re.sub(r'\sid="([^"]+)"', lambda m: m.group(0) if m.group(1) in benutzt else "", inhalt)
        for i in set(re.findall(r'id="([^"]+)"', inhalt)):
            inhalt = inhalt.replace(f'id="{i}"', f'id="f{k}-{i}"').replace(f"url(#{i})", f"url(#f{k}-{i})").replace(f'href="#{i}"', f'href="#f{k}-{i}"')
        if k in INVERT:
            inhalt = inhalt.replace('"DUNKEL"', '"FARBE"').replace('"HELL"', '"AKZENT"')
            inhalt = re.sub(r'fill="FARBE" stroke="none"', f'fill="FARBE" stroke="LINIE" stroke-width="{1.1 / s:.2f}" stroke-linejoin="round"', inhalt)
        else:
            inhalt = inhalt.replace('"DUNKEL"', '"LINIE"').replace('"HELL"', '"FARBE"')
        inhalt = re.sub(r"\s+", " ", inhalt)
        inhalt = re.sub(r"(\d+\.\d{3})\d+", r"\1", inhalt)
        out[k] = f'<g transform="scale({s:.5f}) translate({-cx:.2f} {-cy:.2f})">{inhalt}</g>'
    kopf = ("/* Historische Wappenfiguren von Wikimedia Commons (u. a. Serie „Meuble héraldique“).\n"
            "   Erzeugt mit tools/figuren_aufbereiten.py – nicht von Hand ändern.\n"
            "   Farben vereinheitlicht: FARBE = Tinktur der Figur, LINIE = Kontur, AKZENT = Zunge/Krallen.\n"
            "   Urheber und Lizenzen: bildnachweis.html (Einträge „fig-…“). Originaldateien unverändert in img/figuren/ */\n")
    with open(os.path.join(WURZEL, "data", "figuren.js"), "w", encoding="utf-8") as f:
        f.write(kopf + "window.FIGUREN_HIST = " + json.dumps(out, ensure_ascii=False) + ";\n")

asyncio.run(main())
