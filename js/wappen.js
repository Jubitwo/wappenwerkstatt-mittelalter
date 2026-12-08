/* =========================================================
   Wappenwerkstatt – Wappen-Zeichner (SVG), Farbregel, Blasonierung
   Genutzt von den Stationen und vom Wappenkonfigurator.

   Spezifikation (alle Felder optional):
   {
     schild: "dreieck" | "halbrund" | "spitz",
     teilung: Schlüssel aus TEILUNGEN,
     farben: [feld1, feld2],           // Schlüssel aus TINKTUREN
     figur: Schlüssel aus FIGUREN | null,
     figurFarbe: Schlüssel aus TINKTUREN (keine Pelze),
     anzahl: 1 | 2 | 3,
     oberwappen: true | false,
     helmzier: "keine" | "hoerner" | "flug" | "figur",
     wahlspruch: "Text"
   }
   ========================================================= */
(function () {
  "use strict";

  const TINKTUREN = {
    gold:     { name: "Gold",     adj: "golden",  art: "metall", hex: "#e2b323" },
    silber:   { name: "Silber",   adj: "silbern", art: "metall", hex: "#f3f1ea" },
    rot:      { name: "Rot",      adj: "rot",     art: "farbe",  hex: "#c0281e" },
    blau:     { name: "Blau",     adj: "blau",    art: "farbe",  hex: "#1f4f9a" },
    schwarz:  { name: "Schwarz",  adj: "schwarz", art: "farbe",  hex: "#1d1a17" },
    gruen:    { name: "Grün",     adj: "grün",    art: "farbe",  hex: "#2f7a3b" },
    hermelin: { name: "Hermelin", adj: null,      art: "pelz",   hex: "#f3f1ea" },
    feh:      { name: "Feh",      adj: null,      art: "pelz",   hex: "#1f4f9a" }
  };

  const SCHILDE = {
    dreieck:  { name: "Dreieckschild",  pfad: "M5 5H95V52C95 86 72 104 50 116 28 104 5 86 5 52Z" },
    halbrund: { name: "Halbrundschild", pfad: "M5 5H95V68A45 45 0 0 1 5 68Z" },
    spitz:    { name: "Spitzschild",    pfad: "M5 5H95V40C95 76 74 100 50 117 26 100 5 76 5 40Z" }
  };
  const SCHILD = SCHILDE.dreieck.pfad;

  // Teilungen (Fläche in Farbe 2) – „heroldsbild: true“ = Bild liegt AUF dem Feld
  const TEILUNGEN = {
    ohne:          { name: "ohne Teilung",   flaeche: "" },
    geteilt:       { name: "geteilt",        flaeche: "M0 55H100V130H0Z",                       wort: "Geteilt" },
    gespalten:     { name: "gespalten",      flaeche: "M50 0H100V130H50Z",                      wort: "Gespalten" },
    geviert:       { name: "geviert",        flaeche: "M50 0H100V55H50ZM0 55H50V130H0Z",        wort: "Geviert" },
    schraeg:       { name: "schräg geteilt", flaeche: "M0 0H100V120Z",                          wort: "Schräg geteilt" },
    balken:        { name: "Balken",         flaeche: "M0 40H100V70H0Z",                        heroldsbild: true, nomen: "Balken", genus: "m" },
    pfahl:         { name: "Pfahl",          flaeche: "M36 0H64V130H36Z",                       heroldsbild: true, nomen: "Pfahl", genus: "m" },
    schraegbalken: { name: "Schrägbalken",   flaeche: "M-10 8 10 -12 112 100 92 120Z",          heroldsbild: true, nomen: "Schrägbalken", genus: "m" },
    sparren:       { name: "Sparren",        flaeche: "M-5 100 50 42 105 100 105 124 50 66 -5 124Z", heroldsbild: true, nomen: "Sparren", genus: "m" },
    kreuz:         { name: "Kreuz",          flaeche: "M38 0H62V130H38ZM0 42H100V66H0Z",        heroldsbild: true, nomen: "Kreuz", genus: "n" }
  };

  // Rad: Speichen werden berechnet
  function radPfad() {
    let p = "M0 -19A19 19 0 1 1 0 19A19 19 0 1 1 0 -19ZM0 -14A14 14 0 1 0 0 14A14 14 0 1 0 0 -14Z";
    p += "M0 -5A5 5 0 1 1 0 5A5 5 0 1 1 0 -5Z";
    for (let i = 0; i < 6; i++) {
      const w = i * Math.PI / 3, c = Math.cos(w), s = Math.sin(w), b = 1.6;
      const pt = (r, d) => `${(c * r - s * d).toFixed(2)} ${(s * r + c * d).toFixed(2)}`;
      p += `M${pt(4.5, -b)}L${pt(14.5, -b)}L${pt(14.5, b)}L${pt(4.5, b)}Z`;
    }
    return p;
  }

  // Gemeine Figuren – eigene, vereinfachte Zeichnungen (Mittelpunkt 0/0, ca. 44 × 44)
  const FIGUREN = {
    stern:  { name: "Stern", plural: "Sterne", dativPlural: "Sternen", genus: "m", pfad: "M0 -20 5.9 -8.1 19 -6.2 9.5 3.1 11.8 16.2 0 10 -11.8 16.2 -9.5 3.1 -19 -6.2 -5.9 -8.1Z" },
    loewe:  { name: "Löwe", plural: "Löwen", dativPlural: "Löwen", genus: "m", pfad: "M-3.6 -20.7L-0.9 -19.8L1.8 -21.2L2.7 -18.0L5.4 -18.4L4.5 -15.3L7.7 -14.4L5.4 -11.7L7.7 -9.0L4.5 -7.7L6.3 -3.6L8.1 0.9L9.5 5.4L11.2 8.1L13.5 5.9L16.7 1.4L17.6 -3.6L16.2 -8.1L18.0 -11.2L21.2 -13.1L20.2 -9.5L22.9 -9.9L20.7 -6.3L19.8 -2.2L18.9 3.1L15.8 8.6L12.2 11.2L12.2 14.0L14.0 18.0L16.7 19.4L16.7 21.6L12.6 21.6L11.7 19.8L9.9 20.7L8.1 18.0L7.2 14.4L4.5 13.5L2.7 15.3L-0.9 18.0L-3.6 19.4L-2.7 21.6L-6.8 21.6L-7.7 19.8L-5.4 17.6L-2.7 14.4L-0.9 10.8L-2.7 5.4L-4.5 1.8L-8.1 2.2L-11.7 1.4L-14.4 2.7L-16.7 1.8L-15.3 0.0L-17.6 -1.4L-15.3 -2.2L-12.6 -1.8L-9.0 -3.1L-5.4 -3.1L-7.2 -6.3L-10.8 -8.1L-13.5 -10.8L-15.8 -9.9L-16.7 -12.2L-14.4 -14.0L-12.6 -12.6L-9.9 -11.7L-6.3 -9.5L-7.7 -11.2L-9.5 -12.2L-12.2 -12.2L-10.3 -14.0L-12.2 -15.3L-10.3 -17.1L-7.7 -18.4L-5.9 -20.2Z", auge: "M-7.7 -16.7A1.0 1.0 0 1 0 -7.7 -14.8A1.0 1.0 0 1 0 -7.7 -16.7Z" },
    adler:  { name: "Adler", plural: "Adler", dativPlural: "Adlern", genus: "m", pfad: "M0.0 -13.5L3.6 -11.7L4.5 -4.5L3.6 4.5L1.8 9.9L0.0 11.7L-1.8 9.9L-3.6 4.5L-4.5 -4.5L-3.6 -11.7ZM-4.0 -12.6L-6.8 -14.4L-9.5 -14.8L-11.7 -15.3L-14.4 -16.7L-11.2 -17.6L-9.5 -19.4L-6.8 -20.2L-3.6 -19.4L-1.4 -16.2L-2.7 -11.7ZM3.6 -10.8L6.3 -14.4L9.9 -18.0L14.4 -20.7L18.9 -21.6L21.2 -19.4L22.1 -14.4L18.9 -13.5L22.1 -9.0L18.0 -8.1L21.2 -3.6L16.2 -3.6L18.4 1.4L12.6 -0.5L13.5 4.5L8.1 1.4L4.5 -0.9ZM-4.5 -0.9L-8.1 1.4L-13.5 4.5L-12.6 -0.5L-18.4 1.4L-16.2 -3.6L-21.2 -3.6L-18.0 -8.1L-22.1 -9.0L-18.9 -13.5L-22.1 -14.4L-21.2 -19.4L-18.9 -21.6L-14.4 -20.7L-9.9 -18.0L-6.3 -14.4L-3.6 -10.8ZM1.8 9.0L5.9 18.0L3.1 16.7L1.8 20.7L0.0 17.6L-1.8 20.7L-3.1 16.7L-5.9 18.0L-1.8 9.0ZM2.2 6.3L5.9 9.5L7.7 13.5L10.3 14.4L8.1 15.3L7.2 14.0L6.3 15.8L5.0 13.5L3.1 9.9L1.4 8.1ZM-1.4 8.1L-3.1 9.9L-5.0 13.5L-6.3 15.8L-7.2 14.0L-8.1 15.3L-10.3 14.4L-7.7 13.5L-5.9 9.5L-2.2 6.3Z", auge: "M-7.2 -18.5A1.0 1.0 0 1 0 -7.2 -16.6A1.0 1.0 0 1 0 -7.2 -18.5Z" },
    lilie:  { name: "Lilie", plural: "Lilien", dativPlural: "Lilien", genus: "f", pfad:
      "M0 -22C7 -13 7 -4 3 4H-3C-7 -4 -7 -13 0 -22ZM-3 4C-6 -6 -18 -10 -19 -3C-20 3 -14 6 -11 2C-10 8 -6 9 -3 8ZM3 4C6 -6 18 -10 19 -3C20 3 14 6 11 2C10 8 6 9 3 8ZM-12 6H12V11H-12ZM-3 11L-6 21H6L3 11Z" },
    rose:   { name: "Rose", plural: "Rosen", dativPlural: "Rosen", genus: "f", pfad: "M0 -19C7 -19 9 -12 6 -7C11 -11 18 -8 17 -1C16 5 9 6 6 4C10 9 7 17 0 17C-7 17 -10 9 -6 4C-9 6 -16 5 -17 -1C-18 -8 -11 -11 -6 -7C-9 -12 -7 -19 0 -19ZM0 -5A5 5 0 1 0 0 5A5 5 0 1 0 0 -5Z" },
    baum:   { name: "Baum", plural: "Bäume", dativPlural: "Bäumen", genus: "m", pfad: "M-3 21V6H3V21ZM0 -21A12 12 0 0 1 11 -12A9 9 0 0 1 13 4A10 10 0 0 1 0 9A10 10 0 0 1 -13 4A9 9 0 0 1 -11 -12A12 12 0 0 1 0 -21Z" },
    turm:   { name: "Turm", plural: "Türme", dativPlural: "Türmen", genus: "m", pfad: "M-14 20V-8H-17V-20H-11V-15H-5V-20H5V-15H11V-20H17V-8H14V20H5V8A5 5 0 0 0 -5 8V20Z" },
    schluessel: { name: "Schlüssel", plural: "Schlüssel", dativPlural: "Schlüsseln", genus: "m", pfad: "M-3 -12H3V8H10V13H3V16H8V21H-3ZM0 -26A8 8 0 1 1 0 -10A8 8 0 1 1 0 -26ZM0 -22A4 4 0 1 0 0 -14A4 4 0 1 0 0 -22Z" },
    schwert:{ name: "Schwert", plural: "Schwerter", dativPlural: "Schwertern", genus: "n", pfad: "M-2.5 -16L0 -23L2.5 -16V7H-2.5ZM-11 7H11V11H-11ZM-2 11H2V18H-2ZM0 17A3.5 3.5 0 1 1 0 24A3.5 3.5 0 1 1 0 17Z" },
    rad:    { name: "Rad", plural: "Räder", dativPlural: "Rädern", genus: "n", pfad: radPfad() },
    krone:  { name: "Krone", plural: "Kronen", dativPlural: "Kronen", genus: "f", pfad: "M-19 12H19V6L22 -12L12 -2L6 -16L0 -4L-6 -16L-12 -2L-22 -12L-19 6ZM-19 14H19V19H-19Z" },
    mond:   { name: "Halbmond", plural: "Halbmonde", dativPlural: "Halbmonden", genus: "m", pfad: "M-17 -6A18 18 0 1 0 17 -6A15 15 0 1 1 -17 -6Z" },
    kreuz:  { name: "Tatzenkreuz", plural: "Tatzenkreuze", dativPlural: "Tatzenkreuzen", genus: "n", pfad: "M-4 -19H4L6 -6L19 -4V4L6 6L4 19H-4L-6 6L-19 4V-4L-6 -6Z" },
    fisch:  { name: "Fisch", plural: "Fische", dativPlural: "Fischen", genus: "m", pfad: "M-20 0C-12 -11 7 -11 13 0C7 11 -12 11 -20 0ZM13 0L22 -9V9ZM-12 -3A2 2 0 1 0 -12 1A2 2 0 1 0 -12 -3Z" },
    herz:   { name: "Herz", plural: "Herzen", dativPlural: "Herzen", genus: "n", pfad: "M0 17C-25 1 -13 -19 0 -7C13 -19 25 1 0 17Z" },
    baer:   { name: "Bär", plural: "Bären", dativPlural: "Bären", genus: "m", pfad: "M-20.7 -2.7L-19.8 -5.4L-17.1 -7.2L-16.7 -9.9L-14.4 -11.2L-13.1 -8.6L-9.0 -9.5L-2.7 -11.2L4.5 -10.3L11.7 -8.6L17.1 -5.0L19.8 -1.4L19.8 3.6L18.0 6.3L18.0 11.7L18.9 14.0L14.4 14.0L14.4 8.1L11.7 6.3L9.9 11.7L10.8 14.0L6.3 14.0L6.3 7.2L-4.5 7.2L-6.3 11.7L-5.4 14.0L-9.9 14.0L-9.9 8.1L-11.7 11.7L-10.8 14.0L-15.3 14.0L-14.4 6.3L-15.3 1.8L-18.0 0.0L-20.2 -0.9Z", auge: "M-17.1 -5.9A0.9 0.9 0 1 0 -17.1 -4.0A0.9 0.9 0 1 0 -17.1 -5.9Z" },
    pferd:  { name: "Pferd", plural: "Pferde", dativPlural: "Pferden", genus: "n", pfad: "M-22.1 -9.0L-21.6 -12.2L-18.9 -16.2L-17.1 -19.8L-16.7 -22.5L-14.8 -20.2L-12.6 -19.8L-9.9 -17.1L-7.7 -12.6L-5.4 -8.1L-1.8 -5.9L9.9 -5.9L14.8 -5.0L17.6 -5.4L20.2 -3.6L21.6 0.0L21.6 5.4L20.2 9.9L18.9 5.4L18.0 0.9L16.7 -1.4L15.8 3.6L14.8 13.5L16.7 18.4L13.5 18.4L12.2 13.5L10.8 4.5L8.6 5.4L9.5 13.5L10.3 18.4L7.2 18.4L5.9 13.5L4.5 4.0L-4.5 4.0L-6.3 13.5L-4.5 18.4L-7.7 18.4L-9.0 13.5L-9.0 5.0L-10.8 5.4L-11.7 13.5L-9.9 18.4L-13.1 18.4L-14.4 13.5L-13.5 1.8L-12.6 -2.7L-14.0 -6.3L-16.7 -7.7L-19.8 -7.2Z", auge: "M-17.1 -15.8A0.9 0.9 0 1 0 -17.1 -13.9A0.9 0.9 0 1 0 -17.1 -15.8Z" },
    hirschstange: { name: "Hirschstange", plural: "Hirschstangen", dativPlural: "Hirschstangen", genus: "f", linie: true, pfad: "M-3 22C-4 10-6 0-2-8C1-14 6-19 12-23M-4 9L-13 4M-4-1L-13-8M-1-9L-6-18M7-20L10-27" },
    hammer: { name: "Hammer", plural: "Hämmer", dativPlural: "Hämmern", genus: "m", pfad: "M-15.3 -20.7L15.3 -20.7L15.3 -8.1L-15.3 -8.1ZM-2.7 -8.1L2.7 -8.1L2.7 21.6L-2.7 21.6Z" },
    ring:   { name: "Ring", plural: "Ringe", dativPlural: "Ringen", genus: "m", pfad: "M0 -17A17 17 0 1 1 0 17A17 17 0 1 1 0 -17ZM0 -10A10 10 0 1 0 0 10A10 10 0 1 0 0 -10Z" }
  };

  Object.keys(FIGUREN).forEach(k => { FIGUREN[k].key = k; });

  const HELMZIER = {
    keine:   { name: "keine" },
    hoerner: { name: "Büffelhörner" },
    flug:    { name: "Flug (Flügel)" },
    figur:   { name: "Schildfigur" }
  };

  let zaehler = 0;

  // ---------- Hilfen ----------
  function art(t) { return (TINKTUREN[t] || {}).art; }
  function fuellung(t, id) {
    const k = TINKTUREN[t] || TINKTUREN.silber;
    return k.art === "pelz" ? `url(#${id}-${t})` : k.hex;
  }
  function pelzMuster(id) {
    let herm = `<pattern id="${id}-hermelin" width="25" height="30" patternUnits="userSpaceOnUse"><rect width="25" height="30" fill="#f3f1ea"/>` +
      `<path d="M12.5 8L16 22L12.5 19L9 22Z" fill="#1d1a17"/><circle cx="9" cy="8" r="2" fill="#1d1a17"/><circle cx="16" cy="8" r="2" fill="#1d1a17"/><circle cx="12.5" cy="4.5" r="2" fill="#1d1a17"/></pattern>`;
    let feh = `<pattern id="${id}-feh" width="25" height="44" patternUnits="userSpaceOnUse"><rect width="25" height="44" fill="#f3f1ea"/>` +
      `<path d="M0 22V10Q0 0 12.5 0Q25 0 25 10V22Z" fill="#1f4f9a"/><path d="M-12.5 44V32Q-12.5 22 0 22Q12.5 22 12.5 32V44Z" fill="#1f4f9a"/><path d="M12.5 44V32Q12.5 22 25 22Q37.5 22 37.5 32V44Z" fill="#1f4f9a"/></pattern>`;
    return herm + feh;
  }

  // Positionen und Größe der Figuren je nach Anzahl und Teilung
  function positionen(spec) {
    const n = Math.max(1, Math.min(3, spec.anzahl || 1));
    const sparren = spec.teilung === "sparren";
    const leer = !spec.teilung || spec.teilung === "ohne";
    if (n === 1) return [{ x: 50, y: sparren ? 27 : 55, s: leer ? 1.3 : 0.9 }];
    if (n === 2) return sparren ? [{ x: 28, y: 27, s: 0.62 }, { x: 72, y: 27, s: 0.62 }] : [{ x: 30, y: 52, s: 0.72 }, { x: 70, y: 52, s: 0.72 }];
    return sparren
      ? [{ x: 25, y: 26, s: 0.55 }, { x: 75, y: 26, s: 0.55 }, { x: 50, y: 93, s: 0.55 }]
      : [{ x: 29, y: 30, s: 0.62 }, { x: 71, y: 30, s: 0.62 }, { x: 50, y: 80, s: 0.62 }];
  }

  // Welche Tinktur liegt an einem Punkt des Schildes?
  function tinkturAn(spec, x, y) {
    const f = spec.farben || ["silber", "rot"];
    const t = spec.teilung || "ohne";
    const zwei = {
      ohne: false,
      geteilt: y >= 55,
      gespalten: x >= 50,
      geviert: (x >= 50) !== (y >= 55),
      schraeg: y < 1.2 * x,
      balken: y >= 40 && y <= 70,
      pfahl: x >= 36 && x <= 64,
      schraegbalken: Math.abs(y - 1.1 * x + 1) < 15,
      sparren: y >= 42 + Math.abs(x - 50) * 1.055 && y <= 66 + Math.abs(x - 50) * 1.055,
      kreuz: (x >= 38 && x <= 62) || (y >= 42 && y <= 66)
    }[t];
    return zwei ? f[1] : f[0];
  }


  // Eine Figur zeichnen (Fläche mit Umriss, oder Linie; Augen als Punkte)
  function figurMarkup(fig, x, y, sk, farbe) {
    const hex = (TINKTUREN[farbe] || TINKTUREN.gold).hex;
    // Historische Vorlage (Wikimedia Commons), falls vorhanden
    const hist = window.FIGUREN_HIST && window.FIGUREN_HIST[fig.key];
    if (hist) {
      const linie = farbe === "schwarz" ? "#9a958c" : "#1d1a17";
      const akzent = farbe === "rot" ? TINKTUREN.gold.hex : TINKTUREN.rot.hex;
      const skH = (sk / (fig.skala || 1)) * 1.08;
      const u = "u" + (++zaehler);  // eindeutige IDs je Figur
      return `<g transform="translate(${x} ${y}) scale(${skH.toFixed(3)})">` +
        hist.replace(/(id="|url\(#|href="#)f/g, "$1" + u + "f").replace(/FARBE/g, hex).replace(/LINIE/g, linie).replace(/AKZENT/g, akzent) + "</g>";
    }
    const t = `translate(${x} ${y}) scale(${sk})`;
    if (fig.linie) {
      return `<g transform="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${fig.pfad}" stroke="#1d1a17" stroke-width="7.5"/><path d="${fig.pfad}" stroke="${hex}" stroke-width="5"/></g>`;
    }
    let m = `<g transform="${t}"><path d="${fig.pfad}" fill="${hex}" fill-rule="${fig.auge ? "nonzero" : "evenodd"}" stroke="#1d1a17" stroke-width="${(1.2 / sk).toFixed(2)}" stroke-linejoin="round"/>`;
    if (fig.auge) m += `<path d="${fig.auge}" fill="${farbe === "schwarz" ? "#f3f1ea" : "#1d1a17"}"/>`;
    return m + "</g>";
  }

  // ---------- Schild zeichnen ----------
  function schildInhalt(spec, id) {
    const f = spec.farben || ["silber", "rot"];
    const teil = TEILUNGEN[spec.teilung || "ohne"] || TEILUNGEN.ohne;
    const pfad = (SCHILDE[spec.schild] || SCHILDE.dreieck).pfad;
    let s = `<defs><clipPath id="${id}"><path d="${pfad}"/></clipPath>${pelzMuster(id)}</defs>`;
    s += `<g clip-path="url(#${id})"><rect x="-5" y="-5" width="110" height="135" fill="${fuellung(f[0], id)}"/>`;
    if (teil.flaeche) s += `<path d="${teil.flaeche}" fill="${fuellung(f[1], id)}"/>`;
    const fig = FIGUREN[spec.figur];
    if (fig) {
      positionen(spec).forEach(p => {
        s += figurMarkup(fig, p.x, p.y, (spec.figurGroesse || p.s) * (fig.skala || 1), spec.figurFarbe || "gold");
      });
    }
    s += `</g><path d="${pfad}" fill="none" stroke="#1d1a17" stroke-width="2.5"/>`;
    return s;
  }

  function svg(spec, opt) {
    spec = spec || {};
    opt = opt || {};
    const id = "ws" + (++zaehler);
    const groesse = opt.groesse || 120;
    const titel = opt.titel ? `<title>${opt.titel}</title>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="${(groesse * 100 / 120).toFixed(0)}" height="${groesse}" role="img"${opt.titel ? ` aria-label="${opt.titel}"` : ""}>${titel}${schildInhalt(spec, id)}</svg>`;
  }

  // ---------- Vollwappen mit Helm, Helmdecke, Helmzier, Wahlspruch ----------
  function deckenFarben(spec) {
    const benutzt = [spec.farben && spec.farben[0], spec.teilung && spec.teilung !== "ohne" ? spec.farben[1] : null, spec.figur ? spec.figurFarbe : null].filter(Boolean);
    const farbe = benutzt.find(t => art(t) === "farbe") || "rot";
    const metall = benutzt.find(t => art(t) === "metall") || "silber";
    return { farbe, metall };
  }

  function escapeXml(s) { return String(s || "").replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c])); }

  function vollSvg(spec, opt) {
    spec = spec || {};
    opt = opt || {};
    const id = "wv" + (++zaehler);
    const mitOber = !!spec.oberwappen;
    const motto = (spec.wahlspruch || "").trim();
    const oben = mitOber ? 120 : 10;
    const hoehe = oben + 125 + (motto ? 40 : 0) + 10;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 ${hoehe}" width="${opt.breite || 200}" role="img" aria-label="${escapeXml(opt.titel || "Wappen")}">`;
    if (mitOber) {
      const { farbe, metall } = deckenFarben(spec);
      const F = TINKTUREN[farbe].hex, M = TINKTUREN[metall].hex;
      // Helmdecke: außen Farbe, innen Metall
      s += `<path d="M78 92C44 100 24 136 30 190C40 172 50 168 58 176C52 152 62 128 84 112Z" fill="${F}" stroke="#1d1a17" stroke-width="1.5"/>`;
      s += `<path d="M66 120C52 134 46 152 50 172C54 160 60 156 66 160C62 146 66 132 78 122Z" fill="${M}" stroke="#1d1a17" stroke-width="1"/>`;
      s += `<path d="M122 92C156 100 176 136 170 190C160 172 150 168 142 176C148 152 138 128 116 112Z" fill="${F}" stroke="#1d1a17" stroke-width="1.5"/>`;
      s += `<path d="M134 120C148 134 154 152 150 172C146 160 140 156 134 160C138 146 134 132 122 122Z" fill="${M}" stroke="#1d1a17" stroke-width="1"/>`;
      // Helmzier
      const zier = spec.helmzier || "keine";
      if (zier === "hoerner") {
        s += `<path d="M84 66C64 50 58 24 66 6C74 26 84 42 96 56Z" fill="${F}" stroke="#1d1a17" stroke-width="1.5"/>`;
        s += `<path d="M116 66C136 50 142 24 134 6C126 26 116 42 104 56Z" fill="${M}" stroke="#1d1a17" stroke-width="1.5"/>`;
      } else if (zier === "flug") {
        s += `<path d="M96 62C80 56 62 40 58 12C66 18 70 16 74 22C76 16 80 16 84 22C86 18 92 20 94 28Z" fill="${F}" stroke="#1d1a17" stroke-width="1.5"/>`;
        s += `<path d="M104 62C120 56 138 40 142 12C134 18 130 16 126 22C124 16 120 16 116 22C114 18 108 20 106 28Z" fill="${M}" stroke="#1d1a17" stroke-width="1.5"/>`;
      } else if (zier === "figur" && FIGUREN[spec.figur]) {
        s += figurMarkup(FIGUREN[spec.figur], 100, 36, 1, spec.figurFarbe || "gold");
      }
      // Wulst und Topfhelm
      s += `<path d="M72 70H128V122C118 130 82 130 72 122Z" fill="#9aa3ab" stroke="#1d1a17" stroke-width="2"/>`;
      s += `<path d="M76 96H124" stroke="#1d1a17" stroke-width="4"/><path d="M100 70V126" stroke="#1d1a17" stroke-width="1.5"/>`;
      s += `<path d="M70 66C82 60 118 60 130 66V72C118 66 82 66 70 72Z" fill="${F}" stroke="#1d1a17" stroke-width="1.2"/>`;
    }
    s += `<g transform="translate(40 ${oben}) scale(1.2)">${schildInhalt(spec, id)}</g>`;
    if (motto) {
      const y = oben + 150;
      s += `<path d="M14 ${y}H186L178 ${y + 14}L186 ${y + 28}H14L22 ${y + 14}Z" fill="#f3ead2" stroke="#1d1a17" stroke-width="1.5"/>`;
      s += `<text x="100" y="${y + 19}" text-anchor="middle" font-family="Palatino, Georgia, serif" font-size="13" font-style="italic" fill="#1d1a17">${escapeXml(motto)}</text>`;
    }
    s += `</svg>`;
    return s;
  }

  // ---------- Farbregel ----------
  // liefert Liste von Hinweisen (leer = alles regelgerecht)
  function farbregel(spec) {
    const f = spec.farben || [];
    const teil = TEILUNGEN[spec.teilung || "ohne"] || {};
    const hinweise = [];
    const kollision = (a, b) => art(a) && art(a) === art(b) && art(a) !== "pelz";
    if (spec.teilung && spec.teilung !== "ohne" && f[0] === f[1]) {
      hinweise.push(`Beide Felder sind ${TINKTUREN[f[0]].name} – die ${teil.heroldsbild ? teil.nomen : "Teilung"} ist so nicht zu sehen.`);
    } else if (teil.heroldsbild && kollision(f[0], f[1])) {
      hinweise.push(`${teil.nomen} (${TINKTUREN[f[1]].name}) liegt auf ${TINKTUREN[f[0]].name}: ${art(f[0]) === "metall" ? "Metall auf Metall" : "Farbe auf Farbe"}.`);
    }
    if (spec.figur && FIGUREN[spec.figur]) {
      const unter = new Set();
      const pos = positionen(spec);
      const geteilt = spec.teilung && spec.teilung !== "ohne" && !teil.heroldsbild;
      if (geteilt && pos.length === 1) {
        // Eine Figur über einer Teilung ist erlaubt, solange sie sich von mindestens einem Feld abhebt
        if (kollision(f[0], spec.figurFarbe) && kollision(f[1], spec.figurFarbe)) unter.add(f[0]);
      } else pos.forEach(p => unter.add(tinkturAn(spec, p.x, p.y)));
      unter.forEach(u => {
        if (kollision(u, spec.figurFarbe)) {
          hinweise.push(`${FIGUREN[spec.figur].name} (${TINKTUREN[spec.figurFarbe].name}) liegt auf ${TINKTUREN[u].name}: ${art(u) === "metall" ? "Metall auf Metall" : "Farbe auf Farbe"}.`);
        }
      });
    }
    return hinweise;
  }

  function benutzteTinkturen(spec) {
    const s = new Set([spec.farben && spec.farben[0]]);
    if (spec.teilung && spec.teilung !== "ohne") s.add(spec.farben[1]);
    if (spec.figur) s.add(spec.figurFarbe);
    s.delete(undefined);
    return [...s];
  }

  // ---------- Blasonierung (Beschreibung in Worten) ----------
  const ENDUNG = { m: "er", f: "e", n: "es" };
  const ARTIKEL = { m: "ein", f: "eine", n: "ein" };
  const ZAHL = { 2: "zwei", 3: "drei" };

  function figurText(spec) {
    const fig = FIGUREN[spec.figur];
    if (!fig) return "";
    const adj = TINKTUREN[spec.figurFarbe || "gold"].adj;
    const n = spec.anzahl || 1;
    if (n === 1) return `${ARTIKEL[fig.genus]} ${adj}${ENDUNG[fig.genus]} ${fig.name}`;
    return `${ZAHL[n]} ${adj}e ${fig.plural}${n === 3 ? " (2:1 gestellt)" : ""}`;
  }

  // Figur im Dativ, z. B. „einem goldenen Stern“, „drei goldenen Löwen“
  function figurTextDativ(spec) {
    const fig = FIGUREN[spec.figur];
    if (!fig) return "";
    const adj = TINKTUREN[spec.figurFarbe || "gold"].adj;
    const n = spec.anzahl || 1;
    if (n === 1) return `${fig.genus === "f" ? "einer" : "einem"} ${adj}en ${fig.name}`;
    return `${ZAHL[n]} ${adj}en ${fig.dativPlural}${n === 3 ? " (2:1 gestellt)" : ""}`;
  }

  // einfach = Einfache Sprache (ohne Fachwörter wie „belegt“ und „begleitet“)
  function blasonierung(spec, einfach) {
    spec = spec || {};
    const f = spec.farben || ["silber", "rot"];
    const T0 = TINKTUREN[f[0]], T1 = TINKTUREN[f[1]];
    const teil = TEILUNGEN[spec.teilung || "ohne"] || TEILUNGEN.ohne;
    const fig = figurText(spec);
    let satz;
    if (!spec.teilung || spec.teilung === "ohne") {
      satz = fig ? `In ${T0.name} ${fig}.` : `${T0.name}, ohne Bild.`;
    } else if (teil.heroldsbild) {
      const band = T1.adj ? `${ARTIKEL[teil.genus]} ${T1.adj}${ENDUNG[teil.genus]} ${teil.nomen}` : `${ARTIKEL[teil.genus]} ${teil.nomen} aus ${T1.name}`;
      let zusatz = "";
      if (fig) {
        if (einfach) zusatz = `, dazu ${fig}`;
        else {
          const aufBand = positionen(spec).every(p => tinkturAn(spec, p.x, p.y) === f[1]);
          zusatz = aufBand ? `, belegt mit ${figurTextDativ(spec)}` : `, begleitet von ${figurTextDativ(spec)}`;
        }
      }
      satz = `In ${T0.name} ${band}${zusatz}.`;
    } else {
      satz = `${teil.wort} von ${T0.name} und ${T1.name}${fig ? `, darauf ${fig}` : ""}.`;
    }
    if (spec.oberwappen) {
      const { farbe, metall } = deckenFarben(spec);
      const dk = `${TINKTUREN[farbe].adj}-${TINKTUREN[metall].adj}en`;
      const zier = {
        keine: "",
        hoerner: ` zwei Büffelhörner in ${TINKTUREN[farbe].name} und ${TINKTUREN[metall].name}`,
        flug: ` ein offener Flug in ${TINKTUREN[farbe].name} und ${TINKTUREN[metall].name}`,
        figur: FIGUREN[spec.figur] ? ` ${figurText(Object.assign({}, spec, { anzahl: 1 }))}` : ""
      }[spec.helmzier || "keine"];
      satz += zier ? ` Auf dem Helm mit ${dk} Decken${zier}.` : ` Auf dem Schild ein Helm mit ${dk} Decken.`;
    }
    if ((spec.wahlspruch || "").trim()) satz += ` Wahlspruch: „${spec.wahlspruch.trim()}“.`;
    return satz;
  }

  window.WAPPEN = {
    TINKTUREN, SCHILDE, SCHILD, TEILUNGEN, FIGUREN, HELMZIER,
    svg, vollSvg, farbregel, blasonierung, benutzteTinkturen
  };
})();
