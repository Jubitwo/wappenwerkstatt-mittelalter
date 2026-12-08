# Arbeitsregeln – Wappenwerkstatt

Selbstlernseite Geschichte Kl. 8 (Werkrealschule BW): Ständegesellschaft, Bauern, Kirche, Adel/Ritter, Burg, Heraldik + Wappenkonfigurator. Veröffentlichung über GitHub Pages.

## Grundsätze
- Sprache: Deutsch, klar, ohne unnötigen Fachjargon.
- Reihenfolge: Datensicherheit > Stabilität > gewohnte Funktion und Optik > Leistung > neue Funktionen.
- Erst analysieren, dann besprechen, dann bauen. Änderungen an Datenmodell, Optik oder Abläufen vorher mit der Lehrkraft absprechen. Keine Änderungen „nebenbei“.
- Nichts erfinden: Fakten, Jahreszahlen, Bildquellen und Lizenzen prüfen. Unsicheres als ungeprüft kennzeichnen.
- Unerwartete oder fremde Änderungen im Repository melden, nicht stillschweigend übernehmen.
- Neue Funktionen immer auch in `hilfe.html` (Hilfe/FAQ) und unter „Neu in dieser Version“ eintragen.

## Fachlich
- Bildungsplan BW 2016, Sek I, Geschichte 3.2.1 „Europa im Mittelalter“.
- Texte immer in zwei Fassungen: `m` (M-Niveau) und `g` (Einfache Sprache).
- Ständepyramide/Lehnspyramide als vereinfachte Modelle kennzeichnen; Dreiständelehre (Beter, Kämpfer, Arbeiter) als zeitgenössische Sicht.
- Keine festen „Farbbedeutungen“ der Heraldik als Tatsache darstellen.
- Mythen vermeiden (Recht der ersten Nacht, Ritter kamen in Rüstung nicht hoch, alle Bauern leibeigen). Burgen-Neubauten des 19. Jh. nicht als mittelalterlich zeigen.

## Technik
- Reines HTML/CSS/JS, keine Build-Tools, keine externen CDNs/Schriften/Tracker.
- Inhalte in `data/stationen.js`, Aufgaben-Engine in `js/aufgaben.js`, Darstellung in `js/station.js`.
- Fortschritt nur in localStorage (Schlüssel beginnen mit `ww-`), keine Namen.
- Bilder von Wikimedia Commons ins Repo kopieren (`img/`), Urheber + Lizenz + Link in `bildnachweis.html`. Konfigurator-Figuren als eigene SVGs.
- Prüfen auf: Handy, iPad, Mac; hell und dunkel; Bedienung per Touch und Tastatur.
- Bei jeder neuen Version die Versionsnummer `?v=…` an CSS/JS-Einbindungen in allen HTML-Dateien erhöhen (Cache-Schutz).
- Moderne CSS-Funktionen (z. B. `color-mix`) immer mit einfacher Ersatz-Angabe davor (ältere iPads).
- Neue Rasterbilder werden vom Skript automatisch auf die Breite aus `data/bilder.json` verkleinert (JPEG, Qualität 80).

## Gestaltung (seit v0.7)
- Stil: Mittelalter als erwachsener Comic – Panels mit Tuschelinie (`--linie`) und hartem Schatten (`--tusche`), Überschriften Pirata One/Almendra, Fließtext Alegreya; Herold = historisches Porträt (`img/wiki/herold-portraet.jpg`, Wappenbuch Nassau-Vianden um 1490) als Erzählfigur mit Sprechblase.
- Wappenfiguren: historische Vorlagen (`img/figuren/*.svg`, Commons) → `tools/figuren_aufbereiten.py` erzeugt `data/figuren.js` (Platzhalter FARBE/LINIE/AKZENT). Eigene Pfade in `js/wappen.js` nur als Ersatz.
- Schriften liegen in `fonts/` (SIL OFL). Pirata One und Almendra haben einen geschützten Namen: Dateien NICHT verändern/verkleinern.
- Keine Fraktur für Lesetexte oder Initialen (Verwechslung I/J).

## Arbeitsblatt (seit v0.8)
- `arbeitsblatt.html` + `data/arbeitsblatt.js` (m/g), Druck-CSS `css/arbeitsblatt.css`, PDFs in `pdf/` via `tools/pdf_erzeugen.py` – nach jeder Änderung neu erzeugen.
- Lösungen NUR verschlüsselt im Repo (`data/loesungen.js`, erzeugt mit `tools/loesungen_verschluesseln.mjs`). Klartext `loesungen-klartext.json` niemals committen.

## Planung
Ausführlicher Plan: Claude-Projekt „Repositorys auf Github verwalten“, Dokument `wappenwerkstatt-mittelalter-plan.md`.
