/* =========================================================
   Wappenwerkstatt – Aufgaben-Engine
   Typen: mc, luecke, zuordnen, reihenfolge, offen, analog
   Ablauf bei bewerteten Aufgaben:
   - Prüfen → sofortige Rückmeldung
   - nach jedem Fehlversuch erscheint der nächste Tipp
   - nach 2 Fehlversuchen kann die Lösung mit Erklärung angezeigt werden
   ========================================================= */
(function () {
  "use strict";
  const { el, t } = window.WW;

  const TYPNAMEN = {
    mc: "Auswahl", luecke: "Lückentext", zuordnen: "Zuordnen",
    reihenfolge: "Reihenfolge", beschriften: "Beschriften", offen: "Schreiben", analog: "Heft / Papier"
  };

  // ---------- Vergleich mit Toleranz ----------
  function normal(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9äöü ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function abstand(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1,
          d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  // richtig, wenn gleich – bei längeren Wörtern ist 1 Tippfehler erlaubt
  function passt(eingabe, loesungen) {
    const e = normal(eingabe);
    if (!e) return false;
    return loesungen.some(l => {
      const n = normal(l);
      return e === n || (n.length >= 5 && abstand(e, n) <= 1);
    });
  }

  // ---------- Grundgerüst jeder Aufgabe ----------
  function rahmen(stationId, a, nr) {
    const box = el("section", { class: "blatt aufgabe" + (a.typ === "analog" ? " analog" : ""), id: "aufgabe-" + a.id });
    const status = el("span", { class: "status", "aria-live": "polite" });
    box.append(el("div", { class: "aufgaben-kopf" },
      el("span", { class: "nr" }, "Aufgabe " + nr),
      el("span", { class: "etikett" }, TYPNAMEN[a.typ] || a.typ),
      status));
    box.append(el("h3", null, t(a.frage)));
    if (a.bild && window.bildBlock) box.append(window.bildBlock(a.bild));
    if (a.grafik && window.Grafiken) { const g = window.Grafiken.erzeuge(a.grafik); if (g) box.append(g); }
    if (a.info) box.append(el("p", { class: "hinweis" }, t(a.info)));
    return { box, status };
  }

  // Tipps, Rückmeldung, Lösung – für alle bewerteten Typen gleich
  function bewertung(stationId, a, box, status, fns) {
    const rm = el("div", { class: "rueckmeldung", role: "status" });
    const knopfPruefen = el("button", { class: "knopf haupt", type: "button" }, "Prüfen");
    const knopfTipp = el("button", { class: "knopf", type: "button" }, "💡 Tipp");
    const knopfLoesung = el("button", { class: "knopf leise", type: "button", hidden: true }, "Lösung anzeigen");
    const knopfNeu = el("button", { class: "knopf leise", type: "button", hidden: true }, "↺ Nochmal üben");
    const tipps = a.tipps || [];
    let fehler = 0, tippNr = 0;

    function melde(art, html) {
      rm.className = "rueckmeldung zeigen " + art;
      rm.innerHTML = html;
    }
    function zeigeTipp() {
      if (!tipps.length) { melde("tipp", "Für diese Aufgabe gibt es keinen weiteren Tipp. Lies den Infotext oben noch einmal."); return; }
      const nr = Math.min(tippNr, tipps.length - 1);
      melde("tipp", "<strong>Tipp " + (nr + 1) + ":</strong> " + t(tipps[nr]));
      tippNr = Math.min(tippNr + 1, tipps.length - 1);
    }
    function abschluss(art) {
      box.classList.remove("richtig", "geloest");
      box.classList.add(art);
      status.textContent = art === "richtig" ? "✔ richtig" : "✔ Lösung angesehen";
      knopfPruefen.hidden = true; knopfTipp.hidden = true; knopfLoesung.hidden = true;
      knopfNeu.hidden = false;
      fns.sperren(true);
    }

    knopfPruefen.addEventListener("click", () => {
      const erg = fns.pruefen(); // { ok: bool, unvollstaendig?: text }
      if (erg.unvollstaendig) { melde("tipp", erg.unvollstaendig); return; }
      if (erg.ok) {
        const LOB = ["Richtig!", "Bravo!", "Treffer!", "Hervorragend!", "Ausgezeichnet!"];
        melde("gut", "<strong>" + LOB[Math.floor(Math.random() * LOB.length)] + "</strong> " + t(a.erklaerung || ""));
        window.WW.speichereStatus(stationId, a.id, "richtig");
        abschluss("richtig");
      } else {
        fehler++;
        const tippText = tipps.length ? "<br><strong>Tipp " + (Math.min(tippNr, tipps.length - 1) + 1) + ":</strong> " + t(tipps[Math.min(tippNr, tipps.length - 1)]) : "";
        if (tipps.length) tippNr = Math.min(tippNr + 1, tipps.length - 1);
        melde("schlecht", "<strong>Noch nicht ganz.</strong> " + (erg.text || "Rot markierte Antworten noch einmal prüfen.") + tippText);
        if (fehler >= 2) knopfLoesung.hidden = false;
      }
    });
    knopfTipp.addEventListener("click", zeigeTipp);
    knopfLoesung.addEventListener("click", () => {
      fns.loesungZeigen();
      melde("gut", "<strong>Lösung:</strong> " + t(a.erklaerung || ""));
      window.WW.speichereStatus(stationId, a.id, "geloest");
      abschluss("geloest");
    });
    knopfNeu.addEventListener("click", () => {
      window.WW.speichereStatus(stationId, a.id, null);
      const neu = window.Aufgaben.erzeuge(stationId, a, box.dataset.nr);
      box.replaceWith(neu);
    });

    box.append(el("div", { class: "aktionen" }, knopfPruefen, knopfTipp, knopfLoesung, knopfNeu), rm);

    // gespeicherten Zustand wiederherstellen
    const alt = window.WW.status(stationId, a.id);
    if (alt === "richtig" || alt === "geloest") {
      fns.loesungZeigen();
      abschluss(alt);
    }
  }

  // ---------- Auswahl (Multiple Choice) ----------
  function mc(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    const reihenfolge = a.mischen === false ? a.optionen.map((_, i) => i) : window.WW.mischen(a.optionen.map((_, i) => i));
    let wahl = null;
    const knoepfe = reihenfolge.map(i => {
      const b = el("button", { class: "option", type: "button", "data-i": i }, t(a.optionen[i]));
      b.addEventListener("click", () => {
        wahl = i;
        knoepfe.forEach(k => k.classList.remove("gewaehlt", "ist-falsch"));
        b.classList.add("gewaehlt");
      });
      return b;
    });
    box.append(el("div", { class: "optionen" }, knoepfe));
    bewertung(stationId, a, box, status, {
      pruefen() {
        if (wahl === null) return { unvollstaendig: "Wähle zuerst eine Antwort aus." };
        const ok = wahl === a.richtig;
        if (!ok) knoepfe.find(k => +k.dataset.i === wahl).classList.add("ist-falsch");
        return { ok, text: a.falschText ? t(a.falschText) : "Diese Antwort stimmt nicht." };
      },
      loesungZeigen() { knoepfe.forEach(k => k.classList.toggle("ist-richtig", +k.dataset.i === a.richtig)); },
      sperren(j) { knoepfe.forEach(k => (k.disabled = j)); }
    });
    return box;
  }

  // ---------- Lückentext ----------
  // Text mit [[Antwort|Alternative]]; in Einfacher Sprache: Auswahlliste
  function luecke(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    const einfach = window.WW.istEinfach();
    const teile = t(a.text).split(/(\[\[[^\]]+\]\])/);
    const loesungen = [];
    teile.forEach(p => { const m = p.match(/^\[\[(.+)\]\]$/); if (m) loesungen.push(m[1].split("|")); });
    const wortbank = window.WW.mischen(loesungen.map(l => l[0]).concat(a.ablenker || []));
    const felder = [];
    const absatz = el("p", { class: "lueckentext" });
    let k = 0;
    teile.forEach(p => {
      const m = p.match(/^\[\[(.+)\]\]$/);
      if (!m) { absatz.append(p); return; }
      const nrL = k++;
      let f;
      if (einfach) {
        f = el("select", { class: "luecke", "aria-label": "Lücke " + (nrL + 1) },
          el("option", { value: "" }, "– wählen –"),
          wortbank.map(w => el("option", { value: w }, w)));
      } else {
        f = el("input", { class: "luecke", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Lücke " + (nrL + 1) });
      }
      f.addEventListener("input", () => f.classList.remove("ok", "falsch"));
      felder.push(f);
      absatz.append(f);
    });
    if (!einfach && a.zeigeWortbank) {
      box.append(el("p", { class: "hinweis" }, "Wörter: " + wortbank.join(" · ")));
    }
    box.append(absatz);
    bewertung(stationId, a, box, status, {
      pruefen() {
        if (felder.some(f => !f.value.trim())) return { unvollstaendig: "Fülle zuerst alle Lücken aus." };
        let alle = true;
        felder.forEach((f, i) => {
          const ok = passt(f.value, loesungen[i]);
          f.classList.toggle("ok", ok); f.classList.toggle("falsch", !ok);
          if (!ok) alle = false;
        });
        return { ok: alle, text: "Die rot markierten Lücken stimmen noch nicht." };
      },
      loesungZeigen() {
        felder.forEach((f, i) => {
          if (f.tagName === "SELECT" && ![...f.options].some(o => o.value === loesungen[i][0]))
            f.append(el("option", { value: loesungen[i][0] }, loesungen[i][0]));
          f.value = loesungen[i][0]; f.classList.add("ok"); f.classList.remove("falsch");
        });
      },
      sperren(j) { felder.forEach(f => (f.disabled = j)); }
    });
    return box;
  }

  // ---------- Zuordnen (Kärtchen antippen, dann Korb antippen) ----------
  function zuordnen(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    box.append(el("p", { class: "hinweis" }, "So geht’s: Tippe ein Kärtchen an und dann den passenden Kasten. Zum Zurücklegen das Kärtchen im Kasten erneut antippen."));
    const stapel = el("div", { class: "kartenstapel", "aria-label": "Noch nicht zugeordnet" });
    let aktiv = null, gesperrt = false;
    const karten = window.WW.mischen(a.karten.map((k, i) => ({ ...k, i }))).map(k => {
      const b = el("button", { class: "kaertchen", type: "button", "data-i": k.i, "data-kat": k.kat }, t(k.text));
      b.addEventListener("click", ev => {
        ev.stopPropagation();
        if (gesperrt) return;
        // Ist schon ein anderes Kärtchen gewählt und wird eines im Kasten angetippt,
        // soll das gewählte in diesen Kasten (nicht das angetippte zurücklegen).
        if (aktiv && aktiv !== b && b.parentElement !== stapel) {
          b.parentElement.append(aktiv); aktiv.classList.remove("ok", "falsch");
          aktiv = null; markiere(); return;
        }
        b.classList.remove("ok", "falsch");
        if (b.parentElement !== stapel) { stapel.append(b); aktiv = null; markiere(); return; }
        aktiv = (aktiv === b) ? null : b;
        markiere();
      });
      stapel.append(b);
      return b;
    });
    const koerbe = a.kategorien.map((name, ki) => {
      const inhalt = el("div", { class: "kartenstapel" });
      const korb = el("div", { class: "korb", "data-kat": ki, role: "button", tabindex: "0", "aria-label": "Kasten " + t(name) },
        el("h4", null, t(name)), inhalt);
      const ablegen = () => {
        if (!aktiv || gesperrt) return;
        inhalt.append(aktiv); aktiv = null; markiere();
      };
      korb.addEventListener("click", ablegen);
      korb.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ablegen(); } });
      korb.inhalt = inhalt;
      return korb;
    });
    function markiere() {
      karten.forEach(k => k.classList.toggle("aktiv", k === aktiv));
      koerbe.forEach(k => k.classList.toggle("ziel", !!aktiv));
    }
    box.append(stapel, el("div", { class: "koerbe" }, koerbe));
    bewertung(stationId, a, box, status, {
      pruefen() {
        if (stapel.children.length) return { unvollstaendig: "Ordne zuerst alle Kärtchen einem Kasten zu." };
        let alle = true;
        koerbe.forEach(korb => [...korb.inhalt.children].forEach(k => {
          const ok = k.dataset.kat === korb.dataset.kat;
          k.classList.toggle("ok", ok); k.classList.toggle("falsch", !ok);
          if (!ok) alle = false;
        }));
        return { ok: alle, text: "Rot markierte Kärtchen liegen im falschen Kasten. Tippe sie an, um sie zurückzulegen." };
      },
      loesungZeigen() {
        karten.forEach(k => { koerbe[+k.dataset.kat].inhalt.append(k); k.classList.add("ok"); k.classList.remove("falsch"); });
        aktiv = null; markiere();
      },
      sperren(j) { gesperrt = j; karten.forEach(k => (k.disabled = j)); }
    });
    return box;
  }

  // ---------- Reihenfolge ----------
  function reihenfolge(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    let ordnung = a.elemente.map((_, i) => i);
    do { ordnung = window.WW.mischen(ordnung); } while (ordnung.length > 1 && ordnung.every((v, i) => v === i));
    const liste = el("ol", { class: "reihe" });
    let gesperrt = false;
    function zeichnen() {
      liste.innerHTML = "";
      ordnung.forEach((ei, pos) => {
        const hoch = el("button", { class: "pfeil", type: "button", "aria-label": "nach oben", disabled: gesperrt || pos === 0 }, "▲");
        const runter = el("button", { class: "pfeil", type: "button", "aria-label": "nach unten", disabled: gesperrt || pos === ordnung.length - 1 }, "▼");
        hoch.addEventListener("click", () => { tausche(pos, pos - 1); });
        runter.addEventListener("click", () => { tausche(pos, pos + 1); });
        liste.append(el("li", { "data-e": ei }, el("span", { class: "platz" }, pos + 1), el("span", { class: "text" }, t(a.elemente[ei])), hoch, runter));
      });
    }
    function tausche(x, y) {
      [ordnung[x], ordnung[y]] = [ordnung[y], ordnung[x]];
      zeichnen();
      const knopf = liste.children[y].querySelectorAll(".pfeil")[y < x ? 0 : 1];
      if (knopf && !knopf.disabled) knopf.focus();
    }
    zeichnen();
    box.append(liste);
    bewertung(stationId, a, box, status, {
      pruefen() {
        let alle = true;
        [...liste.children].forEach((li, pos) => {
          const ok = +li.dataset.e === pos;
          li.classList.toggle("ok", ok); li.classList.toggle("falsch", !ok);
          if (!ok) alle = false;
        });
        return { ok: alle, text: "Rot markierte Einträge stehen noch an der falschen Stelle." };
      },
      loesungZeigen() { ordnung = a.elemente.map((_, i) => i); zeichnen(); [...liste.children].forEach(li => li.classList.add("ok")); },
      sperren(j) { gesperrt = j; zeichnen(); if (j) [...liste.children].forEach(li => li.classList.add("ok")); }
    });
    return box;
  }

  // ---------- Beschriften (Nummern in einer Grafik benennen) ----------
  function beschriften(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    const begriffe = window.WW.mischen(a.marken.map(m => m.loesung).concat(a.ablenker || []));
    const felder = a.marken.map(m => {
      const s = el("select", { class: "luecke", "aria-label": "Nummer " + m.nr },
        el("option", { value: "" }, "– wählen –"), begriffe.map(b => el("option", { value: b }, b)));
      s.addEventListener("change", () => s.classList.remove("ok", "falsch"));
      return s;
    });
    box.append(el("ol", { class: "beschriften-liste" },
      a.marken.map((m, i) => el("li", null, el("span", { class: "nrkreis", "aria-hidden": "true" }, m.nr), felder[i]))));
    bewertung(stationId, a, box, status, {
      pruefen() {
        if (felder.some(f => !f.value)) return { unvollstaendig: "Wähle zuerst für jede Nummer einen Begriff." };
        let alle = true;
        felder.forEach((f, i) => {
          const ok = f.value === a.marken[i].loesung;
          f.classList.toggle("ok", ok); f.classList.toggle("falsch", !ok);
          if (!ok) alle = false;
        });
        return { ok: alle, text: "Die rot markierten Nummern stimmen noch nicht." };
      },
      loesungZeigen() { felder.forEach((f, i) => { f.value = a.marken[i].loesung; f.classList.add("ok"); f.classList.remove("falsch"); }); },
      sperren(j) { felder.forEach(f => (f.disabled = j)); }
    });
    return box;
  }

  // ---------- Offene Schreibaufgabe (Selbstvergleich) ----------
  function offen(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    const textId = stationId + "-" + a.id;
    const feld = el("textarea", { "aria-label": "Deine Antwort", placeholder: "Schreibe hier deine Antwort …" });
    feld.value = window.WW.leseText(textId) || "";
    feld.addEventListener("input", () => window.WW.speichereText(textId, feld.value));
    const muster = el("div", { class: "muster" },
      el("strong", null, "Vergleiche mit diesen Punkten:"),
      el("ul", null, (a.kriterien || []).map(k => el("li", null, t(k)))));
    const knopf = el("button", { class: "knopf haupt", type: "button" }, "Vergleichen");
    const rm = el("div", { class: "rueckmeldung", role: "status" });
    function fertig() {
      muster.classList.add("zeigen");
      status.textContent = "✔ verglichen";
      box.classList.add("richtig");
    }
    knopf.addEventListener("click", () => {
      if (feld.value.trim().length < 15) {
        rm.className = "rueckmeldung zeigen tipp";
        rm.textContent = "Schreibe zuerst mindestens einen ganzen Satz. Dann kannst du vergleichen.";
        return;
      }
      rm.className = "rueckmeldung";
      fertig();
      window.WW.speichereStatus(stationId, a.id, "erledigt");
    });
    box.append(feld, el("div", { class: "aktionen" }, knopf), rm, muster);
    if (window.WW.status(stationId, a.id)) fertig();
    return box;
  }

  // ---------- Analoge Aufgabe (Heft, Papier, Partner) ----------
  function analog(stationId, a, nr) {
    const { box, status } = rahmen(stationId, a, nr);
    if (a.schritte) box.append(el("ol", null, a.schritte.map(s => el("li", null, t(s)))));
    const cb = el("input", { type: "checkbox" });
    cb.checked = !!window.WW.status(stationId, a.id);
    const setze = () => {
      status.textContent = cb.checked ? "✔ erledigt" : "";
      box.classList.toggle("richtig", cb.checked);
    };
    cb.addEventListener("change", () => { window.WW.speichereStatus(stationId, a.id, cb.checked ? "erledigt" : null); setze(); });
    box.append(el("label", { class: "haken" }, cb, "Erledigt – ich habe das im Heft / auf Papier gemacht"));
    setze();
    return box;
  }

  const TYPEN = { mc, luecke, zuordnen, reihenfolge, beschriften, offen, analog };

  window.Aufgaben = {
    erzeuge(stationId, a, nr) {
      const f = TYPEN[a.typ];
      if (!f) return el("p", { class: "hinweis" }, "Unbekannter Aufgabentyp: " + a.typ);
      const box = f(stationId, a, nr);
      box.dataset.nr = nr;
      return box;
    },
    _test: { normal, passt }
  };
})();
