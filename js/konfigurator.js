/* =========================================================
   Wappenwerkstatt – Wappenkonfigurator
   - Bausteine antippen, Vorschau sofort sichtbar
   - Checkliste (kein Richtig/Falsch), Farbregel als Hinweis
   - Herold-Vergleich (automatische Blasonierung)
   - Export als PNG, Druckansicht
   - Speichern nur lokal (localStorage, ohne Namen)
   ========================================================= */
(function () {
  "use strict";
  const { el, t } = window.WW;
  const W = window.WAPPEN;
  const SPEICHER = "ww-wappen-v1";

  const STANDARD = {
    schild: "dreieck", teilung: "ohne", farben: ["blau", "gold"],
    figur: null, figurFarbe: "gold", anzahl: 1,
    oberwappen: false, helmzier: "keine", wahlspruch: ""
  };

  let zustand = laden();

  function laden() {
    try {
      const roh = JSON.parse(localStorage.getItem(SPEICHER) || "null");
      if (roh && roh.spec) return { spec: Object.assign({}, STANDARD, roh.spec), blason: roh.blason || "", begruendung: roh.begruendung || "", fern: !!roh.fern };
    } catch (e) { /* ignorieren */ }
    return { spec: Object.assign({}, STANDARD), blason: "", begruendung: "", fern: false };
  }
  function speichern() {
    try { localStorage.setItem(SPEICHER, JSON.stringify(zustand)); } catch (e) { /* ignorieren */ }
  }

  // ---------- Texte (M / Einfache Sprache) ----------
  const TX = {
    intro: { m: "Gestalte dein eigenes Wappen. Tippe die Bausteine an – die Vorschau zeigt dir sofort das Ergebnis. Die Checkliste hilft dir, an die wichtigsten Regeln der Heraldik zu denken. Es gibt kein Richtig oder Falsch: Es ist dein Wappen!", g: "Mache dein eigenes Wappen. Tippe die Teile an. Die Liste unten hilft dir bei den Regeln." },
    s1: { m: "Schildform", g: "Form vom Schild" },
    s1h: { m: "Der Dreieckschild ist typisch für die Zeit, in der die Wappen entstanden (12./13. Jahrhundert).", g: "Der Dreieckschild ist die älteste Form." },
    s2: { m: "Teilung oder Heroldsbild", g: "Teilung" },
    s2h: { m: "Teilungen zerlegen den Schild in Felder, Heroldsbilder liegen als Streifen oder Kreuz darauf. Denk daran: „Heraldisch rechts“ ist für dich als Betrachter links.", g: "Du kannst den Schild in Felder teilen oder einen Streifen darauf legen." },
    s3: { m: "Tinkturen (Farben)", g: "Farben" },
    s3h: { m: "Wähle wenige Tinkturen. Farbregel: nicht Farbe auf Farbe, nicht Metall auf Metall. Pelzwerk darf mit allem kombiniert werden.", g: "Wähle wenige Farben. Regel: nie Farbe auf Farbe, nie Metall auf Metall." },
    feld1: { m: "Feld (Grundfarbe)", g: "Grundfarbe" },
    feld2: { m: "Zweites Feld bzw. Heroldsbild", g: "Zweite Farbe" },
    feld2aus: { m: "Wähle zuerst eine Teilung oder ein Heroldsbild.", g: "Wähle erst eine Teilung." },
    s4: { m: "Gemeine Figur", g: "Figur" },
    s4h: { m: "Wähle eine Figur, ihre Tinktur und die Anzahl. Weniger ist mehr: Große, einfache Figuren erkennt man von Weitem.", g: "Wähle eine Figur, ihre Farbe und wie viele." },
    figFarbe: { m: "Tinktur der Figur", g: "Farbe der Figur" },
    anzahl: { m: "Anzahl", g: "Wie viele?" },
    s5: { m: "Oberwappen (freiwillig)", g: "Helm (freiwillig)" },
    s5h: { m: "Helm, Helmdecke und Helmzier stehen über dem Schild. Die Helmdecke bekommt automatisch Farbe und Metall deines Schildes.", g: "Über dem Schild kann ein Helm sein. Die Farben passen automatisch." },
    ober: { m: "Helm mit Helmdecke zeigen", g: "Helm zeigen" },
    zier: { m: "Helmzier", g: "Figur auf dem Helm" },
    s6: { m: "Wahlspruch (freiwillig)", g: "Spruch (freiwillig)" },
    s6h: { m: "Ein kurzer Spruch auf einem Band unter dem Schild – zum Beispiel ein Motto, das zu dir passt. Wahlsprüche kamen erst im Spätmittelalter auf.", g: "Ein kurzer Spruch unter dem Schild." },
    fern: { m: "So sieht dein Wappen aus etwa 50 Metern Entfernung aus. Erkennst du es noch?", g: "So sieht dein Wappen von weit weg aus. Erkennst du es?" },
    blason: { m: "Beschreibe dein Wappen in einem Satz – wie ein Herold (Blasonierung). Beispiel: „In Blau ein goldener Stern.“", g: "Beschreibe dein Wappen in einem Satz. Beispiel: „In Blau ein goldener Stern.“" },
    begr: { m: "Begründe deine Wahl: Warum passen Figur, Farben und Teilung zu dir? (mindestens zwei Sätze)", g: "Warum hast du diese Figur und diese Farben gewählt? (zwei Sätze)" },
    herold: { m: "So würde ein Herold dein Wappen beschreiben. Vergleiche mit deinem Satz: Hast du zuerst das Feld und dann die Figur genannt?", g: "So beschreibt es der Herold. Vergleiche mit deinem Satz." },
    export: { m: "Speichere dein Wappen als Bild oder drucke es mit Beschreibung und Begründung aus – zum Beispiel für den Galerie-Rundgang.", g: "Speichere dein Wappen als Bild oder drucke es aus." }
  };

  // ---------- Kacheln ----------
  function kachel(aktiv, inhaltHtml, label, onclick, extraKlasse) {
    const b = el("button", { class: "kachel" + (extraKlasse ? " " + extraKlasse : ""), type: "button", "aria-pressed": aktiv ? "true" : "false", "aria-label": label });
    b.innerHTML = inhaltHtml + `<span class="kachel-text">${label}</span>`;
    b.addEventListener("click", onclick);
    return b;
  }

  // Verlauf für „Rückgängig“ (nur im Speicher, max. 40 Schritte)
  const verlauf = [];
  function merke() {
    verlauf.push(JSON.stringify(zustand.spec));
    if (verlauf.length > 40) verlauf.shift();
  }
  function rueckgaengig() {
    if (!verlauf.length) return;
    zustand.spec = Object.assign({}, STANDARD, JSON.parse(verlauf.pop()));
    speichern();
    zeichne();
  }

  function setze(aenderung) {
    const vorher = JSON.stringify(zustand.spec);
    const probe = Object.assign({}, zustand.spec, aenderung);
    if (JSON.stringify(probe) === vorher) return;
    merke();
    Object.assign(zustand.spec, aenderung);
    if (!zustand.spec.figur && zustand.spec.helmzier === "figur") zustand.spec.helmzier = "keine";
    speichern();
    zeichne();
  }

  const SCHRITTE = 6;
  let offen = 1;
  const handy = window.matchMedia ? window.matchMedia("(max-width: 899px)") : { matches: false };

  function oeffne(nr, scrollen) {
    offen = nr;
    zeichneSchritte();
    if (scrollen) {
      const f = document.getElementById("schritt-" + nr);
      if (f) f.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Kurzfassung der Auswahl für eingeklappte Schritte
  function zusammenfassung(nr) {
    const s = zustand.spec;
    const T = k => W.TINKTUREN[k].name;
    switch (nr) {
      case 1: return W.SCHILDE[s.schild].name;
      case 2: return W.TEILUNGEN[s.teilung].name;
      case 3: return s.teilung && s.teilung !== "ohne" ? `${T(s.farben[0])} und ${T(s.farben[1])}` : T(s.farben[0]);
      case 4: return s.figur ? `${s.anzahl > 1 ? s.anzahl + " × " : ""}${W.FIGUREN[s.figur].name} in ${T(s.figurFarbe)}` : "keine Figur";
      case 5: return s.oberwappen ? `mit Helm${s.helmzier !== "keine" ? " (" + W.HELMZIER[s.helmzier].name + ")" : ""}` : "ohne Helm";
      case 6: return (s.wahlspruch || "").trim() ? `„${s.wahlspruch.trim()}“` : "kein Wahlspruch";
    }
    return "";
  }

  function schritt(nr, titel, hilfe, ...inhalt) {
    const zu = handy.matches && nr !== offen;
    const kopf = el("legend", null, el("span", { class: "schritt-nr" }, nr), " ", t(titel));
    if (zu) {
      const knopf = el("button", { class: "schritt-zu", type: "button", "aria-expanded": "false" },
        el("span", { class: "schritt-wahl" }, zusammenfassung(nr)), el("span", { class: "schritt-aendern" }, "ändern ▾"));
      knopf.addEventListener("click", () => oeffne(nr, true));
      return el("fieldset", { class: "blatt schritt eingeklappt", id: "schritt-" + nr }, kopf, knopf);
    }
    const nav = handy.matches ? el("div", { class: "schritt-nav" },
      nr > 1 ? el("button", { class: "knopf leise", type: "button", onclick: () => oeffne(nr - 1, true) }, "← Zurück") : el("span"),
      nr < SCHRITTE
        ? el("button", { class: "knopf haupt", type: "button", onclick: () => oeffne(nr + 1, true) }, `Weiter zu Schritt ${nr + 1} →`)
        : el("button", { class: "knopf haupt", type: "button", onclick: () => document.getElementById("checkliste").scrollIntoView({ behavior: "smooth", block: "center" }) }, "Fertig – zur Checkliste ↓")) : null;
    return el("fieldset", { class: "blatt schritt", id: "schritt-" + nr },
      kopf,
      hilfe ? el("p", { class: "hinweis" }, t(hilfe)) : null,
      ...inhalt, nav);
  }

  function farbKacheln(aktuell, onwahl, mitPelz) {
    const gruppen = [["Metalle", ["gold", "silber"]], ["Farben", ["rot", "blau", "schwarz", "gruen"]]];
    if (mitPelz) gruppen.push(["Pelzwerk", ["hermelin", "feh"]]);
    return el("div", { class: "farbgruppen" }, gruppen.map(([name, liste]) =>
      el("div", { class: "farbgruppe" }, el("span", { class: "etikett" }, name),
        el("div", { class: "kacheln farben" }, liste.map(k =>
          kachel(aktuell === k, W.svg({ farben: [k] }, { groesse: 40 }), W.TINKTUREN[k].name, () => onwahl(k), "farbe"))))));
  }

  function zeichneSchritte() {
    const s = zustand.spec;
    const ziel = document.getElementById("schritte");
    ziel.innerHTML = "";

    // 1 Schildform
    ziel.append(schritt(1, TX.s1, TX.s1h, el("div", { class: "kacheln" },
      Object.entries(W.SCHILDE).map(([k, v]) =>
        kachel(s.schild === k, W.svg({ schild: k, farben: [s.farben[0]] }, { groesse: 56 }), v.name, () => setze({ schild: k }))))));

    // 2 Teilung
    ziel.append(schritt(2, TX.s2, TX.s2h, el("div", { class: "kacheln" },
      Object.entries(W.TEILUNGEN).map(([k, v]) =>
        kachel(s.teilung === k, W.svg({ schild: s.schild, teilung: k, farben: s.farben }, { groesse: 56 }), v.name, () => setze({ teilung: k }))))));

    // 3 Tinkturen
    const zweiAktiv = s.teilung && s.teilung !== "ohne";
    ziel.append(schritt(3, TX.s3, TX.s3h,
      el("h4", { class: "unterkopf" }, t(TX.feld1)),
      farbKacheln(s.farben[0], k => setze({ farben: [k, s.farben[1]] }), true),
      el("h4", { class: "unterkopf" }, t(TX.feld2)),
      zweiAktiv ? farbKacheln(s.farben[1], k => setze({ farben: [s.farben[0], k] }), true) : el("p", { class: "hinweis" }, t(TX.feld2aus))));

    // 4 Figur
    const figurKacheln = [kachel(!s.figur, W.svg({ schild: s.schild, farben: [s.farben[0]] }, { groesse: 56 }), "keine Figur", () => setze({ figur: null }))]
      .concat(Object.entries(W.FIGUREN).map(([k, v]) =>
        kachel(s.figur === k, W.svg({ schild: s.schild, farben: [s.farben[0]], figur: k, figurFarbe: s.figurFarbe }, { groesse: 56 }), v.name, () => setze({ figur: k }))));
    ziel.append(schritt(4, TX.s4, TX.s4h,
      el("div", { class: "kacheln" }, figurKacheln),
      s.figur ? el("div", null,
        el("h4", { class: "unterkopf" }, t(TX.figFarbe)),
        farbKacheln(s.figurFarbe, k => setze({ figurFarbe: k }), false),
        el("h4", { class: "unterkopf" }, t(TX.anzahl)),
        el("div", { class: "kacheln anzahl" }, [1, 2, 3].map(n =>
          kachel(s.anzahl === n, `<span class="zahl">${n}</span>`, n === 1 ? "eine" : n === 2 ? "zwei" : "drei (2:1)", () => setze({ anzahl: n }), "klein")))) : null));

    // 5 Oberwappen
    const cb = el("input", { type: "checkbox", id: "ober" });
    cb.checked = !!s.oberwappen;
    cb.addEventListener("change", () => setze({ oberwappen: cb.checked }));
    ziel.append(schritt(5, TX.s5, TX.s5h,
      el("label", { class: "haken", for: "ober" }, cb, t(TX.ober)),
      s.oberwappen ? el("div", null,
        el("h4", { class: "unterkopf" }, t(TX.zier)),
        el("div", { class: "kacheln" }, Object.entries(W.HELMZIER)
          .filter(([k]) => k !== "figur" || s.figur)
          .map(([k, v]) => kachel(s.helmzier === k, W.vollSvg(Object.assign({}, s, { oberwappen: true, helmzier: k, wahlspruch: "" }), { breite: 56 }), v.name, () => setze({ helmzier: k }))))) : null));

    // 6 Wahlspruch
    const eingabe = el("input", { type: "text", class: "textfeld", maxlength: "28", value: s.wahlspruch || "", placeholder: "z. B. Treu und mutig", "aria-label": "Wahlspruch" });
    let vorEingabe = null;
    eingabe.addEventListener("focus", () => { vorEingabe = JSON.stringify(zustand.spec); });
    eingabe.addEventListener("change", () => { if (vorEingabe && vorEingabe !== JSON.stringify(zustand.spec)) { verlauf.push(vorEingabe); knopfRueck(); } });
    eingabe.addEventListener("input", () => { zustand.spec.wahlspruch = eingabe.value; speichern(); zeichneVorschau(); zeichneCheckliste(); });
    ziel.append(schritt(6, TX.s6, TX.s6h, eingabe));
  }

  // ---------- Vorschau ----------
  function knopfRueck() {
    const k = document.getElementById("rueckgaengig");
    if (k) k.disabled = verlauf.length === 0;
  }

  function zeichneVorschau() {
    knopfRueck();
    const s = zustand.spec;
    document.getElementById("wappen-gross").innerHTML = W.vollSvg(s, { breite: 260, titel: W.blasonierung(s) });
    document.getElementById("wappen-klein").innerHTML = W.svg(s, { groesse: 26 });
    const hinweise = W.farbregel(s);
    const box = document.getElementById("farbregel-hinweis");
    if (hinweise.length) {
      box.className = "rueckmeldung zeigen tipp";
      box.innerHTML = "<strong>Hinweis Farbregel:</strong> " + hinweise.join(" ") + " Aus der Ferne ist das schlecht zu erkennen. Möchtest du etwas ändern?";
    } else {
      box.className = "rueckmeldung";
      box.textContent = "";
    }
    const herold = document.getElementById("herold-antwort");
    if (herold.classList.contains("zeigen")) herold.innerHTML = heroldText();
  }

  // ---------- Checkliste ----------
  function punkte() {
    const s = zustand.spec;
    const tinkturen = W.benutzteTinkturen(s);
    const regel = W.farbregel(s);
    return [
      { ok: true, text: { m: "Schildform gewählt", g: "Schildform gewählt" } },
      { ok: tinkturen.length <= 3, text: { m: "Höchstens 2–3 Tinkturen verwendet", g: "Höchstens 3 Farben" },
        info: tinkturen.length > 3 ? `Du verwendest ${tinkturen.length} Tinkturen. Weniger ist mehr!` : `${tinkturen.length} Tinktur${tinkturen.length === 1 ? "" : "en"}: ${tinkturen.map(k => W.TINKTUREN[k].name).join(", ")}` },
      { ok: regel.length === 0, text: { m: "Farbregel: nicht Farbe auf Farbe, nicht Metall auf Metall", g: "Farbregel eingehalten" }, info: regel.join(" ") },
      { ok: (s.teilung && s.teilung !== "ohne") || !!s.figur, text: { m: "Teilung, Heroldsbild oder Figur gewählt", g: "Teilung oder Figur gewählt" } },
      { ok: !s.figur || (s.anzahl || 1) <= 3, text: { m: "Höchstens 1–3 Figuren, groß und schildfüllend", g: "Höchstens 3 Figuren" } },
      { manuell: true, ok: zustand.fern, text: { m: "Aus der Ferne erkennbar (Blick auf das kleine Wappen neben der Vorschau)", g: "Von weit weg erkennbar (kleines Bild ansehen)" } },
      { ok: true, optional: !s.oberwappen, text: { m: "Helmdecke in den Farben des Schildes", g: "Helmdecke passt zum Schild" },
        info: s.oberwappen ? "Wird automatisch in Farbe und Metall deines Schildes gezeichnet." : "Freiwillig – du hast kein Oberwappen gewählt." },
      { ok: zustand.blason.trim().length >= 12, text: { m: "Wappen in Worten beschrieben (Blasonierung)", g: "Wappen in einem Satz beschrieben" } },
      { ok: zustand.begruendung.trim().length >= 40, text: { m: "Wahl begründet (mindestens zwei Sätze)", g: "Wahl begründet (zwei Sätze)" } }
    ];
  }

  function zeichneCheckliste() {
    const liste = document.getElementById("checkliste");
    const p = punkte();
    liste.innerHTML = "";
    p.forEach((pt, i) => {
      let symbol = pt.ok ? "✔" : "⚠";
      let klasse = pt.ok ? "ok" : "offen";
      if (pt.optional) { symbol = "–"; klasse = "optional"; }
      const li = el("li", { class: klasse });
      if (pt.manuell) {
        const c = el("input", { type: "checkbox", id: "ck-" + i });
        c.checked = pt.ok;
        c.addEventListener("change", () => { zustand.fern = c.checked; speichern(); zeichneCheckliste(); });
        li.append(el("label", { for: "ck-" + i, class: "ck-label" }, c, el("span", null, t(pt.text))));
      } else {
        li.append(el("span", { class: "ck-symbol", "aria-hidden": "true" }, symbol),
          el("span", null, t(pt.text), pt.info ? el("small", { class: "ck-info" }, pt.info) : null));
        li.setAttribute("aria-label", t(pt.text) + (pt.ok ? ": erfüllt" : ": noch offen"));
      }
      liste.append(li);
    });
    const erfuellt = p.filter(x => x.ok).length;
    if (zustand.punkte !== erfuellt || zustand.gesamt !== p.length) {
      zustand.punkte = erfuellt; zustand.gesamt = p.length;
      speichern();
    }
    document.getElementById("ck-titel").textContent = `${erfuellt} von ${p.length} Punkten erfüllt`;
    document.getElementById("ck-balken").style.width = Math.round(erfuellt / p.length * 100) + "%";
    const fertig = document.getElementById("ck-fertig");
    if (erfuellt === p.length) {
      fertig.classList.add("zeigen");
      fertig.innerHTML = "<strong>Hervorragend!</strong> Dein Wappen hält die wichtigsten Regeln der Heraldik ein. Speichere oder drucke es unten aus.";
    } else fertig.classList.remove("zeigen");
    document.getElementById("herold").disabled = zustand.blason.trim().length < 12;
  }

  function heroldText() {
    return `<strong>Der Herold sagt:</strong> ${W.blasonierung(zustand.spec, window.WW.istEinfach())}<br><span class="hinweis">${t(TX.herold)}</span>`;
  }

  // ---------- Export ----------
  function alsPng() {
    const status = document.getElementById("png-status");
    const svgText = W.vollSvg(zustand.spec, { breite: 800, titel: "Mein Wappen" });
    const vb = svgText.match(/viewBox="0 0 (\d+) (\d+)"/);
    const breite = 800, hoehe = Math.round(800 * (+vb[2]) / (+vb[1]));
    const url = URL.createObjectURL(new Blob([svgText.replace(/width="800"/, `width="${breite}" height="${hoehe}"`)], { type: "image/svg+xml" }));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = breite; c.height = hoehe;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, breite, hoehe);
      ctx.drawImage(img, 0, 0, breite, hoehe);
      URL.revokeObjectURL(url);
      c.toBlob(blob => {
        if (!blob) { status.textContent = "Das Speichern hat nicht geklappt. Mache stattdessen ein Bildschirmfoto."; return; }
        const a = el("a", { href: URL.createObjectURL(blob), download: "mein-wappen.png" });
        document.body.append(a); a.click(); a.remove();
        status.textContent = "Bild „mein-wappen.png“ wurde erstellt. Auf dem iPad: Bild antippen und „In Fotos sichern“ wählen.";
      }, "image/png");
    };
    img.onerror = () => { status.textContent = "Das Speichern hat nicht geklappt. Mache stattdessen ein Bildschirmfoto."; };
    img.src = url;
  }

  function drucken() {
    const d = document.getElementById("druck");
    d.innerHTML = "";
    d.append(
      el("h1", null, "Mein Wappen"),
      el("div", { class: "druck-wappen", html: W.vollSvg(zustand.spec, { breite: 300, titel: "Mein Wappen" }) }),
      el("p", null, el("strong", null, "Name: "), "_______________________________   Klasse: ______"),
      el("p", null, el("strong", null, "Meine Beschreibung: "), zustand.blason || "—"),
      el("p", null, el("strong", null, "Der Herold sagt: "), W.blasonierung(zustand.spec, window.WW.istEinfach())),
      el("p", null, el("strong", null, "Meine Begründung: "), zustand.begruendung || "—"),
      el("p", { class: "hinweis" }, "Erstellt mit der Wappenwerkstatt – Geschichte Klasse 8")
    );
    window.print();
  }

  // ---------- Alles zeichnen ----------
  function zeichne() {
    zeichneSchritte();
    zeichneVorschau();
    zeichneCheckliste();
  }

  function texteSetzen() {
    document.getElementById("konf-intro").textContent = t(TX.intro);
    document.getElementById("fernblick-text").textContent = t(TX.fern);
    document.getElementById("lbl-blason").textContent = t(TX.blason);
    document.getElementById("lbl-begruendung").textContent = t(TX.begr);
    document.getElementById("export-text").textContent = t(TX.export);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const blason = document.getElementById("eigene-blason");
    const begr = document.getElementById("begruendung");
    blason.value = zustand.blason;
    begr.value = zustand.begruendung;
    blason.addEventListener("input", () => { zustand.blason = blason.value; speichern(); zeichneCheckliste(); });
    begr.addEventListener("input", () => { zustand.begruendung = begr.value; speichern(); zeichneCheckliste(); });
    document.getElementById("herold").addEventListener("click", () => {
      const a = document.getElementById("herold-antwort");
      a.classList.add("zeigen");
      a.innerHTML = heroldText();
    });
    document.getElementById("png").addEventListener("click", alsPng);
    document.getElementById("drucken").addEventListener("click", drucken);
    document.getElementById("neu").addEventListener("click", () => {
      if (!confirm("Willst du dein Wappen und deine Texte löschen und neu beginnen?")) return;
      merke();
      zustand = { spec: Object.assign({}, STANDARD), blason: "", begruendung: "", fern: false };
      offen = 1;
      speichern();
      blason.value = ""; begr.value = "";
      document.getElementById("herold-antwort").classList.remove("zeigen");
      zeichne();
    });
    document.getElementById("rueckgaengig").addEventListener("click", rueckgaengig);
    document.addEventListener("keydown", e => {
      const imText = /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName);
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && !imText) { e.preventDefault(); rueckgaengig(); }
    });
    if (handy.addEventListener) handy.addEventListener("change", zeichneSchritte);
    texteSetzen();
    zeichne();
  });
  document.addEventListener("ww:sprache", () => { texteSetzen(); zeichne(); });
})();
