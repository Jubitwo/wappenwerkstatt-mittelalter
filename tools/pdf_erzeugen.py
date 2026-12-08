"""
Erzeugt die Arbeitsblatt-PDFs (M-Niveau und Einfache Sprache) in pdf/.
Voraussetzung: Python mit Playwright und Chrome; im Repository-Ordner läuft ein Server:
    python3 -m http.server 8765
Dann:  python3 tools/pdf_erzeugen.py
"""
import asyncio, json, os
from playwright.async_api import async_playwright

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ADRESSE = "http://localhost:8765/"

async def main():
    os.makedirs(os.path.join(WURZEL, "pdf"), exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        for einfach, name in [(False, "arbeitsblatt-m.pdf"), (True, "arbeitsblatt-einfach.pdf")]:
            ctx = await browser.new_context()
            seite = await ctx.new_page()
            await seite.goto(ADRESSE + "index.html")
            await seite.evaluate("e => localStorage.setItem('ww-einstellungen-v1', JSON.stringify({theme: 'hell', einfach: e}))", einfach)
            await seite.goto(ADRESSE + "arbeitsblatt.html")
            await seite.wait_for_timeout(800)
            await seite.pdf(path=os.path.join(WURZEL, "pdf", name), format="A4", print_background=True, prefer_css_page_size=True)
            await ctx.close()
            print("erstellt:", name)
        await browser.close()

asyncio.run(main())
