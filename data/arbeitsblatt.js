/* =========================================================
   Arbeitsblatt „Leben im Mittelalter“ – Wiederholung zu Station 1–8
   Jede Aufgabe gibt es in zwei Fassungen: m (M-Niveau) und g (Einfache Sprache).
   Bausteine im HTML:
     <span class="lk"></span>          Schreiblinie im Text (class="lk kurz" = kurz)
     <div class="zeilen" style="--n:2"></div>   Schreibzeilen
     <span class="kasten"></span>      Ankreuzkästchen
     <div class="wortkasten">…</div>   Wörter zum Einsetzen
     <div class="wappen-reihe" data-wappen='[…]'></div>   Wappen (js/wappen.js)
   Die Lösungen stehen NICHT hier, sondern verschlüsselt in data/loesungen.js.
   ========================================================= */
window.ARBEITSBLATT = {
  titel: { m: "Leben im Mittelalter – Wiederholung", g: "Leben im Mittelalter – Wiederholung" },
  hinweis: {
    m: "Nutze die Infotexte der Stationen 1 bis 8. Arbeite sauber und in ganzen Sätzen, wo Linien vorgegeben sind.",
    g: "Lies in den Stationen 1 bis 8 nach. Die Wörter in den Kästen helfen dir."
  },
  aufgaben: [
    {
      nr: 1, station: 1, titel: { m: "Wann war das Mittelalter?", g: "Wann war das Mittelalter?" },
      m: `<p>a) Ergänze: Das Mittelalter dauerte von etwa <span class="lk kurz"></span> bis etwa <span class="lk kurz"></span> nach Christus.</p>
<p>b) Ordne den drei Abschnitten die passenden Zeiträume zu.</p>
<div class="wortkasten">etwa 1250–1500 · etwa 500–1050 · etwa 1050–1250</div>
<table class="ab-tab gleich"><tr><th>Frühmittelalter</th><th>Hochmittelalter</th><th>Spätmittelalter</th></tr><tr><td></td><td></td><td></td></tr></table>
<p>c) Nenne zwei Ereignisse, mit denen das Mittelalter um 1500 zu Ende ging.</p>
<div class="zeilen" style="--n:2"></div>`,
      g: `<p>a) Setze ein: Das Mittelalter dauerte von etwa <span class="lk kurz"></span> bis etwa <span class="lk kurz"></span> nach Christus.</p>
<div class="wortkasten">500 · 1500</div>
<p>b) Schreibe die Zeiträume in die Tabelle.</p>
<div class="wortkasten">etwa 1250–1500 · etwa 500–1050 · etwa 1050–1250</div>
<table class="ab-tab gleich"><tr><th>Frühmittelalter<br><small>(früh)</small></th><th>Hochmittelalter<br><small>(Mitte)</small></th><th>Spätmittelalter<br><small>(spät)</small></th></tr><tr><td></td><td></td><td></td></tr></table>`
    },
    {
      nr: 2, station: 2, titel: { m: "Die Ständeordnung", g: "Die drei Stände" },
      m: `<p>a) Um das Jahr 1025 beschrieb ein Bischof die Christenheit in drei Gruppen. Ergänze die Tabelle.</p>
<table class="ab-tab gleich"><tr><th>Aufgabe des Standes</th><th>Name des Standes</th><th>Wer gehörte dazu? (Beispiele)</th></tr>
<tr><td>Die einen beten.</td><td></td><td></td></tr>
<tr><td>Die anderen kämpfen.</td><td></td><td></td></tr>
<tr><td>Die dritten arbeiten.</td><td></td><td></td></tr></table>
<p>b) Die „Ständepyramide“ ist ein Modell aus heutiger Zeit. Nenne zwei Dinge, die sie nicht zeigt.</p>
<div class="zeilen" style="--n:2"></div>`,
      g: `<p>a) Setze die Stände ein.</p>
<div class="wortkasten">Adel · Bauern · Geistliche</div>
<table class="ab-tab"><tr><th>Aufgabe</th><th>Stand</th></tr>
<tr><td>Sie beten.</td><td></td></tr>
<tr><td>Sie kämpfen und schützen das Land.</td><td></td></tr>
<tr><td>Sie arbeiten und ernähren alle.</td><td></td></tr></table>
<p>b) Die Ständepyramide ist ein Modell. Wer fehlt darin? Kreuze <strong>zwei</strong> an.</p>
<p class="ankreuz"><span class="kasten"></span> Bürger in den Städten <span class="kasten"></span> der König <span class="kasten"></span> Juden <span class="kasten"></span> die Bauern</p>`
    },
    {
      nr: 3, station: 3, titel: { m: "Bauern und Grundherrschaft", g: "Die Bauern" },
      m: `<p>a) Setze die passenden Wörter ein. Zwei Wörter bleiben übrig.</p>
<div class="wortkasten">Abgaben · Dreifelderwirtschaft · Frondienste · Grundherrn · hörig · Lehen · Vasall · Zehnt</div>
<p class="lueckentext">Das Land gehörte meist nicht den Bauern, sondern einem <span class="lk"></span>. Die Bauern mussten ihm <span class="lk"></span> geben, zum Beispiel einen Teil der Ernte. Außerdem mussten sie <span class="lk"></span> leisten, also ohne Lohn auf den Feldern des Herrenhofs arbeiten. Viele Bauern waren <span class="lk"></span>, also unfrei. Die Kirche verlangte zusätzlich den <span class="lk"></span>. Bei der <span class="lk"></span> lag nur noch ein Drittel des Ackers brach.</p>
<p>b) Erkläre, warum die Dreifelderwirtschaft zu mehr Ernte führte.</p>
<div class="zeilen" style="--n:2"></div>`,
      g: `<p>Setze die Wörter ein.</p>
<div class="wortkasten">Abgaben · Frondienste · Grundherrn · hörig · Zehnt</div>
<p class="lueckentext">Das Land gehörte meist einem <span class="lk"></span>. Die Bauern mussten ihm einen Teil der Ernte geben. Das nennt man <span class="lk"></span>. Sie mussten auch ohne Lohn für ihn arbeiten. Das nennt man <span class="lk"></span>. Viele Bauern waren unfrei. Man sagt: Sie waren <span class="lk"></span>. Die Kirche wollte auch etwas von der Ernte: den <span class="lk"></span>.</p>`
    },
    {
      nr: 4, station: 4, titel: { m: "Kirche und Kloster", g: "Im Kloster" },
      m: `<p>Richtig oder falsch? Kreuze an.</p>
<table class="ab-tab rf"><tr><th>Aussage</th><th>richtig</th><th>falsch</th></tr>
<tr><td>Mönche und Nonnen versprachen Gehorsam, ein Leben ohne eigenen Besitz und ohne Ehe.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Der Spruch „ora et labora“ steht wörtlich so in der Klosterregel.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>In Klöstern wurden Bücher von Hand abgeschrieben und Kranke gepflegt.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Die hohen Kirchenämter, zum Beispiel Bischof, bekamen meist Bauernsöhne.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Bischöfe und Klöster waren oft Grundherren über viele Bauern.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr></table>`,
      g: `<p>Richtig oder falsch? Kreuze an.</p>
<table class="ab-tab rf"><tr><th>Aussage</th><th>richtig</th><th>falsch</th></tr>
<tr><td>Mönche und Nonnen durften nicht heiraten.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Im Kloster schrieb man Bücher von Hand ab.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Im Kloster wurde nie gebetet.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr>
<tr><td>Im Kloster pflegte man Kranke.</td><td><span class="kasten"></span></td><td><span class="kasten"></span></td></tr></table>`
    },
    {
      nr: 5, station: 5, titel: { m: "Lehnswesen und Ritter", g: "Lehen und Ritter" },
      m: `<p>a) Setze ein.</p>
<div class="wortkasten">Hilfe · Kriegsdienst · Lehnsherr · Schutz · Vasall</div>
<p class="lueckentext">Der <span class="lk"></span> vergibt ein Lehen, also Land und Rechte. Wer es bekommt, heißt <span class="lk"></span>. Er schwört Treue und schuldet „Rat und <span class="lk"></span>“: Er berät seinen Herrn und leistet <span class="lk"></span>. Dafür schuldet ihm der Lehnsherr <span class="lk"></span>.</p>
<p>b) So wurde man Ritter. Nummeriere die Stufen (1–3) und ergänze das ungefähre Alter.</p>
<table class="ab-tab"><tr><th class="nr">Nr.</th><th>Stufe</th><th>Alter (etwa)</th></tr>
<tr><td></td><td>Knappe eines Ritters</td><td></td></tr>
<tr><td></td><td>Schwertleite (feierlich mit dem Schwert umgürtet)</td><td></td></tr>
<tr><td></td><td>Page am Hof eines anderen Herrn</td><td></td></tr></table>
<p>c) Stammt das Wort „Raubritter“ aus dem Mittelalter? Begründe kurz.</p>
<div class="zeilen" style="--n:2"></div>`,
      g: `<p>a) Setze ein.</p>
<div class="wortkasten">Lehnsherr · Schutz · Vasall</div>
<p class="lueckentext">Der <span class="lk"></span> gibt Land. Wer das Land bekommt, heißt <span class="lk"></span>. Er muss treu sein und für seinen Herrn kämpfen. Dafür bekommt er <span class="lk"></span>.</p>
<p>b) So wurde man Ritter. Schreibe 1, 2, 3 in die richtige Reihenfolge.</p>
<table class="ab-tab"><tr><th class="nr">Nr.</th><th>Stufe</th></tr>
<tr><td></td><td>Knappe (etwa 14 Jahre)</td></tr>
<tr><td></td><td>Schwertleite: Er wird Ritter (etwa 21 Jahre)</td></tr>
<tr><td></td><td>Page (etwa 7 Jahre)</td></tr></table>`
    },
    {
      nr: 6, station: 6, titel: { m: "Die Burg", g: "Die Burg" },
      m: `<p>a) Ordne zu: Schreibe den passenden Buchstaben hinter jeden Begriff.</p>
<div class="zwei-spalten"><ol class="ab-liste">
<li>Bergfried <span class="lk kurz"></span></li><li>Palas <span class="lk kurz"></span></li><li>Ringmauer <span class="lk kurz"></span></li><li>Halsgraben <span class="lk kurz"></span></li><li>Zisterne <span class="lk kurz"></span></li></ol>
<ul class="ab-liste buchstaben">
<li><b>A</b> Wohn- und Saalgebäude der Burgherrenfamilie</li>
<li><b>B</b> tiefer Graben, der die Burg vom Berghang trennt</li>
<li><b>C</b> höchster Turm: Ausguck und letzte Zuflucht</li>
<li><b>D</b> Speicher für Wasser, wichtig bei einer Belagerung</li>
<li><b>E</b> dicke Mauer mit Zinnen und Wehrgang</li></ul></div>
<p>b) Eine Burg hatte mehrere Aufgaben. Nenne zwei.</p>
<div class="zeilen" style="--n:2"></div>`,
      g: `<p>a) Verbinde: Schreibe den Buchstaben hinter den Begriff.</p>
<div class="zwei-spalten"><ol class="ab-liste">
<li>Bergfried <span class="lk kurz"></span></li><li>Palas <span class="lk kurz"></span></li><li>Ringmauer <span class="lk kurz"></span></li></ol>
<ul class="ab-liste buchstaben">
<li><b>A</b> Hier wohnt die Familie des Burgherrn.</li>
<li><b>B</b> der höchste Turm</li>
<li><b>C</b> die Mauer rund um die Burg</li></ul></div>
<p>b) Wozu war eine Burg da? Kreuze <strong>zwei</strong> an.</p>
<p class="ankreuz"><span class="kasten"></span> zum Wohnen <span class="kasten"></span> als Schule für Bauernkinder <span class="kasten"></span> zum Schutz vor Angreifern</p>`
    },
    {
      nr: 7, station: 7, titel: { m: "Die Regeln der Wappenkunde", g: "Regeln für Wappen" },
      m: `<p>a) Sortiere die Tinkturen in die Tabelle: Blau · Gold · Grün · Rot · Schwarz · Silber</p>
<table class="ab-tab"><tr><th>Metalle</th><th>Farben</th></tr><tr><td class="hoch"></td><td class="hoch"></td></tr></table>
<p>b) Schreibe die wichtigste Farbregel der Heraldik auf.</p>
<div class="zeilen" style="--n:1"></div>
<p>c) Prüfe: Halten diese Wappen die Farbregel ein? Kreuze an.</p>
<div class="wappen-reihe" data-pruefen="1" data-wappen='[
 {"spec":{"farben":["blau","gold"],"figur":"loewe","figurFarbe":"gold"},"text":"Löwe gold, Schild blau"},
 {"spec":{"farben":["schwarz","rot"],"figur":"adler","figurFarbe":"rot"},"text":"Adler rot, Schild schwarz"},
 {"spec":{"farben":["gold","silber"],"figur":"stern","figurFarbe":"silber"},"text":"Stern silber, Schild gold"},
 {"spec":{"farben":["silber","schwarz"],"figur":"baer","figurFarbe":"schwarz"},"text":"Bär schwarz, Schild silber"}]'></div>
<p>d) Beschreibe die beiden Wappen in Worten. Beginne mit der Farbe des Schildes.</p>
<div class="wappen-reihe" data-schreiben="1" data-wappen='[
 {"spec":{"farben":["rot","silber"],"figur":"turm","figurFarbe":"silber"},"text":"Turm silber, Schild rot"},
 {"spec":{"farben":["gold","schwarz"],"figur":"adler","figurFarbe":"schwarz"},"text":"Adler schwarz, Schild gold"}]'></div>
<p>e) Ein Ritter hält seinen Schild vor sich. Wo siehst du als Betrachter die „heraldisch rechte“ Seite?</p>
<p class="ankreuz"><span class="kasten"></span> links <span class="kasten"></span> rechts</p>`,
      g: `<p>a) Gold und Silber heißen Metalle. Rot, Blau, Schwarz und Grün heißen Farben. Schreibe sie in die Tabelle.</p>
<table class="ab-tab"><tr><th>Metalle</th><th>Farben</th></tr><tr><td class="hoch"></td><td class="hoch"></td></tr></table>
<p>b) Die Regel heißt: Nicht Farbe auf Farbe, nicht Metall auf Metall. Passt das Wappen? Kreuze an.</p>
<div class="wappen-reihe" data-pruefen="1" data-wappen='[
 {"spec":{"farben":["blau","gold"],"figur":"loewe","figurFarbe":"gold"},"text":"Löwe gold, Schild blau"},
 {"spec":{"farben":["schwarz","rot"],"figur":"adler","figurFarbe":"rot"},"text":"Adler rot, Schild schwarz"},
 {"spec":{"farben":["silber","schwarz"],"figur":"baer","figurFarbe":"schwarz"},"text":"Bär schwarz, Schild silber"}]'></div>
<p>c) Beschreibe das Wappen in Worten. Ergänze den Satz.</p>
<div class="wappen-reihe" data-wappen='[
 {"spec":{"farben":["rot","silber"],"figur":"turm","figurFarbe":"silber"},"text":"Turm silber, Schild rot"}]'></div>
<p class="lueckentext">In <span class="lk"></span> ein <span class="lk"></span> Turm.</p>`
    },
    {
      nr: 8, station: 8, titel: { m: "Wer hatte ein Wappen? – Dein Wappen", g: "Dein Wappen" },
      m: `<p>a) „Im Mittelalter hatten nur Ritter ein Wappen.“ Stimmt das? Begründe mit zwei Beispielen.</p>
<div class="zeilen" style="--n:3"></div>
<p>b) Entwirf dein eigenes Wappen. Beachte die Farbregel. Beschreibe es dann in Worten.</p>
<div class="entwurf"><svg class="schild-umriss" viewBox="0 0 100 120" width="150" height="180" aria-hidden="true"><path d="M5 5H95V55C95 85 72 105 50 115C28 105 5 85 5 55Z" fill="none" stroke="#1d1a17" stroke-width="2"/></svg><div class="zeilen" style="--n:4"></div></div>`,
      g: `<p>a) Hatten nur Ritter ein Wappen? Kreuze an, wer im Mittelalter auch ein Wappen haben konnte.</p>
<p class="ankreuz"><span class="kasten"></span> Städte <span class="kasten"></span> Klöster <span class="kasten"></span> Bürger und Handwerker</p>
<p>b) Male dein eigenes Wappen. Beachte die Farbregel. Schreibe einen Satz dazu.</p>
<div class="entwurf"><svg class="schild-umriss" viewBox="0 0 100 120" width="150" height="180" aria-hidden="true"><path d="M5 5H95V55C95 85 72 105 50 115C28 105 5 85 5 55Z" fill="none" stroke="#1d1a17" stroke-width="2"/></svg><div class="zeilen" style="--n:3"></div></div>`
    }
  ]
};
