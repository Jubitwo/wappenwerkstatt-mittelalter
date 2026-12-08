/* =========================================================
   Arbeitsblatt anzeigen (M-Niveau oder Einfache Sprache)
   Inhalte: data/arbeitsblatt.js
   ========================================================= */
(function () {
  "use strict";

  // Wappen in einem Container zeichnen (Farbregel prüfen / Wappen beschreiben)
  function wappenZeichnen(box) {
    let liste;
    try { liste = JSON.parse(box.dataset.wappen); } catch (e) { return; }
    const pruefen = box.hasAttribute("data-pruefen");
    const schreiben = box.hasAttribute("data-schreiben");
    box.innerHTML = "";
    liste.forEach((w, i) => {
      const spec = Object.assign({ schild: "dreieck", teilung: "ohne", anzahl: 1 }, w.spec);
      const fig = document.createElement("figure");
      fig.className = "ab-wappen";
      const nr = pruefen ? String.fromCharCode(65 + i) + ") " : "";
      fig.innerHTML = window.WAPPEN.svg(spec, { groesse: 110, titel: w.text }) +
        `<figcaption><b>${nr}</b>${w.text}` +
        (pruefen ? `<span class="ankreuz klein"><span><span class="kasten"></span>hält die Regel ein</span><span><span class="kasten"></span>verstößt gegen die Regel</span></span>` : "") +
        `</figcaption>` +
        (schreiben ? `<div class="zeilen" style="--n:1"></div>` : "");
      box.append(fig);
    });
  }

  function zeigen() {
    const A = window.ARBEITSBLATT;
    const einfach = WW.istEinfach();
    document.getElementById("ab-titel").textContent = WW.t(A.titel);
    document.getElementById("ab-niveau").textContent = einfach ? "Einfache Sprache" : "M-Niveau";
    document.getElementById("ab-hinweis").textContent = WW.t(A.hinweis);
    const pdf = document.getElementById("ab-pdf");
    if (pdf) {
      pdf.href = einfach ? "pdf/arbeitsblatt-einfach.pdf" : "pdf/arbeitsblatt-m.pdf";
      pdf.textContent = einfach ? "⬇ PDF (Einfache Sprache)" : "⬇ PDF (M-Niveau)";
    }
    const ziel = document.getElementById("ab-aufgaben");
    ziel.innerHTML = "";
    A.aufgaben.forEach(a => {
      const sec = document.createElement("section");
      sec.className = "ab-aufgabe";
      sec.innerHTML =
        `<h2 class="ab-h"><span class="ab-nr">${a.nr}</span> ${WW.t(a.titel)}` +
        ` <a class="ab-station" href="station.html?nr=${a.station}">Station ${a.station}</a></h2>` +
        (einfach ? a.g : a.m);
      ziel.append(sec);
    });
    ziel.querySelectorAll("[data-wappen]").forEach(wappenZeichnen);
  }

  document.addEventListener("DOMContentLoaded", () => {
    zeigen();
    document.addEventListener("ww:sprache", zeigen);
    const druck = document.getElementById("ab-drucken");
    if (druck) druck.addEventListener("click", () => window.print());
  });
})();
