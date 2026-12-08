/* =========================================================
   Wappenwerkstatt – gemeinsame Funktionen
   - Einstellungen (Optik hell/dunkel, Einfache Sprache)
   - Fortschritt (nur lokal im Browser, keine Namen)
   ========================================================= */
(function () {
  "use strict";

  const SCHLUESSEL = {
    einstellungen: "ww-einstellungen-v1",
    fortschritt: "ww-fortschritt-v1"
  };

  // localStorage kann (z. B. im privaten Modus) fehlen oder Fehler werfen.
  function lesen(schluessel, ersatz) {
    try {
      const roh = window.localStorage.getItem(schluessel);
      return roh ? JSON.parse(roh) : ersatz;
    } catch (e) {
      return ersatz;
    }
  }
  function schreiben(schluessel, wert) {
    try {
      window.localStorage.setItem(schluessel, JSON.stringify(wert));
    } catch (e) { /* Speichern nicht möglich – Seite funktioniert trotzdem */ }
  }

  // ---------- Einstellungen ----------
  const einstellungen = Object.assign(
    { theme: "auto", einfach: false },
    lesen(SCHLUESSEL.einstellungen, {})
  );

  function themeAnwenden() {
    const root = document.documentElement;
    if (einstellungen.theme === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", einstellungen.theme);
  }
  themeAnwenden();

  function istDunkel() {
    if (einstellungen.theme === "dunkel") return true;
    if (einstellungen.theme === "hell") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  // ---------- Fortschritt ----------
  // Aufbau: { "s1": { "a1": "richtig" | "geloest" | "erledigt", ... }, ... }
  let fortschritt = lesen(SCHLUESSEL.fortschritt, {});

  const WW = {
    einstellungen,

    istEinfach() { return !!einstellungen.einfach; },

    setzeEinfach(wert) {
      einstellungen.einfach = !!wert;
      schreiben(SCHLUESSEL.einstellungen, einstellungen);
      document.dispatchEvent(new CustomEvent("ww:sprache"));
    },

    wechsleTheme() {
      einstellungen.theme = istDunkel() ? "hell" : "dunkel";
      schreiben(SCHLUESSEL.einstellungen, einstellungen);
      themeAnwenden();
      WW.kopfAktualisieren();
    },

    // Text in M-Niveau oder Einfacher Sprache wählen.
    // Erlaubt: "Text" oder { m: "…", g: "…" }
    t(text) {
      if (text == null) return "";
      if (typeof text === "string") return text;
      return (einstellungen.einfach && text.g) ? text.g : (text.m || "");
    },

    status(station, aufgabe) {
      return (fortschritt[station] || {})[aufgabe] || null;
    },

    speichereStatus(station, aufgabe, wert) {
      // Vor dem Schreiben neu lesen: So überschreibt ein zweiter Tab keine Ergebnisse
      fortschritt = lesen(SCHLUESSEL.fortschritt, {});
      fortschritt[station] = fortschritt[station] || {};
      if (wert) fortschritt[station][aufgabe] = wert;
      else delete fortschritt[station][aufgabe];
      schreiben(SCHLUESSEL.fortschritt, fortschritt);
      document.dispatchEvent(new CustomEvent("ww:fortschritt"));
    },

    erledigtInStation(station) {
      return Object.keys(fortschritt[station] || {}).length;
    },

    zuruecksetzen() {
      fortschritt = {};
      schreiben(SCHLUESSEL.fortschritt, fortschritt);
      try {
        window.localStorage.removeItem("ww-wappen-v1");
        Object.keys(window.localStorage)
          .filter(k => k.startsWith("ww-text-"))
          .forEach(k => window.localStorage.removeItem(k));
      } catch (e) { /* egal */ }
      document.dispatchEvent(new CustomEvent("ww:fortschritt"));
    },

    // Stand des eigenen Wappens (aus dem Konfigurator)
    wappenStand() {
      const w = lesen("ww-wappen-v1", null);
      if (!w || !w.spec) return null;
      return { spec: w.spec, punkte: w.punkte || 0, gesamt: w.gesamt || 9, fertig: !!w.gesamt && w.punkte === w.gesamt };
    },

    // Kleine Karte mit dem eigenen Wappen und seinem Stand
    wappenKarte() {
      const st = WW.wappenStand();
      const karte = WW.el("div", { class: "blatt konfigurator-hinweis wappen-karte" });
      if (st && window.WAPPEN) {
        const bild = WW.el("div", { class: "wappen-mini", html: window.WAPPEN.svg(st.spec, { groesse: 72, titel: "Dein Wappen" }) });
        karte.append(bild,
          WW.el("div", null,
            WW.el("h3", null, st.fertig ? "🛡 Dein Wappen ist fertig ✔" : "🛡 Dein Wappen"),
            WW.el("p", null, st.fertig ? "Alle Punkte der Checkliste sind erfüllt. Du kannst es jederzeit weiter verändern, speichern oder drucken." : `Checkliste: ${st.punkte} von ${st.gesamt} Punkten erfüllt.`),
            WW.el("a", { class: "knopf haupt", href: "konfigurator.html" }, st.fertig ? "Wappen ansehen" : "Weiter gestalten")));
      } else {
        karte.append(WW.el("div", null,
          WW.el("h3", null, "🛡 Wappenkonfigurator"),
          WW.el("p", null, "Gestalte dein eigenes Wappen nach den Regeln der Heraldik – am besten nach Station 7."),
          WW.el("a", { class: "knopf haupt", href: "konfigurator.html" }, "Konfigurator öffnen")));
      }
      return karte;
    },

    // Freitexte (offene Aufgaben) lokal merken
    leseText(id) { return lesen("ww-text-" + id, ""); },
    speichereText(id, wert) { schreiben("ww-text-" + id, wert); },

    // Kopfleiste mit Schaltern verbinden
    kopfAktualisieren() {
      const knopfEinfach = document.getElementById("schalter-einfach");
      const knopfTheme = document.getElementById("schalter-theme");
      if (knopfEinfach) knopfEinfach.setAttribute("aria-pressed", einstellungen.einfach ? "true" : "false");
      if (knopfTheme) {
        const dunkel = istDunkel();
        knopfTheme.textContent = dunkel ? "☀ Hell" : "☾ Dunkel";
        knopfTheme.setAttribute("aria-label", dunkel ? "Helle Ansicht einschalten" : "Dunkle Ansicht einschalten");
      }
    },

    // kleine Hilfsfunktion zum Erzeugen von Elementen
    el(tag, attrs, ...kinder) {
      const e = document.createElement(tag);
      if (attrs) {
        for (const [k, v] of Object.entries(attrs)) {
          if (v == null || v === false) continue;
          if (k === "class") e.className = v;
          else if (k === "html") e.innerHTML = v;
          else if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v);
          else e.setAttribute(k, v === true ? "" : v);
        }
      }
      for (const k of kinder.flat()) {
        if (k == null || k === false) continue;
        e.append(k instanceof Node ? k : document.createTextNode(String(k)));
      }
      return e;
    },

    mischen(liste) {
      const a = liste.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };

  window.WW = WW;

  // Änderungen aus anderen Tabs übernehmen
  window.addEventListener("storage", e => {
    if (e.key === SCHLUESSEL.fortschritt) {
      fortschritt = lesen(SCHLUESSEL.fortschritt, {});
      document.dispatchEvent(new CustomEvent("ww:fortschritt"));
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const knopfEinfach = document.getElementById("schalter-einfach");
    const knopfTheme = document.getElementById("schalter-theme");
    if (knopfEinfach) knopfEinfach.addEventListener("click", () => {
      WW.setzeEinfach(!einstellungen.einfach);
      WW.kopfAktualisieren();
    });
    if (knopfTheme) knopfTheme.addEventListener("click", WW.wechsleTheme);
    WW.kopfAktualisieren();
    // Höhe der Kopfleiste merken (für mitlaufende Elemente, z. B. Wappen-Vorschau)
    const kopf = document.querySelector(".kopf");
    const kopfHoehe = () => { if (kopf) document.documentElement.style.setProperty("--kopf-hoehe", kopf.offsetHeight + "px"); };
    kopfHoehe();
    window.addEventListener("resize", kopfHoehe);
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", WW.kopfAktualisieren);
    }
  });
})();
