/* =========================================================
   Wappenwerkstatt – eigene Grafiken (selbst gezeichnet, SVG/HTML)
   Aufruf: Grafiken.erzeuge("burg") oder Grafiken.erzeuge({ wappen: {...} })
   ========================================================= */
(function () {
  "use strict";
  const T = "var(--tinte)";

  function marke(nr, x, y) {
    return `<g class="marke"><circle cx="${x}" cy="${y}" r="18" fill="#a8281e" stroke="#fff" stroke-width="3"/>` +
      `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="21" font-weight="bold" fill="#fff">${nr}</text></g>`;
  }
  function svgEl(viewBox, inhalt, label, klasse) {
    const d = document.createElement("div");
    d.className = "grafik" + (klasse ? " " + klasse : "");
    d.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${label}">${inhalt}</svg>`;
    return d;
  }
  function zinnen(x, y, breite, hoehe, fill) {
    let s = "";
    for (let i = x; i < x + breite - 4; i += 16) s += `<rect x="${i}" y="${y - hoehe}" width="9" height="${hoehe}" fill="${fill}" stroke="#4a3a28" stroke-width="1.2"/>`;
    return s;
  }

  const G = {};

  // ---------- Ständepyramide (Modell) ----------
  G.staendepyramide = function () {
    const xl = y => 300 - (y - 30) * 0.7576, xr = y => 300 + (y - 30) * 0.7576;
    const schicht = (y1, y2, farbe, z1, z2) => {
      const p = `${xl(y1)},${y1} ${xr(y1)},${y1} ${xr(y2)},${y2} ${xl(y2)},${y2}`;
      const ym = (y1 + y2) / 2;
      return `<polygon points="${p}" fill="${farbe}" stroke="#2b2118" stroke-width="2"/>` +
        `<text x="300" y="${z2 ? ym - 4 : ym + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#fff">${z1}</text>` +
        (z2 ? `<text x="300" y="${ym + 16}" text-anchor="middle" font-size="14" fill="#fff">${z2}</text>` : "");
    };
    let s = `<polygon points="300,30 ${xl(110)},110 ${xr(110)},110" fill="#c99a1e" stroke="#2b2118" stroke-width="2"/>` +
      `<text x="300" y="96" text-anchor="middle" font-size="16" font-weight="bold" fill="#2b2118">König</text>`;
    s += schicht(110, 190, "#a8281e", "Fürsten", "Herzöge, Grafen – Bischöfe, Äbte");
    s += schicht(190, 270, "#1f4f8f", "Ritter und niedere Geistliche", "z. B. Dienstleute, Pfarrer, Mönche");
    s += schicht(270, 360, "#2f6b3a", "Bauern", "freie und unfreie (hörige) Bauern");
    s += `<text x="300" y="388" text-anchor="middle" font-size="13" font-style="italic" fill="${T}">Vereinfachtes Modell aus heutiger Zeit – nicht aus dem Mittelalter</text>`;
    return svgEl("0 0 600 400", s, "Ständepyramide: oben der König, darunter Fürsten, darunter Ritter und niedere Geistliche, unten die Bauern. Vereinfachtes Modell.");
  };

  // ---------- Lehnspyramide ----------
  let pfZaehler = 0;
  G.lehnspyramide = function () {
    const pfId = ++pfZaehler;
    const box = (y, w, farbe, z1, z2) =>
      `<rect x="${300 - w / 2}" y="${y}" width="${w}" height="56" rx="6" fill="${farbe}" stroke="#2b2118" stroke-width="2"/>` +
      `<text x="300" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff">${z1}</text>` +
      `<text x="300" y="${y + 44}" text-anchor="middle" font-size="13" fill="#fff">${z2}</text>`;
    let s = `<defs><marker id="pf${pfId}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${T}"/></marker></defs>`;
    s += box(10, 180, "#c99a1e", "König", "oberster Lehnsherr");
    s += box(100, 300, "#a8281e", "Kronvasallen", "Herzöge, Grafen, Bischöfe, Äbte");
    s += box(190, 380, "#1f4f8f", "Untervasallen", "Ritter und Dienstleute (Ministeriale)");
    s += box(280, 470, "#2f6b3a", "Bauern", "hängen vom Grundherrn ab – keine Vasallen");
    // Pfeile
    [[66, 100], [156, 190], [246, 280]].forEach(([a, b]) => {
      s += `<line x1="90" y1="${a + 2}" x2="90" y2="${b - 4}" stroke="${T}" stroke-width="2.5" marker-end="url(#pf${pfId})"/>`;
      s += `<line x1="510" y1="${b - 2}" x2="510" y2="${a + 4}" stroke="${T}" stroke-width="2.5" marker-end="url(#pf${pfId})"/>`;
    });
    s += `<text x="20" y="160" font-size="13" fill="${T}" transform="rotate(-90 20 160)" text-anchor="middle">gibt Land (Lehen) und Schutz ↓</text>`;
    s += `<text x="585" y="160" font-size="13" fill="${T}" transform="rotate(90 585 160)" text-anchor="middle">↑ schuldet Treue, Rat und Kriegsdienst</text>`;
    return svgEl("0 0 600 345", s, "Lehnspyramide: Der König gibt Lehen an Kronvasallen, diese an Untervasallen. Nach oben schulden sie Treue, Rat und Kriegsdienst. Die Bauern hängen vom Grundherrn ab.");
  };

  // ---------- Dreifelderwirtschaft (Tabelle) ----------
  G.dreifelder = function () {
    const W = ["Wintergetreide", "Sommergetreide", "Brache"];
    const klasse = { Wintergetreide: "df-w", Sommergetreide: "df-s", Brache: "df-b" };
    const plan = [[0, 1, 2], [1, 2, 0], [2, 0, 1]]; // Feld x Jahr
    const t = document.createElement("div");
    t.className = "grafik";
    let h = `<table class="dreifelder"><caption>Dreifelderwirtschaft: Jedes Feld wechselt jedes Jahr.</caption><thead><tr><th></th><th>Jahr 1</th><th>Jahr 2</th><th>Jahr 3</th></tr></thead><tbody>`;
    ["Feld A", "Feld B", "Feld C"].forEach((f, i) => {
      h += `<tr><th>${f}</th>` + plan[i].map(k => `<td class="${klasse[W[k]]}">${W[k]}</td>`).join("") + "</tr>";
    });
    h += `</tbody></table><p class="hinweis">Wintergetreide (z. B. Roggen, Weizen) wird im Herbst gesät, Sommergetreide (z. B. Hafer, Gerste) im Frühjahr. Auf der Brache weidet das Vieh, der Boden erholt sich.</p>`;
    t.innerHTML = h;
    return t;
  };

  // ---------- Burg (Ansicht mit Nummern) ----------
  G.burg = function () {
    let s = "";
    s += `<rect width="640" height="380" fill="#dfe9ef" rx="8"/>`;
    s += `<path d="M0 380V300Q110 232 150 222L640 214V380Z" fill="#8f8458"/>`;
    s += `<path d="M150 222L170 270L195 216Z" fill="#5d5536"/>`; // Halsgraben
    // Bergfried (hinten)
    s += `<rect x="262" y="40" width="50" height="140" fill="#c9bb9a" stroke="#4a3a28" stroke-width="2"/>` + zinnen(262, 40, 50, 10, "#c9bb9a");
    s += `<rect x="281" y="92" width="12" height="20" fill="#3b2f22"/>`;
    s += `<path d="M287 112V178M281 118H293M281 128H293M281 138H293M281 148H293M281 158H293M281 168H293" stroke="#6b4f2a" stroke-width="2"/>`;
    // Palas
    s += `<rect x="418" y="92" width="150" height="80" fill="#d8cbab" stroke="#4a3a28" stroke-width="2"/>`;
    s += `<path d="M410 92L493 48L576 92Z" fill="#7a2e22" stroke="#4a3a28" stroke-width="2"/>`;
    [440, 475, 510, 545].forEach(x => { s += `<rect x="${x}" y="110" width="12" height="18" rx="5" fill="#3b2f22"/>`; });
    // Kapelle
    s += `<rect x="335" y="118" width="54" height="50" fill="#d8cbab" stroke="#4a3a28" stroke-width="2"/><path d="M330 118L362 92L394 118Z" fill="#7a2e22" stroke="#4a3a28" stroke-width="2"/><path d="M362 74V92M355 80H369" stroke="#4a3a28" stroke-width="3"/>`;
    // Brunnenhaus
    s += `<rect x="395" y="150" width="20" height="22" fill="#d8cbab" stroke="#4a3a28" stroke-width="1.5"/><path d="M391 150L405 138L419 150Z" fill="#7a2e22"/>`;
    // Stall / Wirtschaftsgebäude
    s += `<rect x="572" y="140" width="40" height="36" fill="#b89a6a" stroke="#4a3a28" stroke-width="2"/><path d="M568 140L592 122L616 140Z" fill="#6b4f2a"/>`;
    // Ringmauer
    s += `<rect x="198" y="172" width="420" height="44" fill="#cfc2a4" stroke="#4a3a28" stroke-width="2"/>` + zinnen(198, 172, 420, 10, "#cfc2a4");
    // Torhaus
    s += `<rect x="196" y="128" width="54" height="88" fill="#c9bb9a" stroke="#4a3a28" stroke-width="2"/>` + zinnen(196, 128, 54, 10, "#c9bb9a");
    s += `<path d="M211 216V190A12 12 0 0 1 235 190V216Z" fill="#3b2f22"/>`;
    s += `<path d="M211 216L168 222" stroke="#6b4f2a" stroke-width="5"/>`; // Zugbrücke
    // Nummern
    s += marke(1, 287, 22) + marke(2, 493, 30) + marke(3, 470, 198) + marke(4, 223, 104) + marke(5, 150, 262) + marke(6, 362, 60) + marke(7, 405, 124) + marke(8, 600, 104);
    return svgEl("0 0 640 380", s, "Zeichnung einer Höhenburg mit nummerierten Bauteilen 1 bis 8");
  };

  // ---------- Kloster (Grundriss mit Nummern) ----------
  G.kloster = function () {
    let s = `<rect width="600" height="420" fill="#efe6cf" rx="8"/>`;
    const haus = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f || "#d8cbab"}" stroke="#4a3a28" stroke-width="2"/>`;
    s += haus(120, 40, 320, 80, "#cdbd96") + `<path d="M440 40A40 40 0 0 1 440 120Z" fill="#cdbd96" stroke="#4a3a28" stroke-width="2"/>`;
    s += `<path d="M280 70V90M270 80H290" stroke="#4a3a28" stroke-width="3"/>`;
    s += haus(200, 120, 170, 150, "#d8cbab") + `<rect x="226" y="146" width="118" height="98" fill="#9cb98a" stroke="#4a3a28" stroke-width="1.5"/>`;
    s += haus(370, 120, 70, 150) + haus(200, 270, 240, 60) + haus(130, 120, 70, 70) + haus(50, 200, 120, 70);
    s += `<rect x="462" y="132" width="110" height="92" fill="#b7cf9c" stroke="#4a3a28" stroke-width="2"/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${472 + i * 25}" y="142" width="15" height="72" fill="#7fa060"/>`;
    s += haus(50, 320, 140, 70, "#c4a878") + haus(200, 350, 90, 40, "#c4a878");
    s += `<text x="300" y="412" text-anchor="middle" font-size="12" fill="#5a4a39" font-style="italic">Vereinfachter Grundriss eines Klosters (eigene Zeichnung), Blick von oben</text>`;
    s += marke(1, 200, 80) + marke(2, 285, 195) + marke(3, 405, 195) + marke(4, 320, 300) + marke(5, 165, 155) + marke(6, 517, 178) + marke(7, 110, 235) + marke(8, 120, 355);
    return svgEl("0 0 600 420", s, "Grundriss eines Klosters mit nummerierten Gebäuden 1 bis 8");
  };

  // ---------- Bestandteile eines Wappens ----------
  let wtZaehler = 0;
  G.wappenteile = function () {
    const W = window.WAPPEN;
    const wtId = "wt" + (++wtZaehler);
    let s = `<rect width="320" height="360" fill="#efe6cf" rx="8"/>`;
    // Helmdecke
    s += `<path d="M135 120C95 130 70 170 78 220C88 200 96 196 104 204C100 180 112 160 132 150Z" fill="#1f4f9a" stroke="#1d1a17" stroke-width="1.5"/>`;
    s += `<path d="M185 120C225 130 250 170 242 220C232 200 224 196 216 204C220 180 208 160 188 150Z" fill="#f3f1ea" stroke="#1d1a17" stroke-width="1.5"/>`;
    // Helmzier: zwei Hörner
    s += `<path d="M140 78C118 60 112 34 120 14C128 36 138 52 152 66Z" fill="#1f4f9a" stroke="#1d1a17" stroke-width="1.5"/>`;
    s += `<path d="M180 78C202 60 208 34 200 14C192 36 182 52 168 66Z" fill="#f3f1ea" stroke="#1d1a17" stroke-width="1.5"/>`;
    // Helm (Topfhelm)
    s += `<path d="M132 76H188V150C180 156 140 156 132 150Z" fill="#9aa3ab" stroke="#1d1a17" stroke-width="2"/><path d="M136 104H184" stroke="#1d1a17" stroke-width="4"/><path d="M160 76V150" stroke="#1d1a17" stroke-width="1.5"/>`;
    // Schild
    s += `<g transform="translate(100 150) scale(1.2)"><clipPath id="${wtId}"><path d="${W.SCHILD}"/></clipPath><g clip-path="url(#${wtId})"><rect width="100" height="130" fill="#1f4f9a"/><rect y="58" width="100" height="22" fill="#f3f1ea"/>` +
      `<path d="${W.FIGUREN.stern.pfad}" transform="translate(50 32)" fill="#e2b323" stroke="#1d1a17"/></g><path d="${W.SCHILD}" fill="none" stroke="#1d1a17" stroke-width="2.5"/></g>`;
    s += marke(1, 230, 30) + marke(2, 215, 100) + marke(3, 262, 200) + marke(4, 128, 284) + marke(5, 186, 233) + marke(6, 194, 184);
    return svgEl("0 0 320 360", s, "Wappen mit Helm und nummerierten Bestandteilen 1 bis 6", "schmal");
  };

  // ---------- Tinkturen ----------
  let tkZaehler = 0;
  G.tinkturen = function () {
    const W = window.WAPPEN;
    const tkId = ++tkZaehler;
    const d = document.createElement("div");
    d.className = "grafik tinkturen";
    const feld = (name, inhalt) => `<figure><svg viewBox="0 0 100 120" width="64" height="77" aria-hidden="true"><clipPath id="tk-${name}-${tkId}"><path d="${W.SCHILD}"/></clipPath><g clip-path="url(#tk-${name}-${tkId})">${inhalt}</g><path d="${W.SCHILD}" fill="none" stroke="#1d1a17" stroke-width="3"/></svg><figcaption>${name}</figcaption></figure>`;
    const voll = t => `<rect width="100" height="130" fill="${W.TINKTUREN[t].hex}"/>`;
    let hermelin = `<rect width="100" height="130" fill="#f3f1ea"/>`;
    [[25, 25], [75, 25], [50, 55], [25, 85], [75, 85]].forEach(([x, y]) => {
      hermelin += `<path d="M${x} ${y - 9}L${x + 4} ${y + 6}L${x} ${y + 3}L${x - 4} ${y + 6}Z" fill="#1d1a17"/><circle cx="${x - 4}" cy="${y - 9}" r="2" fill="#1d1a17"/><circle cx="${x + 4}" cy="${y - 9}" r="2" fill="#1d1a17"/><circle cx="${x}" cy="${y - 13}" r="2" fill="#1d1a17"/>`;
    });
    let feh = `<rect width="100" height="130" fill="#f3f1ea"/>`;
    for (let r = 0; r < 6; r++) for (let c = -1; c < 6; c++) {
      const x = c * 25 + (r % 2 ? 12.5 : 0), y = r * 22;
      feh += `<path d="M${x} ${y + 22}V${y + 10}Q${x} ${y} ${x + 12.5} ${y}Q${x + 25} ${y} ${x + 25} ${y + 10}V${y + 22}Z" fill="#1f4f9a"/>`;
    }
    d.innerHTML =
      `<div class="tk-gruppe"><h4>Metalle</h4>${feld("Gold", voll("gold"))}${feld("Silber", voll("silber"))}</div>` +
      `<div class="tk-gruppe"><h4>Farben</h4>${feld("Rot", voll("rot"))}${feld("Blau", voll("blau"))}${feld("Schwarz", voll("schwarz"))}${feld("Grün", voll("gruen"))}</div>` +
      `<div class="tk-gruppe"><h4>Pelzwerk</h4>${feld("Hermelin", hermelin)}${feld("Feh", feh)}</div>`;
    return d;
  };

  // ---------- Heroldsbilder (Beispiele) ----------
  G.heroldsbilder = function () {
    const W = window.WAPPEN;
    const d = document.createElement("div");
    d.className = "grafik wappenreihe";
    const bsp = [
      ["geteilt", ["rot", "silber"]], ["gespalten", ["blau", "gold"]], ["geviert", ["silber", "schwarz"]],
      ["schraeg", ["gruen", "silber"]], ["balken", ["rot", "silber"]], ["pfahl", ["blau", "silber"]],
      ["schraegbalken", ["gold", "blau"]], ["sparren", ["silber", "rot"]], ["kreuz", ["gold", "schwarz"]]
    ];
    d.innerHTML = bsp.map(([t, f]) => `<figure>${W.svg({ teilung: t, farben: f }, { groesse: 84, titel: W.TEILUNGEN[t].name })}<figcaption>${W.TEILUNGEN[t].name}</figcaption></figure>`).join("");
    return d;
  };

  // Zierleiste: gekreuzte Schwerter mit Rose (historische Vorlagen, sonst einfache Linie)
  let zierZaehler = 0;
  function zier() {
    const H = window.FIGUREN_HIST;
    const d = document.createElement("div");
    d.className = "zier-hist";
    d.setAttribute("aria-hidden", "true");
    if (!H || !H.schwert || !H.rose) { d.className = "zier"; return d; }
    let n = 0;
    const f = (k, farbe, t) => `<g transform="${t}">${H[k].replace(/(id="|url\(#|href="#)f/g, "$1z" + (++zierZaehler) + "-" + (++n) + "f").replace(/FARBE/g, farbe).replace(/LINIE/g, "#1d1a17").replace(/AKZENT/g, "#c0281e")}</g>`;
    d.innerHTML = `<svg viewBox="0 0 320 90" width="320" height="90">` +
      `<path d="M0 45H115M205 45H320" stroke="#8a6a3d" stroke-width="2.5"/><path d="M0 50H115M205 50H320" stroke="#8a6a3d" stroke-width="1" opacity=".6"/>` +
      f("schwert", "#e2b323", "translate(160 45) rotate(42) scale(1.9)") +
      f("schwert", "#e2b323", "translate(160 45) rotate(-42) scale(1.9)") +
      f("rose", "#c0281e", "translate(160 45) scale(.62)") + `</svg>`;
    return d;
  }

  window.Grafiken = {
    zier,
    erzeuge(spec) {
      if (!spec) return null;
      if (typeof spec === "object" && spec.wappen) {
        const d = document.createElement("div");
        d.className = "grafik wappen-einzeln";
        d.innerHTML = window.WAPPEN.svg(spec.wappen, { groesse: 150, titel: spec.titel || "Wappen" });
        return d;
      }
      const f = G[spec];
      return f ? f() : null;
    }
  };
})();
