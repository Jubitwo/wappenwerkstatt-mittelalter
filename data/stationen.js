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

  // =====================================================================
  // STATION 2 – Die Ständeordnung
  // =====================================================================
  {
    id: "s2", nr: 2, status: "entwurf",
    titel: "Die Ständeordnung",
    untertitel: "Wer betet, wer kämpft, wer arbeitet?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Im Mittelalter entschied meist schon die Geburt über das ganze Leben. Wie stellten sich die Menschen damals die Ordnung der Gesellschaft vor – und wie gut erklärt die bekannte „Ständepyramide“ diese Ordnung?",
      g: "Im Mittelalter bestimmte die Geburt dein ganzes Leben. Wie war die Gesellschaft aufgebaut?"
    },
    bloecke: [
      {
        art: "text", titel: "Drei Stände – eine Ordnung von Gott?",
        text: {
          m: "Viele Menschen im Mittelalter glaubten, Gott habe jedem Menschen einen festen Platz in der Welt gegeben. Um das Jahr 1025 schrieb Bischof Adalbero von Laon in Frankreich, die Christenheit bestehe aus drei Gruppen: Die einen beten, die anderen kämpfen, die dritten arbeiten. Diese Gruppen nennt man Stände.\n\nJeder Stand hatte eine Aufgabe für alle: Die Geistlichen (Priester, Mönche, Nonnen) beteten für das Seelenheil aller Menschen. Der Adel – Fürsten und Ritter – sollte das Land mit Waffen schützen. Die Bauern arbeiteten und ernährten mit ihrer Arbeit alle anderen.\n\nIn welchen Stand man gehörte, bestimmte meist die Geburt. Ein Aufstieg war schwer. Am ehesten gelang er über die Kirche, etwa als Mönch oder Priester. Die hohen Ämter der Kirche, zum Beispiel Bischof, bekamen aber fast immer Adlige.",
          g: "Viele Menschen im Mittelalter glaubten: Gott gibt jedem Menschen einen festen Platz. Um das Jahr 1025 schrieb ein Bischof: Es gibt drei Gruppen. Die einen beten, die anderen kämpfen, die dritten arbeiten. Diese Gruppen heißen Stände.\n\nDie Geistlichen beten für alle. Die Adligen und Ritter schützen alle mit Waffen. Die Bauern arbeiten und machen das Essen für alle.\n\nIn welchen Stand man kam, bestimmte die Geburt. Aufsteigen war sehr schwer. Manchmal ging es über die Kirche, zum Beispiel als Mönch."
        },
        bild: {
          id: "staendeordnung",
          alt: { m: "Holzschnitt: Christus thront auf einem Regenbogen. Links stehen Papst und Geistliche, rechts Kaiser und Fürsten, unten arbeiten zwei Bauern mit Hacke und Spaten.", g: "Altes Bild: oben Jesus, links Geistliche, rechts Kaiser und Fürsten, unten zwei Bauern bei der Arbeit." },
          unterschrift: {
            m: "Holzschnitt aus dem Buch „Prognosticatio“ von Johannes Lichtenberger (1488). Christus segnet die drei Stände. Die lateinischen Worte bedeuten: „Tu supplex ora“ – Du bete demütig (links, Geistliche), „Tu protege“ – Du schütze (rechts, Kaiser und Fürsten), „Tuque labora“ – Und du arbeite (unten, Bauern).",
            g: "Ein Bild aus dem Jahr 1488. Oben Jesus. Links die Geistlichen: „Du bete!“ Rechts Kaiser und Fürsten: „Du schütze!“ Unten die Bauern: „Und du arbeite!“"
          }
        }
      },
      {
        art: "text", titel: "Ein Modell aus unserer Zeit: die Ständepyramide",
        text: {
          m: "In Schulbüchern wird die Gesellschaft des Mittelalters oft als Pyramide gezeichnet: oben der König, darunter die Fürsten, dann Ritter und niedere Geistliche, ganz unten die vielen Bauern. Diese Pyramide ist ein Modell aus heutiger Zeit. Sie zeigt gut, dass wenige oben viel Macht hatten und viele unten wenig.\n\nAber ein Modell vereinfacht immer. Die Pyramide zeigt zum Beispiel nicht, dass es ab dem 12. Jahrhundert immer mehr Städte mit Bürgern, Händlern und Handwerkern gab. Auch Juden, die in vielen Städten lebten, fehlen. Und innerhalb eines Standes gab es große Unterschiede: Es gab reiche und arme Bauern, mächtige Fürsten und arme Ritter.",
          g: "In Schulbüchern sieht man oft eine Pyramide: oben der König, ganz unten die Bauern. Diese Pyramide ist ein Modell aus unserer Zeit. Sie zeigt: Wenige oben hatten viel Macht, viele unten hatten wenig.\n\nAber die Pyramide zeigt nicht alles. Es fehlen zum Beispiel die Bürger in den Städten. Und es gab reiche und arme Bauern."
        },
        grafik: "staendepyramide"
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "zuordnen",
        frage: { m: "Ordne die Personen dem richtigen Stand zu.", g: "Zu welchem Stand gehört die Person?" },
        kategorien: ["Beter (Geistliche)", "Kämpfer (Adel)", "Arbeiter (Bauern)"],
        karten: [
          { text: "Abt eines Klosters", kat: 0 }, { text: "Nonne", kat: 0 }, { text: "Dorfpfarrer", kat: 0 },
          { text: "Herzog", kat: 1 }, { text: "Ritter", kat: 1 }, { text: "Graf", kat: 1 },
          { text: "Bauer mit Ochsengespann", kat: 2 }, { text: "Magd auf einem Bauernhof", kat: 2 }
        ],
        tipps: [
          { m: "Frage dich bei jeder Person: Betet sie, kämpft sie oder arbeitet sie auf dem Feld?", g: "Betet die Person? Kämpft sie? Arbeitet sie auf dem Hof?" },
          { m: "Herzöge und Grafen gehören zum Adel – auch wenn sie selten selbst kämpften.", g: "Herzog und Graf sind Adlige." }
        ],
        erklaerung: { m: "Geistliche: Abt, Nonne, Dorfpfarrer · Adel: Herzog, Ritter, Graf · Bauern: Bauer, Magd.", g: "Beter: Abt, Nonne, Pfarrer · Kämpfer: Herzog, Ritter, Graf · Arbeiter: Bauer, Magd." }
      },
      {
        id: "a2", typ: "mc",
        frage: { m: "Schau dir den Holzschnitt an. Was ruft Christus den Fürsten auf der rechten Seite zu: „Tu protege“?", g: "Im Bild steht bei den Fürsten „Tu protege“. Was heißt das?" },
        optionen: ["Du bete demütig!", "Du schütze!", "Und du arbeite!", "Du herrsche allein!"],
        richtig: 1,
        tipps: [{ m: "Lies die Bildunterschrift unter dem Holzschnitt.", g: "Lies den Text unter dem Bild." }, { m: "Welche Aufgabe hatte der Adel in der Ständeordnung?", g: "Was sollte der Adel tun?" }],
        erklaerung: { m: "„Tu protege“ heißt „Du schütze!“ – das war die Aufgabe des Adels.", g: "„Tu protege“ heißt „Du schütze!“" }
      },
      {
        id: "a3", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort." },
        text: "Um das Jahr [[1025]] beschrieb Bischof Adalbero von Laon die Christenheit in drei Gruppen: Die einen [[beten]], die anderen [[kämpfen|kaempfen]], die dritten [[arbeiten]]. In welchen Stand man gehörte, bestimmte meist die [[Geburt]].",
        ablenker: ["1500", "wählen", "Schule"],
        tipps: [{ m: "Alle Antworten stehen im Text „Drei Stände – eine Ordnung von Gott?“.", g: "Lies den ersten Text noch einmal." }],
        erklaerung: { m: "1025 – beten – kämpfen – arbeiten – Geburt.", g: "1025 – beten – kämpfen – arbeiten – Geburt." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Die Ständepyramide ist ein vereinfachtes Modell. Welche Gruppe fehlt in ihr?", g: "Wer fehlt in der Pyramide?" },
        optionen: ["die Bauern", "die Bürger in den Städten", "die Ritter", "der König"],
        richtig: 1,
        tipps: [{ m: "Lies den Text „Ein Modell aus unserer Zeit“.", g: "Lies den zweiten Text." }, { m: "Die gesuchte Gruppe lebte nicht auf dem Land.", g: "Diese Menschen lebten in Städten." }],
        erklaerung: { m: "Die Bürger der Städte – Händler und Handwerker – passen nicht in die einfache Pyramide. Ihre Zahl wuchs ab dem 12. Jahrhundert stark.", g: "Die Bürger in den Städten fehlen." }
      },
      {
        id: "a5", typ: "offen",
        frage: { m: "Die Ständeordnung sei gerecht, weil jeder Stand eine wichtige Aufgabe habe – so sahen es Geistliche und Adlige. Was hätte ein Bauer darauf antworten können? Begründe.", g: "Ein Bischof sagt: „Die Ordnung ist gerecht. Jeder hat eine Aufgabe.“ Was sagt ein Bauer dazu? Schreibe zwei Sätze." },
        kriterien: [
          { m: "Die Bauern trugen die schwerste Last: harte Arbeit und viele Abgaben.", g: "Die Bauern arbeiten am meisten und müssen viel abgeben." },
          { m: "Die Ordnung nützte vor allem Adel und Kirche.", g: "Adel und Kirche haben mehr davon." },
          { m: "Wer die Ordnung beschrieb (ein Bischof), gehörte selbst zu den oberen Ständen – auf die Sichtweise achten!", g: "Der Bischof gehört selbst zu den Oberen." },
          { m: "Möglich ist auch: Der Bauer war auf den Schutz durch den Adel angewiesen – es gab also auch ein Geben und Nehmen.", g: "Der Bauer braucht aber auch Schutz." }
        ]
      },
      {
        id: "a6", typ: "analog",
        frage: { m: "Standbild in Dreiergruppen", g: "Standbild zu dritt" },
        schritte: [
          { m: "Bildet Dreiergruppen. Jede Person übernimmt einen Stand: Beter, Kämpfer oder Arbeiter.", g: "Geht zu dritt zusammen. Jeder ist ein Stand: Beter, Kämpfer oder Arbeiter." },
          { m: "Baut zusammen ein Standbild (ohne Worte, wie ein Foto), das die Ständeordnung zeigt. Die Klasse rät, wer welcher Stand ist.", g: "Stellt euch wie ein Foto auf. Die anderen raten." },
          { m: "Besprecht danach: Wer steht oben, wer unten? Wie hat sich das angefühlt? Schreibe zwei Sätze ins Heft.", g: "Wer stand oben? Wer unten? Schreibe zwei Sätze ins Heft." }
        ]
      }
    ],
    merke: {
      m: [
        "Nach mittelalterlicher Vorstellung gab es drei Stände: Geistliche (beten), Adel (schützen/kämpfen), Bauern (arbeiten).",
        "Die Zugehörigkeit zu einem Stand bestimmte meist die Geburt; Aufstieg war schwer.",
        "Die Ständepyramide ist ein heutiges, vereinfachtes Modell. Sie zeigt z. B. die Bürger der Städte nicht."
      ],
      g: [
        "Es gab drei Stände: Geistliche beten, Adlige kämpfen, Bauern arbeiten.",
        "Die Geburt bestimmte den Stand.",
        "Die Pyramide ist ein Modell. Sie zeigt nicht alles."
      ]
    }
  },

  // =====================================================================
  // STATION 3 – Bauern & Grundherrschaft
  // =====================================================================
  {
    id: "s3", nr: 3, status: "entwurf",
    titel: "Bauern & Grundherrschaft",
    untertitel: "Wie lebten die meisten Menschen?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Die allermeisten Menschen im Mittelalter waren Bauern. Wem gehörte das Land, das sie bestellten – und was mussten sie dafür leisten?",
      g: "Die meisten Menschen waren Bauern. Wem gehörte ihr Land? Was mussten sie geben?"
    },
    bloecke: [
      {
        art: "text", titel: "Leben in der Grundherrschaft",
        text: {
          m: "Im Mittelalter lebte der weitaus größte Teil der Menschen auf dem Land und arbeitete in der Landwirtschaft. Das Land gehörte meist nicht den Bauern, sondern einem Grundherrn. Grundherren waren Adlige, Klöster, Bischöfe oder der König.\n\nDer Grundherr überließ den Bauern einen Hof mit Äckern. Dafür mussten sie Abgaben leisten: einen Teil der Ernte, Tiere, Eier oder Käse, später oft auch Geld. Außerdem mussten sie Frondienste leisten, also an bestimmten Tagen ohne Lohn auf den Feldern des Herrenhofs arbeiten, pflügen, ernten oder Fuhren fahren. Der Grundherr musste seine Bauern dafür schützen und bei Streit Recht sprechen.\n\nViele Bauern waren hörig, also unfrei: Sie durften ihren Hof nicht ohne Erlaubnis verlassen und brauchten die Zustimmung des Herrn, um zu heiraten. Es gab aber auch freie Bauern. Nicht alle Bauern waren also gleich.",
          g: "Im Mittelalter waren fast alle Menschen Bauern. Das Land gehörte aber meist einem Grundherrn. Das waren Adlige, Klöster oder Bischöfe.\n\nDer Grundherr gab den Bauern einen Hof und Felder. Dafür mussten die Bauern einen Teil der Ernte abgeben, auch Tiere, Eier oder Käse. Sie mussten auch ohne Lohn für den Grundherrn arbeiten. Das heißt Frondienst. Der Grundherr musste die Bauern dafür schützen.\n\nViele Bauern waren unfrei. Sie durften ihren Hof nicht einfach verlassen. Zum Heiraten brauchten sie die Erlaubnis des Herrn. Es gab aber auch freie Bauern."
        },
        bild: {
          id: "tres-riches-maerz",
          klein: true,
          alt: { m: "Buchmalerei: Ein Bauer pflügt mit zwei Ochsen, daneben Menschen im Weinberg, im Hintergrund eine prächtige Burg mit Türmen", g: "Bild: Ein Bauer pflügt mit zwei Ochsen. Hinten steht eine große Burg." },
          unterschrift: {
            m: "Monatsbild „März“ aus dem Stundenbuch „Très Riches Heures“ des Herzogs von Berry (Frankreich, gemalt um 1412–1416, vollendet um 1440). Ein Bauer pflügt mit zwei Ochsen, andere arbeiten im Weinberg. Im Hintergrund die Burg Lusignan des Herzogs. Achtung: Das Buch war ein teures Prachtbuch für einen Herzog.",
            g: "Ein Bild aus einem Buch für einen Herzog (um 1415). Ein Bauer pflügt mit Ochsen. Hinten die Burg des Herzogs."
          }
        }
      },
      {
        art: "text", titel: "Der Zehnt – eine Abgabe an die Kirche",
        text: {
          m: "Zusätzlich zu den Abgaben an den Grundherrn verlangte die Kirche den Zehnt. Ursprünglich war das ein Zehntel der Ernte und des Nachwuchses beim Vieh. Mit dem Zehnt sollten Pfarrer, Kirchenbau und die Versorgung von Armen bezahlt werden. Später gelangten Zehntrechte oft auch in die Hände weltlicher Herren.",
          g: "Die Bauern mussten auch der Kirche etwas geben: den Zehnt. Das war ein Zehntel der Ernte. Davon wurden Pfarrer und Kirchen bezahlt."
        }
      },
      {
        art: "text", titel: "Die Dreifelderwirtschaft",
        text: {
          m: "Im Hochmittelalter setzte sich in vielen Gegenden die Dreifelderwirtschaft durch. Die Ackerfläche eines Dorfes wurde in drei große Felder geteilt. Auf einem wuchs Wintergetreide, auf dem zweiten Sommergetreide, das dritte lag brach: Es ruhte ein Jahr lang und diente als Weide. Jedes Jahr wechselte die Nutzung.\n\nDer Vorteil: Vorher hatte oft die Hälfte des Ackers brach gelegen, jetzt nur noch ein Drittel. So wurde mehr geerntet. Und weil zu zwei Zeiten gesät wurde, war das Risiko kleiner, dass eine ganze Ernte verloren ging.",
          g: "Die Felder eines Dorfes wurden in drei Teile geteilt. Auf einem Teil wuchs Wintergetreide, auf dem zweiten Sommergetreide. Der dritte Teil ruhte. Das heißt Brache. Jedes Jahr wurde gewechselt.\n\nSo gab es mehr Ernte als vorher. Denn nur noch ein Drittel der Felder ruhte."
        },
        grafik: "dreifelder"
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "zuordnen",
        frage: { m: "Grundherrschaft: Was musste der Bauer leisten, was musste der Grundherr tun?", g: "Was macht der Bauer? Was macht der Grundherr?" },
        kategorien: ["Der Bauer muss …", "Der Grundherr muss oder gibt …"],
        karten: [
          { text: "einen Teil der Ernte abgeben", kat: 0 }, { text: "Frondienst auf dem Herrenhof leisten", kat: 0 },
          { text: "um Erlaubnis zum Heiraten bitten", kat: 0 }, { text: "Land zur Bewirtschaftung überlassen", kat: 1 },
          { text: "bei Überfällen Schutz bieten", kat: 1 }, { text: "bei Streit Recht sprechen", kat: 1 }
        ],
        tipps: [{ m: "Lies den Text „Leben in der Grundherrschaft“.", g: "Lies den ersten Text." }, { m: "Der Grundherr gibt Land und Schutz – der Bauer gibt Arbeit und Abgaben.", g: "Der Herr gibt Land und Schutz." }],
        erklaerung: { m: "Bauer: Abgaben, Frondienst, Heiratserlaubnis einholen · Grundherr: Land überlassen, Schutz, Recht sprechen.", g: "Bauer: abgeben, arbeiten, fragen · Herr: Land geben, schützen, Recht sprechen." }
      },
      {
        id: "a2", typ: "luecke",
        frage: { m: "Rechne: Was bleibt einer Bauernfamilie?", g: "Rechne aus. Schreibe die Zahl in die Lücke." },
        info: { m: "Rechne im Heft mit. Schreibe nur die Zahl in die Lücke.", g: "Rechne im Heft. Schreibe nur die Zahl." },
        text: "Ein Bauer erntet 60 Sack Getreide. Als Zehnt bekommt die Kirche ein Zehntel, also [[6]] Sack. An den Grundherrn gibt er 15 Sack ab. 15 Sack muss er als Saatgut für das nächste Jahr aufheben. Für seine Familie bleiben [[24]] Sack.",
        tipps: [{ m: "Ein Zehntel von 60 rechnest du so: 60 : 10.", g: "60 geteilt durch 10." }, { m: "Ziehe von 60 alles ab: Zehnt, Abgabe an den Grundherrn und Saatgut.", g: "60 − 6 − 15 − 15 = ?" }],
        erklaerung: { m: "60 : 10 = 6 Sack Zehnt. 60 − 6 − 15 − 15 = 24 Sack für die Familie – weniger als die Hälfte der Ernte. (Die Zahlen sind ein Rechenbeispiel.)", g: "Zehnt: 6 Sack. Für die Familie: 24 Sack." }
      },
      {
        id: "a3", typ: "mc",
        frage: { m: "Dreifelderwirtschaft: Auf Feld A wächst im Jahr 1 Wintergetreide, im Jahr 2 Sommergetreide. Was ist dort im Jahr 3?", g: "Feld A: Jahr 1 Wintergetreide, Jahr 2 Sommergetreide. Was kommt im Jahr 3?" },
        optionen: ["wieder Wintergetreide", "Brache – das Feld ruht", "Sommergetreide", "Weinberg"],
        richtig: 1,
        tipps: [{ m: "Schau in die Tabelle zur Dreifelderwirtschaft.", g: "Schau in die Tabelle." }],
        erklaerung: { m: "Nach Winter- und Sommergetreide ruht das Feld ein Jahr: Brache. Danach beginnt der Wechsel von vorn.", g: "Im Jahr 3 ruht das Feld: Brache." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Das Monatsbild „März“ wurde für einen reichen Herzog gemalt. Was solltest du deshalb beachten?", g: "Das Bild „März“ wurde für einen Herzog gemalt. Was heißt das?" },
        optionen: [
          "Es zeigt das Leben der Bauern genau wie ein Foto.",
          "Es zeigt die Bauernarbeit aus Sicht der Herren – eher ordentlich und schön.",
          "Bauern haben es für andere Bauern gemalt.",
          "Es zeigt eine Szene aus der Steinzeit."
        ],
        richtig: 1,
        tipps: [{ m: "Wer hat das Bild bestellt – und wer sollte es anschauen?", g: "Für wen war das Buch?" }],
        erklaerung: { m: "Das Prachtbuch zeigt die Welt so, wie der Herzog sie sehen wollte: ordentlich, fleißig, schön. Hunger, Krankheit oder harte Abgaben sieht man nicht. Bilder sind Quellen – man muss fragen, wer sie für wen gemacht hat.", g: "Der Herzog wollte ein schönes Bild. Das harte Leben sieht man nicht." }
      },
      {
        id: "a5", typ: "zuordnen",
        frage: { m: "Stimmt das oder stimmt das nicht?", g: "Richtig oder falsch?" },
        kategorien: ["stimmt", "stimmt nicht"],
        karten: [
          { text: "Viele Bauern durften ihren Hof nicht ohne Erlaubnis verlassen.", kat: 0 },
          { text: "Der Zehnt war ursprünglich eine Abgabe an die Kirche.", kat: 0 },
          { text: "Bei der Dreifelderwirtschaft lag jedes Jahr ein Drittel des Ackers brach.", kat: 0 },
          { text: "Alle Bauern im Mittelalter waren unfrei.", kat: 1 },
          { text: "Bauern mussten nie für den Grundherrn arbeiten.", kat: 1 },
          { text: "Das Land gehörte meist den Bauern selbst.", kat: 1 }
        ],
        tipps: [{ m: "Achte auf Wörter wie „alle“, „nie“ und „meist“.", g: "Achte auf „alle“ und „nie“." }],
        erklaerung: { m: "Es gab auch freie Bauern, Frondienste waren üblich, und das Land gehörte meist dem Grundherrn.", g: "Nicht alle Bauern waren unfrei. Frondienst gab es. Das Land gehörte meist dem Herrn." }
      },
      {
        id: "a6", typ: "analog",
        frage: { m: "Rollenspiel: Der Abgabentag", g: "Rollenspiel zu zweit: Der Abgabentag" },
        schritte: [
          { m: "Partnerarbeit: A ist Bauer oder Bäuerin, B ist der Verwalter des Grundherrn.", g: "Zu zweit: A ist Bauer, B ist Verwalter des Herrn." },
          { m: "Der Bauer erklärt, warum er dieses Jahr weniger abgeben kann (z. B. Hagel, kranke Kuh). Der Verwalter besteht auf den Abgaben. Spielt 3 Minuten, dann tauscht ihr die Rollen.", g: "Der Bauer sagt: „Ich habe wenig geerntet.“ Der Verwalter will trotzdem die Abgaben. Spielt 3 Minuten. Dann tauschen." },
          { m: "Notiert im Heft: Welche Argumente hatte jede Seite? Wer war im Vorteil – und warum?", g: "Schreibt ins Heft: Was hat jeder gesagt? Wer war stärker?" }
        ]
      },
      {
        id: "a7", typ: "analog",
        frage: { m: "Ins Heft: Tabelle zur Dreifelderwirtschaft", g: "Ins Heft: Tabelle Dreifelderwirtschaft" },
        schritte: [
          { m: "Übertrage die Tabelle (3 Felder, 3 Jahre) in dein Heft und male Wintergetreide, Sommergetreide und Brache in drei Farben an.", g: "Male die Tabelle ab. Nimm drei Farben." },
          { m: "Schreibe darunter zwei Vorteile der Dreifelderwirtschaft.", g: "Schreibe einen Vorteil dazu." }
        ]
      }
    ],
    merke: {
      m: [
        "In der Grundherrschaft überließ ein Grundherr (Adliger, Kloster, Bischof) Bauern Land. Dafür leisteten sie Abgaben und Frondienste; der Herr bot Schutz und sprach Recht.",
        "Viele Bauern waren hörig (unfrei), aber nicht alle.",
        "Der Zehnt war ursprünglich eine Abgabe an die Kirche.",
        "Die Dreifelderwirtschaft (Wintergetreide – Sommergetreide – Brache) brachte höhere Ernten."
      ],
      g: [
        "Der Grundherr gibt Land und Schutz. Der Bauer gibt Abgaben und Arbeit (Frondienst).",
        "Viele Bauern waren unfrei.",
        "Der Zehnt ging an die Kirche.",
        "Dreifelderwirtschaft: Winter – Sommer – Brache."
      ]
    }
  },

  // =====================================================================
  // STATION 4 – Kirche & Kloster
  // =====================================================================
  {
    id: "s4", nr: 4, status: "entwurf",
    titel: "Kirche & Kloster",
    untertitel: "Welche Rolle spielte die Kirche?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Die Kirche begleitete die Menschen von der Taufe bis zum Tod. Welche Macht hatte sie – und wie lebten Mönche und Nonnen im Kloster?",
      g: "Die Kirche war im Mittelalter sehr wichtig. Wie lebten Mönche und Nonnen?"
    },
    bloecke: [
      {
        art: "text", titel: "Die Kirche im Leben der Menschen",
        text: {
          m: "Für die Menschen im Mittelalter war der christliche Glaube selbstverständlich. Die Kirche begleitete das ganze Leben: Taufe, Hochzeit und Beerdigung. Sonntags ging man zur Messe, Feiertage bestimmten das Jahr, und die Kirchenglocken zeigten die Tageszeit an. Viele Menschen hatten Angst vor der Hölle und hofften auf den Himmel.\n\nOberhaupt der Kirche im Westen Europas war der Papst in Rom. Ihm folgten Bischöfe und in den Dörfern die Pfarrer. Die Kirche war reich und mächtig: Bischöfe und Klöster besaßen viel Land und waren Grundherren über viele Bauern. Manche Bischöfe regierten sogar wie Fürsten über ein eigenes Gebiet. Die hohen Kirchenämter bekamen meist Adlige.",
          g: "Fast alle Menschen im Mittelalter waren Christen. Die Kirche war im ganzen Leben dabei: bei der Taufe, der Hochzeit und der Beerdigung. Sonntags ging man in die Messe.\n\nDer Chef der Kirche war der Papst in Rom. Dann kamen die Bischöfe, im Dorf der Pfarrer. Die Kirche war reich. Klöster und Bischöfe besaßen viel Land und viele Bauern."
        }
      },
      {
        art: "text", titel: "Leben im Kloster",
        text: {
          m: "Mönche und Nonnen lebten in Klöstern. Viele Klöster folgten der Regel des heiligen Benedikt von Nursia aus dem 6. Jahrhundert. Wer eintrat, versprach vor allem Gehorsam gegenüber dem Abt oder der Äbtissin, ein Leben in Besitzlosigkeit und ohne Ehe.\n\nDer Tag war streng eingeteilt: Mehrmals am Tag – sogar in der Nacht – versammelten sich alle zum gemeinsamen Gebet in der Kirche. Dazwischen arbeiteten sie, lasen und lernten. Oft wird das Klosterleben mit „ora et labora“ (bete und arbeite) zusammengefasst. Dieser Spruch steht so allerdings nicht wörtlich in der Benediktsregel.\n\nKlöster waren wichtige Orte: Hier wurden Bücher von Hand abgeschrieben, Kinder unterrichtet, Kranke gepflegt und Reisende aufgenommen. In Kräutergärten wuchsen Heilpflanzen. Für Frauen war das Kloster einer der wenigen Orte, an denen sie lesen, schreiben und eine Gemeinschaft leiten konnten.",
          g: "Mönche und Nonnen lebten im Kloster. Viele lebten nach der Regel des heiligen Benedikt. Sie versprachen: dem Abt oder der Äbtissin gehorchen, nichts besitzen, nicht heiraten.\n\nMehrmals am Tag und sogar in der Nacht beteten sie. Dazwischen arbeiteten und lernten sie. Man sagt dazu: „ora et labora“ – bete und arbeite.\n\nIm Kloster schrieb man Bücher ab, unterrichtete Kinder, pflegte Kranke und nahm Reisende auf."
        },
        grafik: "kloster",
        bild: {
          id: "klosterplan",
          alt: { m: "Alter Bauplan auf Pergament mit roten Linien: viele rechteckige Gebäude, in der Mitte eine große Kirche, dazwischen lateinische Beschriftungen", g: "Alter Bauplan mit roten Linien: viele Gebäude, in der Mitte eine große Kirche" },
          unterschrift: {
            m: "Der St. Galler Klosterplan, gezeichnet zwischen 819 und 826 – wohl im Kloster Reichenau am Bodensee. Er ist der älteste erhaltene Bauplan des Mittelalters und zeigt ein ideales Kloster: Kirche, Kreuzgang, Schlafsaal, Werkstätten, Gärten und Ställe. Vergleiche ihn mit der Zeichnung oben.",
            g: "Der St. Galler Klosterplan ist etwa 1200 Jahre alt. Er zeigt ein ganzes Kloster: Kirche, Kreuzgang, Gärten und Ställe. Vergleiche ihn mit der Zeichnung oben."
          }
        }
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "beschriften",
        frage: { m: "Beschrifte den Grundriss des Klosters.", g: "Was ist wo? Wähle für jede Nummer das richtige Wort." },
        grafik: "kloster",
        info: { m: "Tipp: Der Kreuzgang ist ein überdachter Gang rund um einen kleinen Garten. Er verbindet die wichtigsten Räume.", g: "Der Kreuzgang ist ein Gang um einen kleinen Garten." },
        marken: [
          { nr: 1, loesung: "Klosterkirche" }, { nr: 2, loesung: "Kreuzgang" }, { nr: 3, loesung: "Schlafsaal (Dormitorium)" },
          { nr: 4, loesung: "Speisesaal (Refektorium)" }, { nr: 5, loesung: "Schreibstube (Skriptorium)" }, { nr: 6, loesung: "Kräutergarten" },
          { nr: 7, loesung: "Gästehaus" }, { nr: 8, loesung: "Stall und Scheune" }
        ],
        tipps: [
          { m: "Die Kirche ist das größte Gebäude, oft mit einem runden Abschluss (Apsis) im Osten.", g: "Nummer 1 ist das größte Gebäude." },
          { m: "Schreibstube und Kirche liegen nah beieinander. Stall und Scheune liegen am Rand, beim Wirtschaftshof.", g: "Der Garten hat Beete. Der Stall liegt am Rand." }
        ],
        erklaerung: { m: "1 Kirche, 2 Kreuzgang, 3 Schlafsaal, 4 Speisesaal, 5 Schreibstube, 6 Kräutergarten, 7 Gästehaus, 8 Stall und Scheune. (Vereinfachter Plan – jedes Kloster war anders.)", g: "1 Kirche, 2 Kreuzgang, 3 Schlafsaal, 4 Speisesaal, 5 Schreibstube, 6 Garten, 7 Gästehaus, 8 Stall." }
      },
      {
        id: "a2", typ: "reihenfolge",
        frage: { m: "Ein Tag im Kloster (vereinfacht): Bringe den Ablauf in die richtige Reihenfolge – beginne in der Nacht.", g: "Ein Tag im Kloster. Was kommt zuerst? Beginne in der Nacht." },
        elemente: [
          { m: "Nachtgebet in der Kirche (Vigil)", g: "Nachts: Gebet in der Kirche" },
          { m: "Morgengebet bei Sonnenaufgang (Laudes)", g: "Am Morgen: Gebet" },
          { m: "Arbeit im Garten, in der Schreibstube oder auf dem Feld", g: "Arbeit im Garten oder in der Schreibstube" },
          { m: "Gemeinsames Essen im Speisesaal, dabei wird vorgelesen", g: "Essen im Speisesaal" },
          { m: "Abendgebet (Vesper)", g: "Am Abend: Gebet" },
          { m: "Letztes Gebet des Tages (Komplet), danach Schweigen und Schlaf", g: "Letztes Gebet, dann schlafen" }
        ],
        tipps: [{ m: "Gebete rahmen den Tag: Er beginnt und endet mit Gebet.", g: "Der Tag beginnt und endet mit einem Gebet." }],
        erklaerung: { m: "Nachtgebet → Morgengebet → Arbeit → Essen → Abendgebet → Komplet. Die genauen Zeiten wechselten mit den Jahreszeiten.", g: "Nachtgebet → Morgengebet → Arbeit → Essen → Abendgebet → Schlafen." }
      },
      {
        id: "a3", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort." },
        text: "Viele Klöster lebten nach der Regel des heiligen [[Benedikt|Benedikts]]. Mönche und Nonnen versprachen, ihrem Abt oder ihrer Äbtissin zu [[gehorchen]], nichts zu [[besitzen]] und nicht zu [[heiraten]]. Ihr Leben wird oft mit „ora et labora“ zusammengefasst: bete und [[arbeite]].",
        ablenker: ["Karl", "kämpfen", "lies"],
        tipps: [{ m: "Lies den Text „Leben im Kloster“.", g: "Lies den Text über das Kloster." }],
        erklaerung: { m: "Benedikt – gehorchen – besitzen – heiraten – arbeite.", g: "Benedikt – gehorchen – besitzen – heiraten – arbeite." }
      },
      {
        id: "a4", typ: "zuordnen",
        frage: { m: "Was gehörte zu den Aufgaben eines Klosters – und was nicht?", g: "Was machte ein Kloster? Was nicht?" },
        kategorien: ["Aufgabe eines Klosters", "keine Aufgabe eines Klosters"],
        karten: [
          { text: "Bücher von Hand abschreiben", kat: 0 }, { text: "Kranke pflegen", kat: 0 },
          { text: "Kinder unterrichten", kat: 0 }, { text: "Reisende und Pilger aufnehmen", kat: 0 },
          { text: "Ritterturniere veranstalten", kat: 1 }, { text: "Bücher drucken lassen", kat: 1 }
        ],
        tipps: [{ m: "Der Buchdruck mit beweglichen Buchstaben kam erst um 1450 – vorher wurde alles von Hand geschrieben.", g: "Buchdruck gab es lange noch nicht." }],
        erklaerung: { m: "Klöster schrieben Bücher ab, pflegten Kranke, unterrichteten und nahmen Gäste auf. Turniere waren Sache des Adels; den Buchdruck gab es erst ab etwa 1450.", g: "Klöster: abschreiben, pflegen, unterrichten, Gäste aufnehmen. Turniere: nein. Drucken: gab es noch nicht." }
      },
      {
        id: "a5", typ: "offen",
        frage: { m: "Warum gingen Menschen im Mittelalter ins Kloster? Finde mindestens drei Gründe.", g: "Warum ging man ins Kloster? Schreibe zwei Gründe auf." },
        kriterien: [
          { m: "Glaube: Man wollte Gott dienen und sein Seelenheil sichern.", g: "Glaube: Man wollte Gott dienen." },
          { m: "Bildung: Im Kloster lernte man lesen und schreiben.", g: "Man konnte lesen und schreiben lernen." },
          { m: "Versorgung: Es gab Essen, ein Dach und Schutz.", g: "Es gab Essen und ein Bett." },
          { m: "Familie: Adlige Familien schickten oft Söhne oder Töchter ins Kloster, die nicht erben sollten.", g: "Die Familie schickte die Kinder hin." },
          { m: "Für Frauen eine der wenigen Möglichkeiten für Bildung und Verantwortung (z. B. als Äbtissin).", g: "Frauen konnten dort lernen und leiten." }
        ]
      },
      {
        id: "a6", typ: "analog",
        frage: { m: "In der Schreibstube: Deine Initiale", g: "Schreibstube: Male deinen Anfangsbuchstaben" },
        schritte: [
          { m: "Gestalte den Anfangsbuchstaben deines Vornamens wie in einer mittelalterlichen Handschrift: groß, farbig, mit Ranken oder kleinen Tieren.", g: "Male den ersten Buchstaben deines Namens groß und bunt, mit Ranken." },
          { m: "Schreibe den Rest deines Namens in Schönschrift daneben.", g: "Schreibe deinen Namen schön dazu." },
          { m: "Überlege: Wie lange würdest du brauchen, um ein ganzes Buch so abzuschreiben? Notiere deine Schätzung.", g: "Wie lange dauert ein ganzes Buch? Schätze." }
        ]
      }
    ],
    merke: {
      m: [
        "Die Kirche prägte das ganze Leben der Menschen und war reich und mächtig (Papst, Bischöfe, Pfarrer; Klöster als Grundherren).",
        "Mönche und Nonnen lebten nach einer Regel, oft der Benediktsregel: Gehorsam, Besitzlosigkeit, Ehelosigkeit; Gebet und Arbeit.",
        "Klöster waren Orte der Bildung, der Buchherstellung und der Krankenpflege."
      ],
      g: [
        "Die Kirche war im ganzen Leben wichtig und sehr reich.",
        "Mönche und Nonnen beten und arbeiten („ora et labora“).",
        "Im Kloster schrieb man Bücher ab, lernte und pflegte Kranke."
      ]
    }
  },

  // =====================================================================
  // STATION 5 – Adel, Lehnswesen & Ritter
  // =====================================================================
  {
    id: "s5", nr: 5, status: "entwurf",
    titel: "Adel, Lehnswesen & Ritter",
    untertitel: "Wer schützte wen – und warum?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Kein König konnte ein großes Reich allein regieren und verteidigen. Wie band das Lehnswesen die Adligen an den König – und wie wurde man Ritter?",
      g: "Der König brauchte Helfer. Wie hat das funktioniert? Und wie wurde man Ritter?"
    },
    bloecke: [
      {
        art: "text", titel: "Das Lehnswesen",
        text: {
          m: "Ein König brauchte Helfer, die für ihn Gebiete verwalteten und mit ihm in den Krieg zogen. Dafür gab er ihnen Land und Rechte – ein Lehen. Wer ein Lehen erhielt, hieß Vasall oder Lehnsmann, wer es vergab, Lehnsherr. Der Vasall schwor seinem Herrn Treue und schuldete ihm „Rat und Hilfe“: Er beriet ihn und leistete Kriegsdienst. Der Lehnsherr schuldete seinem Vasallen Schutz.\n\nDie großen Vasallen des Königs – Herzöge, Grafen, aber auch Bischöfe und Äbte – gaben Teile ihres Lehens an eigene Vasallen weiter, zum Beispiel an Ritter. Mit der Zeit wurden die Lehen erblich: Sie gingen vom Vater auf den Sohn über. Das Lehnswesen entstand im Frankenreich.\n\nDie bekannte „Lehnspyramide“ ist wieder ein vereinfachtes Modell: In Wirklichkeit konnte ein Vasall auch mehrere Lehnsherren haben.",
          g: "Der König brauchte Helfer. Er gab ihnen Land. Das Land heißt Lehen. Wer ein Lehen bekam, hieß Vasall. Der Vasall versprach Treue. Er musste den König beraten und mit ihm kämpfen. Der König musste ihn dafür schützen.\n\nDie großen Vasallen gaben selbst Land an kleinere Vasallen weiter, zum Beispiel an Ritter. Später wurden die Lehen vererbt: vom Vater an den Sohn."
        },
        grafik: "lehnspyramide"
      },
      {
        art: "text", titel: "Wie wurde man Ritter?",
        text: {
          m: "Ritter waren schwer bewaffnete Reiterkrieger. Ein Pferd, Waffen und Rüstung waren sehr teuer – deshalb brauchten Ritter ein Lehen oder einen Herrn, der sie versorgte. Viele Ritter stammten aus dem Stand der Dienstleute (Ministerialen): Das waren ursprünglich unfreie Diener großer Herren, die im Hochmittelalter zum niederen Adel aufstiegen.\n\nDie Ausbildung begann früh: Mit etwa sieben Jahren kam ein Junge als Page an den Hof eines anderen Herrn. Er lernte Benehmen, Reiten und Dienen. Mit etwa vierzehn Jahren wurde er Knappe eines Ritters, übte mit Waffen und begleitete ihn. Mit etwa einundzwanzig Jahren wurde er feierlich mit dem Schwert umgürtet (Schwertleite); später kam der Ritterschlag auf.\n\nVon Rittern erwartete man höfische Tugenden: Treue, Tapferkeit, Maß halten, Schutz der Schwachen und Frömmigkeit. Die Wirklichkeit sah oft anders aus: In Fehden – privaten Kriegen zwischen Adligen – wurden Dörfer des Gegners geplündert. Im Spätmittelalter verarmten viele Ritter. Einige überfielen Händler; das Wort „Raubritter“ entstand aber erst im 19. Jahrhundert.",
          g: "Ritter kämpften auf dem Pferd. Pferd, Waffen und Rüstung waren sehr teuer. Darum brauchten Ritter ein Lehen.\n\nMit etwa 7 Jahren wurde ein Junge Page bei einem fremden Herrn. Dort lernte er Benehmen und Reiten. Mit etwa 14 Jahren wurde er Knappe. Er half einem Ritter und übte mit Waffen. Mit etwa 21 Jahren wurde er selbst Ritter.\n\nEin Ritter sollte treu und tapfer sein und Schwache schützen. Aber oft war es anders: Ritter kämpften gegeneinander und plünderten Dörfer."
        }
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "zuordnen",
        frage: { m: "Lehnswesen: Was gibt der Lehnsherr, was gibt der Vasall?", g: "Was gibt der Herr? Was gibt der Vasall?" },
        kategorien: ["Der Lehnsherr gibt …", "Der Vasall gibt …"],
        karten: [
          { text: "Land (das Lehen)", kat: 0 }, { text: "Schutz", kat: 0 }, { text: "Rechte, z. B. Abgaben einzunehmen", kat: 0 },
          { text: "einen Treueeid", kat: 1 }, { text: "Kriegsdienst mit Bewaffneten", kat: 1 }, { text: "Rat bei wichtigen Entscheidungen", kat: 1 }
        ],
        tipps: [{ m: "Schau dir die Pfeile an der Lehnspyramide an.", g: "Schau auf die Pfeile in der Pyramide." }],
        erklaerung: { m: "Lehnsherr: Land, Schutz, Rechte · Vasall: Treue, Kriegsdienst, Rat („Rat und Hilfe“).", g: "Herr: Land, Schutz, Rechte · Vasall: Treue, Kampf, Rat." }
      },
      {
        id: "a2", typ: "reihenfolge",
        frage: { m: "Der Weg zum Ritter: Bringe die Stationen in die richtige Reihenfolge.", g: "Wie wird man Ritter? Bringe es in die richtige Reihenfolge." },
        elemente: [
          { m: "Als Page am Hof eines fremden Herrn Benehmen und Reiten lernen", g: "Page (ab etwa 7 Jahren)" },
          { m: "Als Knappe einen Ritter begleiten und mit Waffen üben", g: "Knappe (ab etwa 14 Jahren)" },
          { m: "Schwertleite oder Ritterschlag", g: "Schwertleite (mit etwa 21 Jahren)" },
          { m: "Als Ritter dem Lehnsherrn Kriegsdienst leisten", g: "Als Ritter dem Herrn dienen" }
        ],
        tipps: [{ m: "Page (ab etwa 7), Knappe (ab etwa 14), Schwertleite (um 21).", g: "Zuerst Page, dann Knappe." }],
        erklaerung: { m: "Page → Knappe → Schwertleite/Ritterschlag → Dienst als Ritter.", g: "Page → Knappe → Schwertleite → Ritter." }
      },
      {
        id: "a3", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort." },
        text: "Der König gab Adligen Land als [[Lehen]]. Wer ein Lehen bekam, hieß [[Vasall|Lehnsmann|Vasallen]]. Er schwor seinem Herrn [[Treue]] und leistete Kriegsdienst. Mit der Zeit wurden die Lehen [[erblich]].",
        ablenker: ["Zehnt", "Abt", "verboten"],
        tipps: [{ m: "Lies den Text „Das Lehnswesen“.", g: "Lies den ersten Text." }],
        erklaerung: { m: "Lehen – Vasall – Treue – erblich.", g: "Lehen – Vasall – Treue – erblich." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Ein Ritter im Spätmittelalter trägt eine Plattenrüstung aus Stahl. Was stimmt?", g: "Ein Ritter trägt eine Rüstung aus Stahl. Was stimmt?" },
        optionen: [
          "Er musste mit einem Kran aufs Pferd gehoben werden.",
          "Er konnte laufen, sich bücken und allein aufs Pferd steigen – die Rüstung verteilte ihr Gewicht über den Körper.",
          "Die Rüstung wog über 100 Kilogramm.",
          "Er kämpfte ohne Helm, damit man ihn erkennt."
        ],
        richtig: 1,
        tipps: [{ m: "Eine gut angepasste Rüstung wog etwa so viel wie die Ausrüstung heutiger Soldaten oder Feuerwehrleute.", g: "Die Rüstung war schwer, aber gut verteilt." }],
        erklaerung: { m: "Eine Plattenrüstung wog meist etwa 15 bis 25 Kilogramm. Weil das Gewicht über den ganzen Körper verteilt war, konnten Ritter sich gut bewegen. Das Bild vom Ritter am Kran ist ein Mythos.", g: "Die Rüstung wog etwa 15 bis 25 kg. Ritter konnten sich gut bewegen. Der Kran ist erfunden." }
      },
      {
        id: "a5", typ: "zuordnen",
        frage: { m: "Ritterideal und Wirklichkeit: Ordne zu.", g: "So sollte ein Ritter sein – so war es oft wirklich." },
        kategorien: ["Ideal: So sollte ein Ritter sein", "Wirklichkeit: So war es oft"],
        karten: [
          { text: "Schwache, Witwen und Waisen schützen", kat: 0 }, { text: "seinem Herrn immer treu sein", kat: 0 },
          { text: "Maß halten und nicht prahlen", kat: 0 }, { text: "in Fehden Dörfer des Gegners plündern", kat: 1 },
          { text: "wegen teurer Ausrüstung Schulden machen", kat: 1 }, { text: "Händler auf der Straße überfallen", kat: 1 }
        ],
        tipps: [{ m: "Lies den letzten Absatz im Text „Wie wurde man Ritter?“.", g: "Lies den letzten Absatz." }],
        erklaerung: { m: "Ideal: Schutz der Schwachen, Treue, Maß · Wirklichkeit: Plünderungen in Fehden, Schulden, Überfälle.", g: "Ideal: schützen, treu sein, Maß halten · Wirklichkeit: plündern, Schulden, Überfälle." }
      },
      {
        id: "a6", typ: "offen",
        frage: { m: "Sachurteil: „Das Leben eines Ritters war ruhmreich und schön.“ Stimmst du zu? Begründe mit mindestens zwei Argumenten.", g: "War das Leben als Ritter schön? Schreibe deine Meinung mit einem Grund." },
        kriterien: [
          { m: "Dafür: Ritter gehörten zum Adel, hatten Ansehen, Land und Macht über Bauern.", g: "Dafür: Ritter hatten Ansehen und Land." },
          { m: "Dagegen: Ausbildung ab dem Kindesalter fern der Familie, Kriege und Verletzungen, hohe Kosten, viele verarmten.", g: "Dagegen: Krieg, Verletzungen, hohe Kosten." },
          { m: "Unterscheide zwischen dem Ideal (Lieder, Bilder) und der Wirklichkeit.", g: "Ideal und Wirklichkeit waren verschieden." },
          { m: "Ein gutes Urteil wägt beide Seiten ab und kommt dann zu einem eigenen Ergebnis.", g: "Schreibe am Ende deine Meinung." }
        ]
      },
      {
        id: "a7", typ: "analog",
        frage: { m: "Tagebuch eines Knappen", g: "Tagebuch eines Knappen" },
        schritte: [
          { m: "Schreibe einen Tagebucheintrag (8–10 Sätze) eines vierzehnjährigen Knappen über einen ganz normalen Tag.", g: "Schreibe 5 Sätze: Was erlebt ein Knappe an einem Tag?" },
          { m: "Verwende mindestens drei dieser Begriffe: Lehnsherr, Vasall, Page, Schwertleite, Fehde, Treue.", g: "Benutze zwei Wörter: Ritter, Pferd, Schwert, Herr." }
        ]
      }
    ],
    merke: {
      m: [
        "Im Lehnswesen gab ein Lehnsherr Land und Schutz; der Vasall schuldete Treue, Rat und Kriegsdienst. Lehen wurden mit der Zeit erblich.",
        "Ritter waren Reiterkrieger des Adels; Ausbildung: Page – Knappe – Schwertleite/Ritterschlag.",
        "Das Ritterideal (Treue, Schutz der Schwachen) unterschied sich oft von der Wirklichkeit (Fehden, Plünderungen)."
      ],
      g: [
        "Lehnsherr gibt Land und Schutz – Vasall gibt Treue und Kriegsdienst.",
        "Weg zum Ritter: Page – Knappe – Schwertleite.",
        "Ideal und Wirklichkeit waren oft verschieden."
      ]
    }
  },

  // =====================================================================
  // STATION 6 – Die Burg
  // =====================================================================
  {
    id: "s6", nr: 6, status: "entwurf",
    titel: "Die Burg",
    untertitel: "Wie lebte man auf einer Burg wirklich?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Burgen wirken heute romantisch. Wozu dienten sie wirklich – und wie sah der Alltag hinter den dicken Mauern aus?",
      g: "Wozu baute man Burgen? Wie lebte man dort?"
    },
    bloecke: [
      {
        art: "text", titel: "Wozu Burgen?",
        text: {
          m: "Die meisten Burgen in Mitteleuropa entstanden zwischen dem 11. und dem 13. Jahrhundert. Eine Burg war gleichzeitig Wohnsitz einer Adelsfamilie, Festung gegen Angreifer und Zeichen von Herrschaft. Von hier aus verwaltete der Burgherr sein Land: Hier wurden Abgaben abgeliefert und Gericht gehalten.\n\nIn Süddeutschland stehen viele Höhenburgen auf Bergen und Felsen – dort waren sie schwer anzugreifen und weithin sichtbar. In flachen Gegenden schützten sich Wasserburgen mit Gräben und Teichen. Viele Burgen waren viel kleiner als die großen Burgen, die man heute besichtigen kann.",
          g: "Die meisten Burgen wurden vor etwa 800 bis 900 Jahren gebaut. Eine Burg war ein Wohnhaus für eine Adelsfamilie, eine Festung und ein Zeichen der Macht. Hier lieferten die Bauern ihre Abgaben ab.\n\nIn Süddeutschland stehen viele Burgen auf Bergen. Dort konnte man sie schwer angreifen. Andere Burgen waren von Wasser umgeben."
        },
        bild: {
          id: "marksburg",
          alt: { m: "Luftbild einer hellen Burg auf einem bewaldeten Berg mit hohem Turm, Wohngebäuden und mehreren Mauerringen", g: "Foto einer Burg auf einem Berg mit hohem Turm und Mauern" },
          unterschrift: {
            m: "Die Marksburg über Braubach am Rhein. Ihre ältesten Teile stammen aus dem 13. Jahrhundert. Sie wurde nie zerstört, aber in den folgenden Jahrhunderten mehrfach umgebaut und erweitert – nicht alles, was man sieht, ist mittelalterlich.",
            g: "Die Marksburg am Rhein. Die ältesten Teile sind über 700 Jahre alt. Später wurde sie umgebaut."
          }
        }
      },
      {
        art: "text", titel: "Die Teile einer Burg",
        text: {
          m: "Jede Burg sah anders aus, aber viele hatten ähnliche Bauteile:",
          g: "Jede Burg war anders. Aber viele hatten diese Teile:"
        },
        liste: {
          m: [
            "Bergfried: der höchste Turm – Ausguck und letzte Zuflucht. Sein Eingang lag oft mehrere Meter hoch und war nur über eine Leiter erreichbar.",
            "Palas: das Wohn- und Saalgebäude der Burgherrenfamilie.",
            "Ringmauer: dicke Mauer rund um die Burg, oben mit Zinnen und einem Wehrgang für die Verteidiger.",
            "Torhaus: gut gesicherter Eingang, oft mit Zugbrücke und Fallgitter.",
            "Halsgraben: tiefer Graben, der die Burg vom Berghang abtrennte.",
            "Burgkapelle: kleine Kirche für Gottesdienste.",
            "Brunnen oder Zisterne: lebenswichtig für Wasser, besonders bei einer Belagerung.",
            "Wirtschaftsgebäude: Ställe, Küche, Vorratsräume und Werkstätten."
          ],
          g: [
            "Bergfried: der höchste Turm.",
            "Palas: das Wohnhaus der Burgherren.",
            "Ringmauer: dicke Mauer um die Burg.",
            "Torhaus: der Eingang mit Zugbrücke.",
            "Halsgraben: tiefer Graben vor der Burg.",
            "Burgkapelle: kleine Kirche.",
            "Brunnen: für Wasser.",
            "Stall und Wirtschaftsgebäude."
          ]
        },
        grafik: "burg"
      },
      {
        art: "text", titel: "Alltag hinter dicken Mauern",
        text: {
          m: "Das Leben auf einer Burg war meist alles andere als romantisch. Die Räume waren eng, im Winter kalt und dunkel, denn Fenster waren klein und Glas teuer. Nur wenige Räume ließen sich mit Kamin oder Ofen heizen. Wasser war knapp. Als Toilette diente oft ein kleiner Erker an der Außenmauer, der Abort.\n\nAuf der Burg lebten nicht nur der Ritter und seine Familie, sondern auch Knechte und Mägde, Wachleute, Handwerker und manchmal Pagen und Knappen anderer Familien.",
          g: "Auf der Burg war es eng, kalt und dunkel. Die Fenster waren klein. Nur wenige Räume waren warm. Wasser war knapp. Die Toilette war ein kleiner Erker an der Mauer.\n\nAuf der Burg lebten viele Menschen: die Familie des Burgherrn, Knechte, Mägde, Wächter und Handwerker."
        }
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "beschriften",
        frage: { m: "Beschrifte die Burg.", g: "Welche Nummer ist welcher Teil der Burg?" },
        grafik: "burg",
        marken: [
          { nr: 1, loesung: "Bergfried" }, { nr: 2, loesung: "Palas" }, { nr: 3, loesung: "Ringmauer mit Zinnen" },
          { nr: 4, loesung: "Torhaus" }, { nr: 5, loesung: "Halsgraben" }, { nr: 6, loesung: "Burgkapelle" },
          { nr: 7, loesung: "Brunnenhaus" }, { nr: 8, loesung: "Stall" }
        ],
        tipps: [
          { m: "Der Bergfried ist der höchste Turm mit Eingang weit oben. Die Kapelle erkennst du am Kreuz.", g: "Der höchste Turm ist der Bergfried. Die Kapelle hat ein Kreuz." },
          { m: "Der Halsgraben liegt außerhalb der Mauer, die Zugbrücke führt darüber.", g: "Der Graben liegt vor der Mauer." }
        ],
        erklaerung: { m: "1 Bergfried, 2 Palas, 3 Ringmauer, 4 Torhaus, 5 Halsgraben, 6 Burgkapelle, 7 Brunnenhaus, 8 Stall.", g: "1 Bergfried, 2 Palas, 3 Mauer, 4 Torhaus, 5 Graben, 6 Kapelle, 7 Brunnen, 8 Stall." }
      },
      {
        id: "a2", typ: "mc",
        frage: { m: "Warum lag der Eingang des Bergfrieds oft mehrere Meter über dem Boden?", g: "Warum war die Tür vom Bergfried so hoch oben?" },
        optionen: [
          "Damit man von oben eine schönere Aussicht hatte.",
          "Damit die Verteidiger die Leiter einziehen konnten und Angreifer nur schwer hineinkamen.",
          "Weil unten der Pferdestall war.",
          "Weil es Mode war und keinen Zweck hatte."
        ],
        richtig: 1,
        tipps: [{ m: "Der Bergfried war die letzte Zuflucht, wenn Angreifer schon in der Burg waren.", g: "Der Turm war der letzte sichere Ort." }],
        erklaerung: { m: "Über eine Leiter, die man hochziehen konnte, war der Turm auch dann noch zu verteidigen, wenn Feinde schon im Burghof standen.", g: "Die Leiter wurde hochgezogen. So kamen Feinde schwer hinein." }
      },
      {
        id: "a3", typ: "zuordnen",
        frage: { m: "Burgleben: Stimmt das oder stimmt das nicht?", g: "Burgleben: richtig oder falsch?" },
        kategorien: ["stimmt", "stimmt nicht"],
        karten: [
          { text: "Viele Räume waren im Winter kalt und dunkel.", kat: 0 },
          { text: "Wasser kam aus einem Brunnen oder einer Zisterne.", kat: 0 },
          { text: "Der Abort war oft ein Erker an der Außenmauer.", kat: 0 },
          { text: "Jedes Zimmer hatte einen Kamin.", kat: 1 },
          { text: "Auf der Burg lebte nur die Familie des Ritters.", kat: 1 },
          { text: "Alle Burgen waren riesige Schlösser.", kat: 1 }
        ],
        tipps: [{ m: "Lies den Text „Alltag hinter dicken Mauern“.", g: "Lies den letzten Text." }],
        erklaerung: { m: "Nur wenige Räume waren beheizbar, auf der Burg lebten viele Menschen, und viele Burgen waren eher klein.", g: "Nur wenige Räume waren warm. Viele Menschen lebten dort. Viele Burgen waren klein." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Die Marksburg sieht heute fast unversehrt aus. Was solltest du bei diesem Foto beachten?", g: "Das Foto der Marksburg: Was stimmt?" },
        optionen: [
          "So sah die Burg im Jahr 1200 genau aus.",
          "Die Burg wurde nie zerstört, aber später umgebaut – nicht alles ist mittelalterlich.",
          "Die Burg wurde erst vor 50 Jahren gebaut.",
          "Auf Fotos sieht man immer, wie es im Mittelalter war."
        ],
        richtig: 1,
        tipps: [{ m: "Lies die Bildunterschrift genau.", g: "Lies den Text unter dem Foto." }],
        erklaerung: { m: "Burgen wurden über Jahrhunderte verändert. Manche „Bilderbuchburgen“ wie die Burg Hohenzollern sind sogar fast ganz im 19. Jahrhundert neu gebaut worden.", g: "Die Burg wurde später umgebaut. Nicht alles ist aus dem Mittelalter." }
      },
      {
        id: "a5", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort." },
        text: "Der höchste Turm einer Burg heißt [[Bergfried]]. Im [[Palas]] wohnte die Familie des Burgherrn. Die Burg war von einer dicken [[Ringmauer|Mauer]] umgeben. Vom Berghang trennte sie ein tiefer [[Halsgraben|Graben]].",
        ablenker: ["Kreuzgang", "Refektorium", "Zehnt"],
        tipps: [{ m: "Schau in die Liste „Die Teile einer Burg“.", g: "Schau in die Liste." }],
        erklaerung: { m: "Bergfried – Palas – Ringmauer – Halsgraben.", g: "Bergfried – Palas – Ringmauer – Halsgraben." }
      },
      {
        id: "a6", typ: "offen",
        frage: { m: "Sachurteil: War das Leben auf einer Burg romantisch? Begründe deine Meinung.", g: "War das Leben auf der Burg schön? Schreibe deine Meinung mit einem Grund." },
        kriterien: [
          { m: "Gegen „romantisch“: Kälte, Dunkelheit, Enge, wenig Wasser, schlechte Hygiene, Gefahr von Belagerungen.", g: "Nicht schön: kalt, dunkel, eng." },
          { m: "Für die Burgherren gab es aber auch Vorteile: Schutz, Ansehen, Macht über das Umland.", g: "Aber: Schutz und Macht für die Burgherren." },
          { m: "Unser heutiges Bild ist von Filmen, Märchen und umgebauten Burgen geprägt.", g: "Filme zeigen Burgen oft zu schön." }
        ]
      },
      {
        id: "a7", typ: "analog",
        frage: { m: "Recherche: Eine Burg in deiner Nähe", g: "Suche eine Burg in deiner Nähe" },
        schritte: [
          { m: "Suche auf einer Karte oder im Internet eine Burg oder Burgruine in deiner Umgebung.", g: "Suche eine Burg oder Ruine in deiner Nähe." },
          { m: "Notiere im Heft: Name, Lage (Berg oder Wasser?), wann sie ungefähr gebaut wurde, wie sie heute aussieht.", g: "Schreibe auf: Name, wo sie steht, wie sie heute aussieht." },
          { m: "Zeichne eine einfache Skizze und beschrifte drei Bauteile.", g: "Male die Burg und beschrifte zwei Teile." }
        ]
      }
    ],
    merke: {
      m: [
        "Burgen (meist 11.–13. Jahrhundert) waren Wohnsitz, Festung und Herrschaftszentrum des Adels.",
        "Wichtige Bauteile: Bergfried, Palas, Ringmauer, Torhaus, Halsgraben, Kapelle, Brunnen, Wirtschaftsgebäude.",
        "Der Alltag auf der Burg war eng, kalt und unbequem – nicht so romantisch wie in Filmen."
      ],
      g: [
        "Burgen waren Wohnhaus, Festung und Zeichen der Macht.",
        "Teile: Bergfried, Palas, Ringmauer, Torhaus, Graben, Kapelle, Brunnen.",
        "Das Leben auf der Burg war kalt und eng."
      ]
    }
  },

  // =====================================================================
  // STATION 7 – Heraldik-Schule
  // =====================================================================
  {
    id: "s7", nr: 7, status: "entwurf",
    titel: "Heraldik-Schule",
    untertitel: "Nach welchen Regeln entsteht ein Wappen?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Wappen folgen festen Regeln, damit man sie auch aus der Ferne erkennt. Warum entstanden sie – welche Regeln gibt es – und wie beschreibt man ein Wappen in Worten?",
      g: "Für Wappen gibt es Regeln. Warum gibt es Wappen? Welche Regeln sind das?"
    },
    bloecke: [
      {
        art: "text", titel: "Warum entstanden Wappen?",
        text: {
          m: "In der Schlacht bei Hastings im Jahr 1066 kam das Gerücht auf, Herzog Wilhelm von der Normandie sei gefallen. Auf dem berühmten Teppich von Bayeux sieht man, wie er seinen Helm hochschiebt, damit seine Krieger ihn erkennen. Die Schilde auf dem Teppich sind bunt bemalt – aber das sind noch keine festen Wappen.\n\nIm 12. Jahrhundert verdeckten Helme das Gesicht immer mehr. Gleichzeitig begannen adlige Familien, feste farbige Zeichen auf Schild, Fahne und Pferdedecke zu tragen, die vom Vater an die Kinder vererbt wurden: Wappen. Man brauchte sie in der Schlacht, beim Turnier und auf Siegeln, mit denen Urkunden beglaubigt wurden.\n\nDie Wappenkunde heißt Heraldik. Der Name kommt von den Herolden: Sie kannten die Wappen und riefen zum Beispiel beim Turnier die Ritter aus.",
          g: "Im Jahr 1066 gab es eine Schlacht bei Hastings. Herzog Wilhelm schiebt seinen Helm hoch. So sehen seine Krieger: Er lebt noch! Das zeigt ein alter Bildteppich.\n\nBald verdeckten die Helme das Gesicht ganz. Darum malten Adlige feste Zeichen auf ihre Schilde: Wappen. Die Kinder bekamen das Wappen der Eltern.\n\nDie Wappenkunde heißt Heraldik."
        },
        bild: {
          id: "bayeux-wilhelm",
          klein: true,
          alt: { m: "Gestickte Szene: Ein Reiter im Kettenhemd schiebt mit der Hand seinen Helm nach oben, sodass sein Gesicht zu sehen ist", g: "Gestickter Reiter schiebt seinen Helm hoch" },
          unterschrift: {
            m: "Ausschnitt aus dem Teppich von Bayeux (um 1070–1080): Herzog Wilhelm schiebt in der Schlacht bei Hastings 1066 seinen Helm hoch, damit ihn seine Leute erkennen. Der Teppich ist eigentlich eine fast 70 Meter lange Stickerei.",
            g: "Teppich von Bayeux (um 1075): Wilhelm zeigt sein Gesicht."
          }
        }
      },
      {
        art: "text", titel: "Die Teile eines Wappens",
        text: {
          m: "Der wichtigste Teil eines Wappens ist der Schild. Darauf sind Farben, Teilungen und Figuren zu sehen. Darüber kann das Oberwappen stehen: der Helm, die Helmdecke (ein Tuch in den Farben des Schildes) und die Helmzier, eine Figur oben auf dem Helm – bei Hartmann von Aue aus Station 1 ist es ein Adlerkopf.\n\nWichtig: Rechts und links werden in der Heraldik aus Sicht des Schildträgers bestimmt, der hinter dem Schild steht. „Heraldisch rechts“ ist für uns Betrachter also links.",
          g: "Der wichtigste Teil ist der Schild. Darüber kann ein Helm sein. Am Helm hängt ein Tuch: die Helmdecke. Oben auf dem Helm ist eine Figur: die Helmzier.\n\nAchtung: In der Wappenkunde sind rechts und links vertauscht. Man schaut so, als würde man hinter dem Schild stehen."
        },
        grafik: "wappenteile",
        bild: {
          id: "stroehl-t19",
          alt: { m: "Tafel mit 18 farbigen Wappen: Schilde mit Topfhelmen darüber und fantasievoller Helmzier wie Hörnern, Flügeln, Federn und Tierköpfen", g: "Viele bunte Wappen mit Helmen und Helmzier" },
          unterschrift: {
            m: "Wappen aus der Weingartner und der Heidelberger Liederhandschrift (Anfang des 14. Jahrhunderts), nachgezeichnet für den „Heraldischen Atlas“ von Hugo Gerhard Ströhl (1899). Die Weingartner Handschrift ist nach dem Kloster Weingarten benannt. Suche Schild, Helm und Helmzier!",
            g: "Echte Wappen aus alten Büchern, etwa 700 Jahre alt. Ein Buch heißt nach dem Kloster Weingarten. Finde Schild, Helm und Helmzier!"
          }
        }
      },
      {
        art: "text", titel: "Farben und die wichtigste Regel",
        text: {
          m: "In der Heraldik gibt es nur wenige Farben, die Tinkturen. Gold (gemalt als Gelb) und Silber (gemalt als Weiß) heißen Metalle. Rot, Blau, Schwarz und Grün heißen Farben. Dazu kommen Pelzwerke wie Hermelin und Feh.\n\nDie wichtigste Regel lautet: Nicht Farbe auf Farbe und nicht Metall auf Metall. Ein roter Löwe auf blauem Grund ist also falsch, ein goldener Löwe auf blauem Grund richtig. So entstehen starke Kontraste, und man erkennt das Wappen auch von Weitem. Ausnahmen gibt es, aber sie sind selten.",
          g: "Wappen haben nur wenige Farben. Gold (gelb) und Silber (weiß) heißen Metalle. Rot, Blau, Schwarz und Grün heißen Farben.\n\nDie wichtigste Regel: Nie Farbe auf Farbe. Nie Metall auf Metall. Ein goldener Löwe auf Blau ist richtig. Ein roter Löwe auf Blau ist falsch. So erkennt man das Wappen von Weitem."
        },
        grafik: "tinkturen"
      },
      {
        art: "text", titel: "Heroldsbilder, Figuren und Wappen in Worten",
        text: {
          m: "Teilt man den Schild durch gerade Linien, entstehen Heroldsbilder, zum Beispiel geteilt, gespalten, geviert, Balken, Pfahl oder Sparren. Dazu kommen gemeine Figuren: Tiere (besonders häufig Löwe und Adler), Pflanzen (Lilie, Rose), Gegenstände (Schlüssel, Turm, Rad) oder Sterne. Gute Wappen sind einfach: wenige Farben, große Figuren.\n\nManche Wappen spielen auf den Namen an. Sie heißen redende Wappen: Berlin hat einen Bären im Wappen, die Stadt Scheer in Oberschwaben eine Schere.\n\nWappen werden in Worten beschrieben – das heißt Blasonierung. Man nennt zuerst die Farbe des Schildes, dann die Figur und ihre Farbe: „In Blau ein goldener Stern.“",
          g: "Man kann den Schild teilen: oben und unten, links und rechts, mit Streifen oder einem Kreuz. Dazu kommen Figuren: Tiere wie Löwe und Adler, Pflanzen wie die Lilie, Dinge wie Schlüssel oder Turm.\n\nManche Wappen passen zum Namen: Berlin hat einen Bären.\n\nMan beschreibt ein Wappen so: zuerst die Farbe vom Schild, dann die Figur. Zum Beispiel: „In Blau ein goldener Stern.“"
        },
        grafik: "heroldsbilder",
        bild: {
          id: "stroehl-t21",
          alt: { m: "Tafel mit 20 farbigen Wappen, darauf unter anderem Adler, Hahn, Schwan, Pferd, Lilie, Rose, ein Turm und ein Baum; über den Schilden Helme mit Helmzier und alte Namensbeschriftungen", g: "Viele bunte Wappen mit Tieren, Blumen und einem Turm" },
          unterschrift: {
            m: "Wappen aus der Zürcher Wappenrolle (um 1340), nachgezeichnet von Hugo Gerhard Ströhl (1899). Welche gemeinen Figuren erkennst du? Tipp: Adler, Schwan, Pferd, Lilie, Rose, Turm …",
            g: "Wappen aus der Zürcher Wappenrolle (um 1340). Welche Tiere und Dinge findest du?"
          }
        }
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "beschriften",
        frage: { m: "Benenne die Teile des Wappens.", g: "Welche Nummer ist welcher Teil?" },
        grafik: "wappenteile",
        marken: [
          { nr: 1, loesung: "Helmzier" }, { nr: 2, loesung: "Helm" }, { nr: 3, loesung: "Helmdecke" },
          { nr: 4, loesung: "Schild" }, { nr: 5, loesung: "Heroldsbild (Balken)" }, { nr: 6, loesung: "gemeine Figur (Stern)" }
        ],
        tipps: [{ m: "Die Helmzier sitzt ganz oben, die Helmdecke hängt wie ein Tuch an den Seiten.", g: "Ganz oben ist die Helmzier." }],
        erklaerung: { m: "1 Helmzier, 2 Helm, 3 Helmdecke, 4 Schild, 5 Heroldsbild (Balken), 6 gemeine Figur (Stern).", g: "1 Helmzier, 2 Helm, 3 Helmdecke, 4 Schild, 5 Balken, 6 Stern." }
      },
      {
        id: "a2", typ: "zuordnen",
        frage: { m: "Metall oder Farbe? Ordne die Tinkturen zu.", g: "Metall oder Farbe?" },
        kategorien: ["Metall", "Farbe"],
        karten: [
          { text: "Gold (Gelb)", kat: 0 }, { text: "Silber (Weiß)", kat: 0 },
          { text: "Rot", kat: 1 }, { text: "Blau", kat: 1 }, { text: "Schwarz", kat: 1 }, { text: "Grün", kat: 1 }
        ],
        tipps: [{ m: "Es gibt nur zwei Metalle.", g: "Nur Gold und Silber sind Metalle." }],
        erklaerung: { m: "Metalle: Gold und Silber · Farben: Rot, Blau, Schwarz, Grün.", g: "Metalle: Gold, Silber · Farben: Rot, Blau, Schwarz, Grün." }
      },
      {
        id: "a3", typ: "mc",
        frage: { m: "Hält dieses Wappen die Farbregel ein?", g: "Ist dieses Wappen richtig?" },
        grafik: { wappen: { teilung: "ohne", farben: ["blau"], figur: "stern", figurFarbe: "rot" }, titel: "In Blau ein roter Stern" },
        optionen: ["Ja, alles richtig.", "Nein – Farbe auf Farbe.", "Nein – Metall auf Metall."],
        richtig: 1, mischen: false,
        tipps: [{ m: "Ist Rot ein Metall oder eine Farbe? Und Blau?", g: "Rot und Blau sind beides Farben." }],
        erklaerung: { m: "Ein roter Stern auf Blau: Farbe auf Farbe – schlecht zu erkennen und gegen die Regel.", g: "Rot auf Blau ist Farbe auf Farbe. Das ist falsch." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Und dieses Wappen?", g: "Und dieses Wappen?" },
        grafik: { wappen: { teilung: "ohne", farben: ["silber"], figur: "turm", figurFarbe: "gold" }, titel: "In Silber ein goldener Turm" },
        optionen: ["Ja, alles richtig.", "Nein – Farbe auf Farbe.", "Nein – Metall auf Metall."],
        richtig: 2, mischen: false,
        tipps: [{ m: "Gold und Silber – was sind sie?", g: "Gold und Silber sind beides Metalle." }],
        erklaerung: { m: "Ein goldener Turm auf Silber: Metall auf Metall – Gelb auf Weiß ist kaum zu erkennen.", g: "Gold auf Silber ist Metall auf Metall. Das ist falsch." }
      },
      {
        id: "a5", typ: "mc",
        frage: { m: "Und dieses?", g: "Und dieses?" },
        grafik: { wappen: { teilung: "balken", farben: ["rot", "silber"], figur: null }, titel: "In Rot ein silberner Balken" },
        optionen: ["Ja, alles richtig.", "Nein – Farbe auf Farbe.", "Nein – Metall auf Metall."],
        richtig: 0, mischen: false,
        tipps: [{ m: "Silber ist ein Metall, Rot eine Farbe.", g: "Silber ist Metall, Rot ist Farbe." }],
        erklaerung: { m: "Silber auf Rot: Metall auf Farbe – genau so soll es sein. (Das ist übrigens das Wappen Österreichs.)", g: "Silber auf Rot ist richtig." }
      },
      {
        id: "a6", typ: "mc",
        frage: { m: "Welche Beschreibung (Blasonierung) passt zu diesem Wappen?", g: "Welcher Satz beschreibt das Wappen?" },
        grafik: { wappen: { teilung: "ohne", farben: ["blau"], figur: "stern", figurFarbe: "gold" }, titel: "Wappen mit Stern" },
        optionen: ["In Blau ein goldener Stern.", "In Gold ein blauer Stern.", "In Blau ein silberner Stern.", "Ein gelber Stern im Himmel."],
        richtig: 0,
        tipps: [{ m: "Zuerst die Farbe des Schildes, dann die Figur mit ihrer Farbe. Gelb heißt in der Heraldik Gold.", g: "Zuerst die Farbe vom Schild. Gelb heißt Gold." }],
        erklaerung: { m: "„In Blau ein goldener Stern“ – erst das Feld, dann die Figur.", g: "„In Blau ein goldener Stern.“" }
      },
      {
        id: "a7", typ: "luecke",
        frage: { m: "Fülle die Lücken aus.", g: "Wähle das richtige Wort." },
        text: "Wappen entstanden im [[12.|12|zwölften]] Jahrhundert. Die Wappenkunde heißt [[Heraldik]]. Gold und Silber nennt man [[Metalle]]. Ein Wappen, dessen Bild auf den Namen anspielt, heißt [[redendes]] Wappen. Die Beschreibung eines Wappens in Worten heißt [[Blasonierung]].",
        ablenker: ["15.", "Farben", "Tinktur"],
        tipps: [{ m: "Alle Begriffe stehen in den Texten dieser Station.", g: "Lies die Texte noch einmal." }],
        erklaerung: { m: "12. – Heraldik – Metalle – redendes – Blasonierung.", g: "12. – Heraldik – Metalle – redendes – Blasonierung." }
      },
      {
        id: "a8", typ: "analog",
        frage: { m: "Das Wappen deiner Stadt oder Gemeinde", g: "Das Wappen deines Ortes" },
        schritte: [
          { m: "Suche das Wappen deiner Stadt oder Gemeinde (Rathaus, Ortsschild, Internet) und zeichne es farbig ins Heft.", g: "Suche das Wappen deines Ortes. Male es ins Heft." },
          { m: "Beschreibe es in einem Satz wie ein Herold (Blasonierung).", g: "Schreibe: „In … ein …“" },
          { m: "Prüfe: Hält es die Farbregel ein? Ist es ein redendes Wappen?", g: "Prüfe: Ist die Farbregel eingehalten?" }
        ]
      }
    ],
    merke: {
      m: [
        "Wappen entstanden im 12. Jahrhundert zur Erkennung (Schlacht, Turnier, Siegel) und wurden vererbt. Die Wappenkunde heißt Heraldik.",
        "Teile: Schild – Oberwappen mit Helm, Helmdecke, Helmzier. Heraldisch rechts ist vom Betrachter aus links.",
        "Tinkturen: Metalle (Gold, Silber), Farben (Rot, Blau, Schwarz, Grün), Pelzwerk. Regel: nicht Farbe auf Farbe, nicht Metall auf Metall.",
        "Heroldsbilder (Teilungen) und gemeine Figuren; Beschreibung in Worten = Blasonierung."
      ],
      g: [
        "Wappen gibt es seit dem 12. Jahrhundert. Wappenkunde heißt Heraldik.",
        "Teile: Schild, Helm, Helmdecke, Helmzier.",
        "Regel: nie Farbe auf Farbe, nie Metall auf Metall.",
        "Beschreibung: „In Blau ein goldener Stern.“"
      ]
    }
  },

  // =====================================================================
  // STATION 8 – Wappenwerkstatt & Abschluss
  // =====================================================================
  {
    id: "s8", nr: 8, status: "entwurf",
    titel: "Wappenwerkstatt",
    untertitel: "Dein eigenes Wappen – und wer durfte eigentlich eines führen?",
    dauer: "1 Unterrichtsstunde",
    leitfrage: {
      m: "Jetzt gestaltest du dein eigenes Wappen nach den Regeln der Heraldik. Und zum Schluss die große Frage: Hatten im Mittelalter wirklich nur Ritter ein Wappen?",
      g: "Jetzt machst du dein eigenes Wappen. Und: Hatten nur Ritter ein Wappen?"
    },
    bloecke: [
      {
        art: "text", titel: "Wer durfte ein Wappen führen?",
        text: {
          m: "Die ersten Wappen trugen im 12. Jahrhundert Adlige. Doch schon bald führten auch Bischöfe, Klöster und Städte Wappen, denn Wappen wurden auch auf Siegeln verwendet, mit denen man Urkunden beglaubigte. Ab dem 13. und 14. Jahrhundert legten sich auch Bürger, Handwerkerzünfte und in manchen Gegenden, etwa in der Schweiz, sogar Bauern Wappen zu. Bürger wählten dafür oft Werkzeuge, Hausmarken oder Gebrauchsgegenstände.\n\nEin Wappen war also kein Vorrecht des Adels. Grundsätzlich konnte jede Person führen, die rechtlich handeln konnte. Der Adel nutzte Wappen aber am meisten, um Herkunft, Rang und Macht zu zeigen.",
          g: "Zuerst hatten Adlige Wappen. Bald hatten auch Bischöfe, Klöster und Städte ein Wappen. Später hatten auch Bürger und Handwerker Wappen. In manchen Gegenden sogar Bauern. Bürger malten oft Werkzeuge in ihr Wappen.\n\nWappen gab es also nicht nur beim Adel. Aber der Adel zeigte mit Wappen besonders gern seine Macht."
        }
      },
      {
        art: "konfigurator",
        link: "konfigurator.html",
        text: {
          m: "Im Wappenkonfigurator wählst du Schildform, Teilung, Farben und Figuren. Eine Checkliste zeigt dir, ob du alle wichtigen Regeln der Heraldik beachtet hast. Es gibt kein Richtig oder Falsch – es ist dein Wappen!",
          g: "Im Konfigurator machst du dein Wappen. Eine Liste hilft dir, an die Regeln zu denken."
        }
      }
    ],
    aufgaben: [
      {
        id: "a1", typ: "analog",
        frage: { m: "Dein eigenes Wappen – Entwurf", g: "Dein eigenes Wappen" },
        info: { m: "Plane dein Wappen erst im Heft. Setze es danach im Wappenkonfigurator um und speichere oder drucke es.", g: "Plane zuerst im Heft. Dann baue es im Konfigurator." },
        schritte: [
          { m: "Überlege: Wofür stehst du? Hobbys, Stärken, dein Name, dein Wohnort? Wähle höchstens zwei Ideen.", g: "Was passt zu dir? Wähle eine oder zwei Ideen." },
          { m: "Wähle eine Teilung oder ein Heroldsbild und höchstens zwei bis drei Tinkturen. Achte auf die Farbregel!", g: "Wähle zwei Farben. Denke an die Regel: nie Farbe auf Farbe." },
          { m: "Wähle eine Figur und zeichne sie groß und einfach – so, dass man sie aus der Ferne erkennt.", g: "Male eine große, einfache Figur." },
          { m: "Beschreibe dein Wappen in einem Satz (Blasonierung) und begründe deine Wahl in zwei Sätzen.", g: "Schreibe: „In … ein …“. Und: Warum hast du das gewählt?" }
        ]
      },
      {
        id: "a2", typ: "mc",
        frage: { m: "Abschlussquiz 1: Wer gehörte nach der Dreiständelehre zu den „Betern“?", g: "Quiz 1: Wer sind die „Beter“?" },
        optionen: ["die Geistlichen", "die Ritter", "die Bauern", "die Händler"],
        richtig: 0,
        tipps: [{ m: "Station 2", g: "Station 2" }],
        erklaerung: { m: "Die Geistlichen – Priester, Mönche, Nonnen – beteten für alle.", g: "Die Geistlichen beten." }
      },
      {
        id: "a3", typ: "mc",
        frage: { m: "Quiz 2: Was ist ein Frondienst?", g: "Quiz 2: Was ist Frondienst?" },
        optionen: ["Arbeit ohne Lohn für den Grundherrn", "ein Gottesdienst am Sonntag", "der Kriegsdienst eines Vasallen", "eine Abgabe an die Kirche"],
        richtig: 0,
        tipps: [{ m: "Station 3", g: "Station 3" }],
        erklaerung: { m: "Frondienst war Arbeit, die hörige Bauern ohne Lohn für den Grundherrn leisten mussten.", g: "Frondienst: Arbeit ohne Lohn für den Grundherrn." }
      },
      {
        id: "a4", typ: "mc",
        frage: { m: "Quiz 3: Wer bekam ursprünglich den Zehnt?", g: "Quiz 3: Wer bekam den Zehnt?" },
        optionen: ["der König", "die Kirche", "die Ritter", "die Stadt"],
        richtig: 1,
        tipps: [{ m: "Station 3", g: "Station 3" }],
        erklaerung: { m: "Der Zehnt war ursprünglich eine Abgabe an die Kirche.", g: "Die Kirche." }
      },
      {
        id: "a5", typ: "mc",
        frage: { m: "Quiz 4: Was erhielt ein Vasall von seinem Lehnsherrn?", g: "Quiz 4: Was bekam ein Vasall?" },
        optionen: ["Land (ein Lehen) und Schutz", "nur Geld", "einen Platz im Kloster", "nichts"],
        richtig: 0,
        tipps: [{ m: "Station 5", g: "Station 5" }],
        erklaerung: { m: "Land und Schutz – dafür schuldete der Vasall Treue, Rat und Kriegsdienst.", g: "Land und Schutz." }
      },
      {
        id: "a6", typ: "mc",
        frage: { m: "Quiz 5: Wie heißt der höchste Turm einer Burg?", g: "Quiz 5: Wie heißt der höchste Turm?" },
        optionen: ["Palas", "Bergfried", "Kreuzgang", "Zwinger"],
        richtig: 1,
        tipps: [{ m: "Station 6", g: "Station 6" }],
        erklaerung: { m: "Der Bergfried.", g: "Der Bergfried." }
      },
      {
        id: "a7", typ: "mc",
        frage: { m: "Quiz 6: Welche Regel gilt in der Heraldik?", g: "Quiz 6: Welche Regel gilt für Wappen?" },
        optionen: ["Nicht Farbe auf Farbe, nicht Metall auf Metall.", "Jedes Wappen braucht mindestens fünf Farben.", "Wappen dürfen nur Tiere zeigen.", "Rot bedeutet immer Mut."],
        richtig: 0,
        tipps: [{ m: "Station 7", g: "Station 7" }],
        erklaerung: { m: "Nicht Farbe auf Farbe, nicht Metall auf Metall. Feste Bedeutungen für Farben gab es dagegen nicht.", g: "Nie Farbe auf Farbe, nie Metall auf Metall." }
      },
      {
        id: "a8", typ: "mc",
        frage: { m: "Quiz 7: Wer führte im Mittelalter Wappen?", g: "Quiz 7: Wer hatte Wappen?" },
        optionen: ["nur Könige", "nur Ritter", "Adlige, aber auch Kirchen, Städte, Bürger und manchmal Bauern", "niemand – Wappen gibt es erst seit 1900"],
        richtig: 2,
        tipps: [{ m: "Lies den Text „Wer durfte ein Wappen führen?“.", g: "Lies den ersten Text dieser Station." }],
        erklaerung: { m: "Wappen waren kein Vorrecht des Adels: Auch Kirchen, Städte, Bürger, Zünfte und in manchen Gegenden Bauern führten Wappen.", g: "Nicht nur Adlige: auch Städte, Bürger und manchmal Bauern." }
      },
      {
        id: "a9", typ: "offen",
        frage: { m: "Rückblick: „Wappen zeigen, dass die Ständegesellschaft nicht ganz so starr war, wie die Pyramide vermuten lässt.“ Nimm Stellung.", g: "Hatten nur Ritter Wappen? Was zeigt das über die Gesellschaft im Mittelalter? Schreibe zwei Sätze." },
        kriterien: [
          { m: "Auch Städte, Bürger und teils Bauern führten Wappen – die Ständeordnung war also kein starres Gefängnis.", g: "Auch Bürger und Bauern hatten Wappen." },
          { m: "Bürger in den Städten kommen in der Pyramide gar nicht vor, wurden aber immer wichtiger.", g: "Die Bürger fehlen in der Pyramide." },
          { m: "Trotzdem: Macht, Land und Ansehen blieben ungleich verteilt; der Adel nutzte Wappen am stärksten.", g: "Aber: Der Adel hatte trotzdem viel mehr Macht." }
        ]
      },
      {
        id: "a10", typ: "analog",
        frage: { m: "Kann-Liste: Das habe ich gelernt", g: "Kann-Liste" },
        info: { m: "Gehe die Liste durch. Was du noch nicht sicher kannst, wiederholst du in der passenden Station.", g: "Was kannst du schon? Was übst du noch?" },
        schritte: [
          { m: "Ich kann die drei Stände nennen und erklären, warum die Ständepyramide ein Modell ist. (Station 2)", g: "Ich kenne die drei Stände. (Station 2)" },
          { m: "Ich kann Grundherrschaft, Frondienst und Zehnt erklären. (Station 3)", g: "Ich weiß, was Frondienst und Zehnt sind. (Station 3)" },
          { m: "Ich kann das Leben im Kloster beschreiben. (Station 4)", g: "Ich weiß, wie Mönche lebten. (Station 4)" },
          { m: "Ich kann das Lehnswesen erklären und den Weg zum Ritter beschreiben. (Station 5)", g: "Ich kann das Lehnswesen erklären. (Station 5)" },
          { m: "Ich kann die Teile einer Burg benennen. (Station 6)", g: "Ich kenne die Teile einer Burg. (Station 6)" },
          { m: "Ich kann ein Wappen nach den Regeln der Heraldik gestalten und beschreiben. (Station 7 und 8)", g: "Ich kann ein Wappen machen und beschreiben. (Station 7 und 8)" }
        ]
      }
    ],
    merke: {
      m: [
        "Wappen führten nicht nur Adlige, sondern auch Kirchen, Städte, Bürger, Zünfte und in manchen Gegenden Bauern.",
        "Ein gutes Wappen ist einfach, hält die Farbregel ein und lässt sich in Worten beschreiben.",
        "Viel vom Mittelalter begegnet uns heute noch: Wappen, Burgen, Klöster, Ortsnamen."
      ],
      g: [
        "Wappen hatten nicht nur Adlige.",
        "Ein gutes Wappen ist einfach und hält die Farbregel ein.",
        "Vieles aus dem Mittelalter gibt es heute noch."
      ]
    }
  }
];
