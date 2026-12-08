/* =========================================================
   Wappenwerkstatt – Wappen-Zeichner (SVG)
   Wird von den Stationen und später vom Konfigurator genutzt.
   Spezifikation: { teilung, farben: [feld1, feld2], figur, figurFarbe }
   ========================================================= */
(function () {
  "use strict";

  const TINKTUREN = {
    gold:    { name: "Gold",    art: "metall", hex: "#e2b323" },
    silber:  { name: "Silber",  art: "metall", hex: "#f3f1ea" },
    rot:     { name: "Rot",     art: "farbe",  hex: "#c0281e" },
    blau:    { name: "Blau",    art: "farbe",  hex: "#1f4f9a" },
    schwarz: { name: "Schwarz", art: "farbe",  hex: "#1d1a17" },
    gruen:   { name: "Grün",    art: "farbe",  hex: "#2f7a3b" }
  };

  const SCHILD = "M5 5H95V52C95 86 72 104 50 116 28 104 5 86 5 52Z";

  // Teilungen und Heroldsbilder: Flächen in der zweiten Farbe
  const TEILUNGEN = {
    ohne:         { name: "ohne Teilung", flaeche: "" },
    geteilt:      { name: "geteilt",      flaeche: "M0 55H100V130H0Z" },
    gespalten:    { name: "gespalten",    flaeche: "M50 0H100V130H50Z" },
    geviert:      { name: "geviert",      flaeche: "M50 0H100V55H50ZM0 55H50V130H0Z" },
    schraeg:      { name: "schräg geteilt", flaeche: "M0 0H100V120Z" },
    balken:       { name: "Balken",       flaeche: "M0 40H100V70H0Z" },
    pfahl:        { name: "Pfahl",        flaeche: "M36 0H64V130H36Z" },
    schraegbalken:{ name: "Schrägbalken", flaeche: "M-10 8 10 -12 112 100 92 120Z" },
    sparren:      { name: "Sparren",      flaeche: "M-5 100 50 42 105 100 105 124 50 66 -5 124Z" },
    kreuz:        { name: "Kreuz",        flaeche: "M38 0H62V130H38ZM0 42H100V66H0Z" }
  };

  // einfache gemeine Figuren (eigene Zeichnungen), Mittelpunkt 0/0, Größe ca. 40
  const FIGUREN = {
    stern: { name: "Stern", pfad: "M0 -20 5.9 -8.1 19 -6.2 9.5 3.1 11.8 16.2 0 10 -11.8 16.2 -9.5 3.1 -19 -6.2 -5.9 -8.1Z" },
    ring:  { name: "Ring",  pfad: "M0 -17A17 17 0 1 1 0 17A17 17 0 1 1 0 -17ZM0 -10A10 10 0 1 0 0 10A10 10 0 1 0 0 -10Z" },
    turm:  { name: "Turm",  pfad: "M-14 20V-8H-17V-20H-11V-15H-5V-20H5V-15H11V-20H17V-8H14V20H5V8A5 5 0 0 0 -5 8V20Z" },
    rose:  { name: "Rose",  pfad: "M0 -19C7 -19 9 -12 6 -7C11 -11 18 -8 17 -1C16 5 9 6 6 4C10 9 7 17 0 17C-7 17 -10 9 -6 4C-9 6 -16 5 -17 -1C-18 -8 -11 -11 -6 -7C-9 -12 -7 -19 0 -19ZM0 -5A5 5 0 1 0 0 5A5 5 0 1 0 0 -5Z" },
    schluessel: { name: "Schlüssel", pfad: "M-3 -20H3V8H10V13H3V16H8V21H-3ZM0 -26A8 8 0 1 1 0 -10A8 8 0 1 1 0 -26ZM0 -22A4 4 0 1 0 0 -14A4 4 0 1 0 0 -22Z" }
  };

  let zaehler = 0;

  function hex(t) { return (TINKTUREN[t] || TINKTUREN.silber).hex; }

  // Liefert SVG-Text eines Wappenschilds
  function svg(spec, opt) {
    spec = spec || {};
    opt = opt || {};
    const id = "ws" + (++zaehler);
    const f = spec.farben || ["silber", "rot"];
    const teil = TEILUNGEN[spec.teilung || "ohne"] || TEILUNGEN.ohne;
    const fig = FIGUREN[spec.figur];
    const groesse = opt.groesse || 120;
    const titel = opt.titel ? `<title>${opt.titel}</title>` : "";
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="${groesse * 100 / 120}" height="${groesse}" role="img"${opt.titel ? ` aria-label="${opt.titel}"` : ""}>${titel}`;
    s += `<defs><clipPath id="${id}"><path d="${SCHILD}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${id})"><rect width="100" height="130" fill="${hex(f[0])}"/>`;
    if (teil.flaeche) s += `<path d="${teil.flaeche}" fill="${hex(f[1])}"/>`;
    if (fig) {
      const y = spec.teilung === "sparren" ? 30 : 55;
      const sk = spec.figurGroesse || (spec.teilung && spec.teilung !== "ohne" ? 0.8 : 1.3);
      s += `<path d="${fig.pfad}" transform="translate(50 ${y}) scale(${sk})" fill="${hex(spec.figurFarbe || "gold")}" fill-rule="evenodd" stroke="#1d1a17" stroke-width="${1.2 / sk}"/>`;
    }
    s += `</g><path d="${SCHILD}" fill="none" stroke="#1d1a17" stroke-width="2.5"/></svg>`;
    return s;
  }

  // Prüft die Farbregel: Liegt Metall auf Metall oder Farbe auf Farbe?
  function farbregel(spec) {
    const art = t => (TINKTUREN[t] || {}).art;
    const f = spec.farben || [];
    const probleme = [];
    if (spec.teilung && spec.teilung !== "ohne" && ["balken", "pfahl", "schraegbalken", "sparren", "kreuz"].includes(spec.teilung)) {
      if (art(f[0]) === art(f[1])) probleme.push("Heroldsbild");
    }
    if (spec.figur) {
      const unter = (spec.teilung && spec.teilung !== "ohne" && !["balken", "pfahl", "schraegbalken", "sparren", "kreuz"].includes(spec.teilung)) ? [f[0], f[1]] : [f[0]];
      if (unter.some(u => art(u) === art(spec.figurFarbe))) probleme.push("Figur");
    }
    return probleme;
  }

  window.WAPPEN = { TINKTUREN, TEILUNGEN, FIGUREN, SCHILD, svg, farbregel };
})();
