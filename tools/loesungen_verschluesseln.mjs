/*
  Verschlüsselt die Lösungen des Arbeitsblatts und schreibt data/loesungen.js.

  Aufruf (Node 18 oder neuer):
    node tools/loesungen_verschluesseln.mjs /pfad/zu/loesungen-klartext.json

  Die Klartext-Datei (Lösungen + Antworten auf die Freischalt-Fragen) gehört NICHT ins
  Repository – sonst wären die Lösungen öffentlich lesbar. Sie liegt bei der Lehrkraft.

  Verfahren: Die Lösungen werden mit einem zufälligen Schlüssel (AES-GCM, 256 Bit) verschlüsselt.
  Dieser Schlüssel wird für jede erlaubte Antwort jeder Frage noch einmal verschlüsselt –
  mit einem Schlüssel, der per PBKDF2 (SHA-256) aus der normalisierten Antwort abgeleitet wird.
  Nur wer eine richtige Antwort eingibt, kann die Lösungen entschlüsseln (js/loesungen.js).
*/
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RUNDEN = 120000;
const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");

// MUSS mit normalisieren() in js/loesungen.js übereinstimmen
export function normalisieren(s) {
  return String(s || "").toLowerCase().trim()
    .replace(/^(der|die|das|den|dem|des|ein|eine|einen)\s+/, "")
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

const b64 = u8 => Buffer.from(u8).toString("base64");
const enc = new TextEncoder();

async function kek(antwort, salz) {
  const basis = await crypto.subtle.importKey("raw", enc.encode(antwort), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salz, iterations: RUNDEN, hash: "SHA-256" },
    basis, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
}

const pfad = process.argv[2];
if (!pfad) { console.error("Bitte Pfad zur Klartext-Datei angeben."); process.exit(1); }
const klar = JSON.parse(readFileSync(pfad, "utf8"));

const dek = crypto.getRandomValues(new Uint8Array(32));
const dekKey = await crypto.subtle.importKey("raw", dek, "AES-GCM", false, ["encrypt"]);
const iv = crypto.getRandomValues(new Uint8Array(12));
const inhalt = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, dekKey, enc.encode(JSON.stringify(klar.loesungen))));

const fragen = [];
for (const f of klar.fragen) {
  const varianten = [...new Set(f.antworten.map(normalisieren))].filter(Boolean);
  const schloesser = [];
  for (const v of varianten) {
    const salz = crypto.getRandomValues(new Uint8Array(16));
    const iv2 = crypto.getRandomValues(new Uint8Array(12));
    const k = await kek(v, salz);
    const w = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv2 }, k, dek));
    schloesser.push({ s: b64(salz), i: b64(iv2), w: b64(w) });
  }
  // Reihenfolge mischen, damit die Anzahl/Reihenfolge der Varianten nichts verrät
  schloesser.sort(() => Math.random() - .5);
  fragen.push({ station: f.station, frage: f.frage, schloesser });
}

const daten = { runden: RUNDEN, iv: b64(iv), inhalt: b64(inhalt), fragen };
writeFileSync(join(WURZEL, "data", "loesungen.js"),
  "/* Verschlüsselte Lösungen zum Arbeitsblatt – erzeugt mit tools/loesungen_verschluesseln.mjs.\n" +
  "   Nicht von Hand ändern. Entschlüsselung nur mit der richtigen Antwort auf eine der Fragen. */\n" +
  "window.LOESUNGEN = " + JSON.stringify(daten, null, 1) + ";\n");
console.log("geschrieben:", fragen.length, "Fragen,", fragen.reduce((a, f) => a + f.schloesser.length, 0), "Schlösser");
