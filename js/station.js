/* =========================================================
   Wappenwerkstatt – Stationsseite
   Aufbau jeder Station:
   Leitfrage → Infotexte → Aufgaben → „Das merke ich mir“
   ========================================================= */
(function () {
  "use strict";
  const { el, t } = window.WW;

  function aktuelleStation() {
    const p = new URLSearchParams(location.search);
    const nr = parseInt(p.get("nr") || "1", 10);
    return window.STATIONEN.find(s => s.nr === nr) || window.STATIONEN[0];
  }

  // Zeitstrahl 400–1600 als SVG (selbst gezeichnet)
  function zeitstrahl() {
    const x = j => 20 + (j - 400) * (680 / 1200);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 720 150");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Zeitstrahl von 400 bis 1600: Frühmittelalter etwa 500 bis 1050, Hochmittelalter etwa 1050 bis 1250, Spätmittelalter etwa 1250 bis 1500.");
    const abschnitte = [
      [500, 1050, "Frühmittelalter", "var(--blau)"],
      [1050, 1250, "Hochmittelalter", "var(--rot)"],
      [1250, 1500, "Spätmittelalter", "var(--gruen)"]
    ];
    let h = "";
    abschnitte.forEach(([a, b, name, farbe]) => {
      h += `<rect x="${x(a)}" y="40" width="${x(b) - x(a)}" height="26" fill="${farbe}" opacity=".85" rx="3"/>`;
      h += `<text x="${(x(a) + x(b)) / 2}" y="58" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">${name}</text>`;
    });
    h += `<line x1="20" y1="80" x2="700" y2="80" stroke="var(--tinte)" stroke-width="2"/>`;
    for (let j = 400; j <= 1600; j += 100) {
      h += `<line x1="${x(j)}" y1="75" x2="${x(j)}" y2="85" stroke="var(--tinte)"/>`;
      h += `<text x="${x(j)}" y="100" text-anchor="middle" font-size="11" fill="var(--tinte-weich)">${j}</text>`;
    }
    const marken = [[476, "476 Ende Westroms"], [1492, "1492 Kolumbus"]];
    marken.forEach(([j, text], i) => {
      h += `<line x1="${x(j)}" y1="66" x2="${x(j)}" y2="118" stroke="var(--gold)" stroke-width="2"/>`;
      h += `<text x="${x(j)}" y="134" text-anchor="${i ? "end" : "start"}" font-size="12" fill="var(--tinte)" font-weight="bold">${text}</text>`;
    });
    h += `<text x="360" y="22" text-anchor="middle" font-size="13" fill="var(--tinte)">Das Mittelalter: etwa 500 bis 1500 nach Christus</text>`;
    svg.innerHTML = h;
    return el("figure", { class: "blatt zeitstrahl" }, svg,
      el("figcaption", null, "Die Grenzen der Abschnitte sind ungefähre Angaben. Auf dem Handy kannst du den Zeitstrahl seitlich wischen."));
  }

  function platzhalter(text) {
    return el("div", { class: "bild-platzhalter hinweis" }, "🖼 " + text);
  }

  // Bild mit Unterschrift und Kurz-Nachweis (ausführlich auf bildnachweis.html)
  function bildBlock(bild) {
    if (bild.platzhalter) return platzhalter(bild.platzhalter);
    const n = (window.BILDNACHWEIS || {})[bild.id];
    if (!n) return platzhalter("Bild folgt");
    const img = el("img", { src: n.datei, alt: t(bild.alt), loading: "lazy", decoding: "async" });
    const fig = el("figure", { class: "bild" + (bild.klein ? " klein" : "") },
      img,
      el("figcaption", null, t(bild.unterschrift), " ",
        el("span", { class: "nachweis" }, "Bild: " + n.urheber + " · " + n.lizenz + " · ",
          el("a", { href: "bildnachweis.html#" + bild.id }, "Quelle"))));
    // Falls die Datei (noch) fehlt: Platzhalter statt kaputtem Bild
    img.addEventListener("error", () => fig.replaceWith(platzhalter("Bild wird gerade geladen: " + t(bild.alt))));
    return fig;
  }
  window.bildBlock = bildBlock;

  function zeichne() {
    const s = aktuelleStation();
    const ziel = document.getElementById("inhalt");
    ziel.innerHTML = "";
    document.title = "Station " + s.nr + ": " + s.titel + " – Wappenwerkstatt";

    ziel.append(
      el("div", { class: "stationskopf" },
        el("div", { class: "siegel", "aria-hidden": "true" }, s.nr),
        el("div", null,
          el("h1", null, s.titel),
          el("p", { class: "unterzeile", style: "margin:0" }, s.untertitel)))
    );
    ziel.append(el("ul", { class: "ablauf", "aria-label": "Ablauf der Station" },
      el("li", null, "⏱ " + (s.dauer || "")), el("li", null, "① Leitfrage"), el("li", null, "② Wissen"),
      el("li", null, "③ Aufgaben"), el("li", null, "④ Merken")));

    ziel.append(el("div", { class: "herold-szene" },
      el("img", { class: "herold", src: "img/wiki/herold-portraet.jpg", alt: "Herold im Wappenrock der Grafen von Nassau-Vianden, Buchmalerei um 1490", width: "96", height: "153" }),
      el("div", { class: "sprechblase", role: "note", "aria-label": "Leitfrage" },
        el("strong", { class: "blasen-titel" }, "Der Herold fragt:"), t(s.leitfrage))));

    if (s.status === "geplant" || !s.bloecke) {
      ziel.append(el("div", { class: "blatt" },
        el("h3", null, "Diese Station ist noch in Arbeit."),
        el("p", null, "Hier entstehen bald Infotexte, Bilder und Aufgaben.")));
    } else {
      ziel.append(el("h2", null, "Wissen"));
      s.bloecke.forEach(b => {
        if (b.art === "zeitstrahl") { ziel.append(zeitstrahl()); return; }
        if (b.art === "konfigurator") {
          ziel.append(el("p", null, t(b.text)), window.WW.wappenKarte());
          return;
        }
        const blatt = el("article", { class: "blatt initiale" });
        if (b.titel) blatt.append(el("h3", null, b.titel));
        if (b.text) {
          // Absätze: im Text durch Leerzeile ("\n\n") getrennt
          const absaetze = t(b.text).split(/\n\n+/);
          blatt.append(...absaetze.map(p => el("p", null, p)));
        }
        if (b.liste) blatt.append(el("ul", null, (window.WW.istEinfach() && b.liste.g ? b.liste.g : b.liste.m).map(x => el("li", null, x))));
        if (b.grafik) { const g = window.Grafiken.erzeuge(b.grafik); if (g) blatt.append(g); }
        if (b.bild) blatt.append(bildBlock(b.bild));
        ziel.append(blatt);
      });

      ziel.append(window.Grafiken.zier());
      ziel.append(el("h2", null, "Aufgaben"));
      s.aufgaben.forEach((a, i) => ziel.append(window.Aufgaben.erzeuge(s.id, a, i + 1)));

      if (s.merke) {
        const liste = (window.WW.istEinfach() && s.merke.g) ? s.merke.g : s.merke.m;
        ziel.append(el("aside", { class: "merke" },
          el("img", { class: "herold-mini", src: "img/wiki/herold-portraet.jpg", alt: "", width: "58", height: "93" }),
          el("h3", null, "Das merke ich mir"),
          el("ul", null, liste.map(p => el("li", null, p)))));
      }
    }

    // Navigation zwischen den Stationen
    const vor = window.STATIONEN.find(x => x.nr === s.nr - 1);
    const nach = window.STATIONEN.find(x => x.nr === s.nr + 1);
    ziel.append(el("nav", { class: "stationsnav", "aria-label": "Stationen" },
      vor ? el("a", { class: "knopf", href: "station.html?nr=" + vor.nr }, "← Station " + vor.nr) : el("a", { class: "knopf", href: "index.html" }, "← Übersicht"),
      vor ? el("a", { class: "knopf leise", href: "index.html" }, "Übersicht") : null,
      nach ? el("a", { class: "knopf haupt", href: "station.html?nr=" + nach.nr }, "Station " + nach.nr + " →") : el("span")));
  }

  document.addEventListener("DOMContentLoaded", zeichne);
  document.addEventListener("ww:sprache", zeichne);
})();
