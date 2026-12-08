/* =========================================================
   Wappenwerkstatt – Inhalte der Stationen
   Texte: { m: "M-Niveau", g: "Einfache Sprache" }
   Status: "fertig" | "entwurf" | "geplant"
   Fachlich geprüft am: siehe Feld "geprueft" je Station
   ========================================================= */
window.STATIONEN = [
  {
    id: "s1",
    nr: 1,
    status: "entwurf",
    titel: "Wappen heute",
    untertitel: "Wo begegnet uns das Mittelalter?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Am Rathaus, auf der Plakette am Autokennzeichen, auf Vereinslogos: Überall sehen wir Wappen. Woher kommen diese Zeichen – und was haben sie mit dem Mittelalter zu tun?",
      g: "Wappen siehst du an vielen Orten. Woher kommen sie? Und was haben sie mit dem Mittelalter zu tun?"
    },
    bloecke: [
      {
        art: "text",
        titel: "Wappen begegnen uns überall",
        text: {
          m: "Wappen sind dir bestimmt schon oft begegnet: am Rathaus, auf Ortsschildern oder auf der runden Plakette am Autokennzeichen. Auch viele Vereinslogos haben die Form eines Wappens. Ein Wappen ist ein farbiges Zeichen in Form eines Schildes. Es steht für eine Person, eine Familie, eine Stadt oder ein Land. Die Idee stammt aus dem Mittelalter: Die ersten Wappen entstanden im 12. Jahrhundert, also vor fast 900 Jahren.",
          g: "Wappen siehst du an vielen Orten: am Rathaus, am Ortsschild oder am Auto-Kennzeichen. Ein Wappen ist ein Bild auf einem Schild. Es zeigt, zu wem etwas gehört: zu einer Familie, einer Stadt oder einem Land. Die ersten Wappen gab es im Mittelalter. Das war vor fast 900 Jahren, im 12. Jahrhundert."
        },
        bild: {
          id: "zuercher-wappenrolle",
          alt: { m: "Bemalter Pergamentstreifen mit zwei Reihen farbiger Wappenschilde, darüber Helme mit Helmzier und Namen", g: "Alter Pergamentstreifen mit vielen bunten Wappen" },
          unterschrift: {
            m: "Ausschnitt aus der Zürcher Wappenrolle, um 1340 auf Pergament gemalt. Über jedem Schild sitzt ein Helm mit Helmzier, darüber steht der Name, z. B. Böhmen, Ungarn, Österreich, Bayern und Sachsen.",
            g: "Die Zürcher Wappenrolle wurde um 1340 gemalt. Sie zeigt viele Wappen. Über jedem Schild ist ein Helm."
          }
        }
      },
      {
        art: "text",
        titel: "Das Wappen unseres Landes",
        text: {
          m: "Das Landeswappen von Baden-Württemberg zeigt auf goldenem Grund drei schwarze Löwen übereinander. Dieses Bild geht auf die Staufer zurück. Die Staufer waren eine mächtige Adelsfamilie aus Schwaben. Ihre Stammburg stand auf dem Berg Hohenstaufen bei Göppingen. Im 12. und 13. Jahrhundert stellten die Staufer mehrere Könige und Kaiser, zum Beispiel Friedrich I., genannt „Barbarossa“. In einem Zeichen von heute steckt also ein Stück Mittelalter.",
          g: "Das Wappen von Baden-Württemberg zeigt drei schwarze Löwen auf goldenem Grund. Das Bild kommt von den Staufern. Die Staufer waren eine sehr mächtige Familie im Mittelalter. Ihre Burg stand bei Göppingen. Einige Staufer waren sogar Kaiser. Ein Zeichen von heute kommt also aus dem Mittelalter."
        },
        bild: {
          id: "landeswappen-bw",
          klein: true,
          alt: { m: "Kleines Landeswappen von Baden-Württemberg: goldener Schild mit drei schwarzen Löwen, darüber eine Blätterkrone", g: "Wappen von Baden-Württemberg: drei schwarze Löwen auf Gold" },
          unterschrift: {
            m: "Das kleine Landeswappen von Baden-Württemberg (seit 1954). Die Krone aus Blättern kam erst in unserer Zeit dazu – die drei Löwen stammen aus dem Mittelalter.",
            g: "Das Wappen von Baden-Württemberg. Die drei Löwen kommen aus dem Mittelalter."
          }
        }
      },
      {
        art: "text",
        titel: "Wann war das Mittelalter?",
        text: {
          m: "Als Mittelalter bezeichnen wir die Zeit von etwa 500 bis 1500 nach Christus – rund 1000 Jahre. Es beginnt mit dem Ende des Weströmischen Reiches im Jahr 476. Es endet um 1500, weil sich damals vieles grundlegend veränderte: Um 1450 entwickelte Johannes Gutenberg in Mainz den Buchdruck mit beweglichen Metallbuchstaben, 1492 erreichte Christoph Kolumbus Amerika und 1517 begann die Reformation. Historiker teilen das Mittelalter in drei Abschnitte ein: Frühmittelalter (etwa 500–1050), Hochmittelalter (etwa 1050–1250) und Spätmittelalter (etwa 1250–1500). Diese Grenzen sind keine festen Daten, sondern eine grobe Orientierung.",
          g: "Das Mittelalter dauerte ungefähr von 500 bis 1500 nach Christus. Das sind etwa 1000 Jahre. Es beginnt, als das Weströmische Reich zu Ende geht (476). Es endet um 1500. Damals ändert sich viel: Gutenberg erfindet in Mainz den Buchdruck (um 1450), Kolumbus kommt nach Amerika (1492) und die Reformation beginnt (1517). Man teilt das Mittelalter in drei Teile: Frühmittelalter, Hochmittelalter und Spätmittelalter."
        }
      },
      { art: "zeitstrahl" }
    ],
    aufgaben: [
      {
        id: "a1", typ: "mc",
        frage: { m: "Wann entstanden die ersten Wappen?", g: "Wann gab es die ersten Wappen?" },
        optionen: ["um 500 nach Christus", "im 12. Jahrhundert (um 1150)", "um 1500", "im 19. Jahrhundert"],
        richtig: 1,
        tipps: [
          { m: "Lies den ersten Infotext noch einmal.", g: "Lies den ersten Text noch einmal." },
          { m: "Es war vor fast 900 Jahren – also im Hochmittelalter.", g: "Es war vor fast 900 Jahren." }
        ],
        erklaerung: { m: "Die ersten Wappen entstanden im 12. Jahrhundert, also im Hochmittelalter.", g: "Die ersten Wappen gab es im 12. Jahrhundert." }
      },
      {
        id: "a2", typ: "reihenfolge",
        frage: { m: "Bringe die Ereignisse in die richtige zeitliche Reihenfolge. Das früheste Ereignis steht oben.", g: "Was war zuerst? Bringe die Ereignisse in die richtige Reihenfolge. Das Früheste kommt nach oben." },
        info: { m: "Nutze die Pfeile ▲ ▼. Die Jahreszahlen findest du in den Infotexten.", g: "Nutze die Pfeile ▲ ▼. Die Jahreszahlen helfen dir." },
        elemente: [
          { m: "Das Weströmische Reich endet.", g: "476: Das Weströmische Reich endet." },
          { m: "Karl der Große wird zum Kaiser gekrönt (800).", g: "800: Karl der Große wird Kaiser." },
          { m: "Die ersten Wappen entstehen.", g: "um 1150: Die ersten Wappen entstehen." },
          { m: "Gutenberg entwickelt den Buchdruck.", g: "um 1450: Gutenberg erfindet den Buchdruck." },
          { m: "Kolumbus erreicht Amerika.", g: "1492: Kolumbus kommt nach Amerika." },
          { m: "Die Reformation beginnt.", g: "1517: Die Reformation beginnt." }
        ],
        tipps: [
          { m: "Suche zu jedem Ereignis die Jahreszahl im Text „Wann war das Mittelalter?“.", g: "Vergleiche die Jahreszahlen: Die kleinste Zahl kommt nach oben." },
          { m: "Die ersten Wappen entstanden im 12. Jahrhundert – also nach Karl dem Großen, aber lange vor Gutenberg.", g: "Die Wappen (um 1150) kommen nach Karl dem Großen (800)." }
        ],
        erklaerung: { m: "476 → 800 → um 1150 → um 1450 → 1492 → 1517.", g: "476 → 800 → 1150 → 1450 → 1492 → 1517." }
      },
      {
        id: "a3", typ: "zuordnen",
        frage: { m: "Ordne die Ereignisse dem richtigen Abschnitt des Mittelalters zu.", g: "In welchen Teil des Mittelalters gehört das Ereignis?" },
        info: { m: "Frühmittelalter: etwa 500–1050 · Hochmittelalter: etwa 1050–1250 · Spätmittelalter: etwa 1250–1500", g: "Früh: 500–1050 · Hoch: 1050–1250 · Spät: 1250–1500" },
        kategorien: ["Frühmittelalter", "Hochmittelalter", "Spätmittelalter"],
        karten: [
          { text: "Chlodwig wird König der Franken (um 482)", kat: 0 },
          { text: "Karl der Große wird Kaiser (800)", kat: 0 },
          { text: "Die ersten Wappen entstehen (um 1150)", kat: 1 },
          { text: "Friedrich I. Barbarossa wird Kaiser (1155)", kat: 1 },
          { text: "Die Pest wütet in Europa (1347–1351)", kat: 2 },
          { text: "Gutenberg druckt mit beweglichen Buchstaben (um 1450)", kat: 2 }
        ],
        tipps: [
          { m: "Schau dir bei jedem Kärtchen die Jahreszahl an und vergleiche sie mit den Zeitangaben über den Kästen.", g: "Schau auf die Jahreszahl. Liegt sie zwischen 500 und 1050? Dann ist es Frühmittelalter." },
          { m: "Zwei Ereignisse liegen vor 1050, zwei zwischen 1050 und 1250, zwei nach 1250.", g: "In jeden Kasten gehören genau zwei Kärtchen." }
        ],
        erklaerung: { m: "Frühmittelalter: Chlodwig, Karl der Große · Hochmittelalter: erste Wappen, Barbarossa · Spätmittelalter: Pest, Gutenberg.", g: "Früh: Chlodwig, Karl · Hoch: Wappen, Barbarossa · Spät: Pest, Gutenberg." }
      },
      {
        id: "a4", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort für jede Lücke." },
        text: "Das Landeswappen von Baden-Württemberg zeigt drei schwarze [[Löwen|Löwe]] auf goldenem Grund. Das Bild geht auf die [[Staufer|Staufern]] zurück, eine mächtige [[Adelsfamilie|Familie|Adelsgeschlecht|Adelsgeschlechter]] des Mittelalters. Die ersten Wappen entstanden im [[12.|12|zwölften]] Jahrhundert. Das Mittelalter dauerte etwa von 500 bis [[1500]] nach Christus.",
        ablenker: ["Adler", "Römer", "15.", "1800"],
        tipps: [
          { m: "Alle Antworten stehen in den Texten „Das Wappen unseres Landes“ und „Wann war das Mittelalter?“.", g: "Lies die Texte oben noch einmal." },
          { m: "Das Tier auf dem Landeswappen ist auch der „König der Tiere“.", g: "Das Tier ist der „König der Tiere“." }
        ],
        erklaerung: { m: "Löwen – Staufer – Adelsfamilie – 12. – 1500.", g: "Löwen – Staufer – Adelsfamilie – 12. – 1500." }
      },
      {
        id: "a5", typ: "offen",
        frage: { m: "Stelle eine Vermutung auf: Warum brauchten Ritter im Mittelalter überhaupt Wappen?", g: "Was glaubst du: Warum brauchten Ritter ein Wappen?" },
        bild: {
          id: "manesse-hartmann",
          klein: true,
          alt: { m: "Mittelalterliche Buchmalerei: Ritter zu Pferd mit Lanze und Fahne, geschlossenem Helm mit Adlerkopf und blauem Schild mit weißen Adlerköpfen; auch die Pferdedecke zeigt dieses Muster", g: "Bild eines Ritters auf einem Pferd. Sein Helm verdeckt das Gesicht. Auf Schild, Fahne und Pferd sind weiße Adlerköpfe auf Blau." },
          unterschrift: {
            m: "Der Dichter und Ritter Hartmann von Aue in der „Manessischen Liederhandschrift“ (Codex Manesse), gemalt zwischen 1305 und 1315 – also rund 100 Jahre nach seinem Leben. Achte auf Helm, Schild, Fahne und Pferdedecke.",
            g: "Der Ritter Hartmann von Aue. Das Bild wurde vor über 700 Jahren gemalt. Schau dir Helm, Schild und Pferd genau an."
          }
        },
        info: { m: "Schau dir das Bild genau an. Es gibt hier noch kein Richtig oder Falsch. Ob deine Vermutung stimmt, findest du in den Stationen 5 und 7 heraus.", g: "Schau dir das Bild an. Schreibe deine Idee auf. Später prüfst du, ob sie stimmt." },
        kriterien: [
          { m: "Ritter trugen Helme, die das Gesicht fast ganz verdeckten. Man konnte sie daran nicht erkennen.", g: "Der Helm verdeckte das Gesicht. Man konnte den Ritter nicht erkennen." },
          { m: "Im Kampf und beim Turnier musste man Freund und Gegner unterscheiden können.", g: "Im Kampf musste man wissen: Wer ist Freund, wer ist Feind?" },
          { m: "Ein Wappen zeigte, zu welcher Familie jemand gehört – und damit auch Herkunft und Ansehen.", g: "Das Wappen zeigte, aus welcher Familie jemand kommt." }
        ]
      },
      {
        id: "a6", typ: "analog",
        frage: { m: "Wappen-Detektiv (bis zur nächsten Stunde)", g: "Wappen-Detektiv (bis zur nächsten Stunde)" },
        schritte: [
          { m: "Suche drei Wappen in deiner Umgebung: z. B. am Rathaus, auf dem Ortsschild, an einer Kirche, auf der Plakette am Kennzeichen oder als Vereinslogo.", g: "Suche drei Wappen: am Rathaus, am Ortsschild, am Auto-Kennzeichen oder bei einem Verein." },
          { m: "Zeichne eines davon grob in dein Heft und male es farbig aus.", g: "Male ein Wappen in dein Heft." },
          { m: "Notiere: Wo hast du es gefunden? Wofür steht es (Land, Stadt, Familie, Verein)?", g: "Schreibe dazu: Wo war es? Für wen steht es?" }
        ]
      },
      {
        id: "a7", typ: "analog",
        frage: { m: "Ins Heft: Zeitstrahl des Mittelalters", g: "Ins Heft: Zeitstrahl" },
        schritte: [
          { m: "Zeichne einen Zeitstrahl von 400 bis 1600 (1 cm = 50 Jahre, also 24 cm – oder quer über eine Doppelseite).", g: "Zeichne eine lange Linie. Schreibe links 400 und rechts 1600 an." },
          { m: "Markiere farbig Früh-, Hoch- und Spätmittelalter.", g: "Male die drei Teile in drei Farben an." },
          { m: "Trage diese Ereignisse ein: 476, 800, um 1150, um 1450, 1492.", g: "Schreibe diese Jahre dazu: 476, 800, 1150, 1450, 1492." }
        ]
      }
    ],
    merke: {
      m: [
        "Das Mittelalter dauerte etwa von 500 bis 1500 – vom Ende des Weströmischen Reiches bis zu großen Umbrüchen wie Buchdruck, Entdeckung Amerikas und Reformation.",
        "Es wird in Früh-, Hoch- und Spätmittelalter eingeteilt.",
        "Wappen entstanden im 12. Jahrhundert. Viele Wappen von heute, z. B. das Landeswappen Baden-Württembergs, haben ihren Ursprung im Mittelalter."
      ],
      g: [
        "Das Mittelalter dauerte etwa von 500 bis 1500.",
        "Es hat drei Teile: Früh-, Hoch- und Spätmittelalter.",
        "Die ersten Wappen gab es im 12. Jahrhundert. Das Wappen von Baden-Württemberg kommt aus dem Mittelalter."
      ]
    }
  },

  // ---------- geplante Stationen (Inhalte folgen) ----------
  { id: "s2", nr: 2, status: "geplant", titel: "Die Ständeordnung", untertitel: "Wer betet, wer kämpft, wer arbeitet?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Im Mittelalter entschied meist die Geburt über das ganze Leben. Wie war die Gesellschaft aufgebaut – und wie gut erklärt die bekannte „Ständepyramide“ das?", g: "Im Mittelalter bestimmte die Geburt dein Leben. Wie war die Gesellschaft aufgebaut?" } },
  { id: "s3", nr: 3, status: "geplant", titel: "Bauern & Grundherrschaft", untertitel: "Wie lebten die meisten Menschen?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Rund neun von zehn Menschen lebten auf dem Land. Wem gehörte das Land, das sie bestellten – und was mussten sie dafür leisten?", g: "Die meisten Menschen waren Bauern. Wem gehörte ihr Land? Was mussten sie abgeben?" } },
  { id: "s4", nr: 4, status: "geplant", titel: "Kirche & Kloster", untertitel: "Welche Rolle spielte die Kirche?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Die Kirche begleitete die Menschen von der Taufe bis zum Tod. Welche Macht hatte sie – und wie lebten Mönche und Nonnen im Kloster?", g: "Die Kirche war im Mittelalter sehr wichtig. Wie lebten Mönche und Nonnen?" } },
  { id: "s5", nr: 5, status: "geplant", titel: "Adel, Lehnswesen & Ritter", untertitel: "Wer schützte wen – und warum?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Könige konnten ihr Reich nicht allein regieren. Wie band das Lehnswesen Adlige an den König – und wie wurde man Ritter?", g: "Der König brauchte Helfer. Wie funktionierte das? Und wie wurde man Ritter?" } },
  { id: "s6", nr: 6, status: "geplant", titel: "Die Burg", untertitel: "Wie lebte man auf einer Burg wirklich?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Burgen wirken heute romantisch. Wozu dienten sie wirklich – und wie sah der Alltag hinter den Mauern aus?", g: "Wozu baute man Burgen? Wie lebte man dort?" } },
  { id: "s7", nr: 7, status: "geplant", titel: "Heraldik-Schule", untertitel: "Nach welchen Regeln entsteht ein Wappen?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Wappen folgen festen Regeln, damit man sie auch aus der Ferne erkennt. Welche Regeln sind das – und wie beschreibt man ein Wappen in Worten?", g: "Für Wappen gibt es Regeln. Welche sind das?" } },
  { id: "s8", nr: 8, status: "geplant", titel: "Wappenwerkstatt", untertitel: "Dein eigenes Wappen – und wer durfte eigentlich eines führen?", dauer: "1 Unterrichtsstunde",
    leitfrage: { m: "Jetzt gestaltest du dein eigenes Wappen nach den Regeln der Heraldik. Und zum Schluss: Hatten wirklich nur Ritter Wappen?", g: "Jetzt machst du dein eigenes Wappen. Und: Hatten nur Ritter Wappen?" } }
];
