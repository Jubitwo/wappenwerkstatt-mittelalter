/* =========================================================
   Lösungen zum Arbeitsblatt freischalten
   Die Lösungen liegen verschlüsselt in data/loesungen.js.
   Die richtige Antwort auf eine Frage aus den Infotexten ist der Schlüssel.
   Nichts wird gespeichert: Nach dem Neuladen muss man wieder eine Frage beantworten.
   ========================================================= */
(function () {
  "use strict";

  // MUSS mit normalisieren() in tools/loesungen_verschluesseln.mjs übereinstimmen
  function normalisieren(s) {
    return String(s || "").toLowerCase().trim()
      .replace(/^(der|die|das|den|dem|des|ein|eine|einen)\s+/, "")
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]/g, "");
  }

  const ausB64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const enc = new TextEncoder();

  async function oeffnen(antwort, frage) {
    const L = window.LOESUNGEN;
    const basis = await crypto.subtle.importKey("raw", enc.encode(antwort), "PBKDF2", false, ["deriveKey"]);
    for (const s of frage.schloesser) {
      try {
        const k = await crypto.subtle.deriveKey(
          { name: "PBKDF2", salt: ausB64(s.s), iterations: L.runden, hash: "SHA-256" },
          basis, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        const dek = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ausB64(s.i) }, k, ausB64(s.w));
        const dekKey = await crypto.subtle.importKey("raw", dek, "AES-GCM", false, ["decrypt"]);
        const klar = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ausB64(L.iv) }, dekKey, ausB64(L.inhalt));
        return JSON.parse(new TextDecoder().decode(klar));
      } catch (e) { /* passt nicht – nächstes Schloss probieren */ }
    }
    return null;
  }

  let nr = 0;          // aktuelle Frage
  let loesungen = null; // nach dem Freischalten (nur im Arbeitsspeicher)

  function frageZeigen() {
    const f = window.LOESUNGEN.fragen[nr];
    document.getElementById("lf-frage").textContent = WW.t(f.frage);
    const hin = document.getElementById("lf-hinweis");
    hin.innerHTML = "";
    hin.append("Tipp: Lies in ", WW.el("a", { href: `station.html?nr=${f.station}` }, `Station ${f.station}`), " nach.");
  }

  function loesungenZeigen() {
    const ziel = document.getElementById("lf-loesungen");
    ziel.innerHTML = "";
    const einfach = WW.istEinfach();
    document.getElementById("lf-niveau").textContent = einfach ? "Einfache Sprache" : "M-Niveau";
    loesungen.forEach(l => {
      const sec = document.createElement("section");
      sec.className = "ab-aufgabe";
      sec.innerHTML = `<h2 class="ab-h"><span class="ab-nr">${l.nr}</span> ${WW.t(l.titel)}</h2>` + (einfach ? l.g : l.m);
      ziel.append(sec);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const L = window.LOESUNGEN;
    const meldung = document.getElementById("lf-meldung");
    const feld = document.getElementById("lf-antwort");
    const knopf = document.getElementById("lf-pruefen");

    if (!L || !window.crypto || !crypto.subtle) {
      meldung.className = "rueckmeldung zeigen schlecht";
      meldung.textContent = "Dein Browser kann die Lösungen hier nicht öffnen. Öffne die Seite bitte über die Internetadresse (https://…) in einem aktuellen Browser.";
      knopf.disabled = true;
      return;
    }
    nr = Math.floor(Math.random() * L.fragen.length);
    frageZeigen();

    document.getElementById("lf-andere").addEventListener("click", () => {
      nr = (nr + 1 + Math.floor(Math.random() * (L.fragen.length - 1))) % L.fragen.length;
      feld.value = ""; meldung.textContent = ""; meldung.className = "rueckmeldung";
      frageZeigen(); feld.focus();
    });

    document.getElementById("lf-form").addEventListener("submit", async e => {
      e.preventDefault();
      const antwort = normalisieren(feld.value);
      if (!antwort) { feld.focus(); return; }
      knopf.disabled = true; meldung.className = "rueckmeldung zeigen tipp"; meldung.textContent = "Der Herold prüft deine Antwort …";
      const ergebnis = await oeffnen(antwort, L.fragen[nr]);
      knopf.disabled = false;
      if (!ergebnis) {
        meldung.className = "rueckmeldung zeigen schlecht";
        meldung.textContent = `Das stimmt leider nicht. Lies noch einmal in Station ${L.fragen[nr].station} nach – oder lass dir eine andere Frage geben.`;
        return;
      }
      loesungen = ergebnis;
      document.getElementById("lf-tor").hidden = true;
      document.getElementById("lf-bereich").hidden = false;
      loesungenZeigen();
      document.getElementById("lf-bereich").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.getElementById("lf-drucken").addEventListener("click", () => window.print());
    document.addEventListener("ww:sprache", () => { frageZeigen(); if (loesungen) loesungenZeigen(); });
  });
})();
