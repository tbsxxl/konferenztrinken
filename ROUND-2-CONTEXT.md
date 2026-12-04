# Round 2 – verbindlicher Kontext (Richtung G4, festgelegt)

**Festlegung:** Der Besitzer hat am 2026-11-29 Richtung **G** ausgewählt, eine Farbverfeinerung „Farbe anhand von Wada“ verlangt,
Variante **G4** gewählt und auf ausdrückliche Rückfrage „Ja, G4 festlegen“ geantwortet. A–F, H–J und G1–G3, G5, G6 sind verworfen.
Quelle der Runde 1: `round-1/G.html` (Typografie) und `round-1g/G4.html` (Farbe) im Scratchpad der Sitzung.

## Ursprüngliche Kapsel (unverändert)

- **Prämisse:** Antworten werden gerufen („Wer war zuerst?“): laute, schwere Versalien, die sich überlagern und versetzt stehen;
  Namen dazwischen als lebhafte Kursive.
- **Schrift:** Overused Grotesk (Bao Nguyen/RandomMaerks), SIL OFL 1.1, github.com/RandomMaerks/Overused-Grotesk, variabel wght 200–900;
  Junicode 2 Italic (Peter S. Baker), SIL OFL 1.1, github.com/psb1558/Junicode-font, variabel wght 300–700, wdth 75–125 (ENLA auf 0).
- **Regeln:** Spiele Versalien wght 900, 3–8rem, Zeilenhöhe 0,82, Tracking −0,035em, abwechselnd links und 18vw eingerückt.
  Namen Junicode Kursive 2–3,4rem. „Max ist dran“ Versalien bis 6rem.
- **Signatur:** Versatz und Überlagerung der Zeilen wie Durcheinanderrufen.
- **Invarianten:** Versalien schwer; Versatzrhythmus.
- **Nicht normalisieren:** Kleine Schrift nie in der hellen Zweitfarbe, wenn der Kontrast nicht reicht.

## Korrektur durch den Besitzer: Farbe (G4)

Alle Farben aus **einer** Wada-Kombination, **Nr. 166**:

| Rolle | Wada | Hex | Kontrast auf Grund |
|---|---|---|---|
| Grund | Deep Slate Green | #112f2c | – |
| Primär: Versalien, Fließtext, Bedienung | Naples Yellow | #fbe6a0 | 11,5:1 |
| Sekundär: Namen (Kursive), „… ist dran“ | Grenadine Pink | #f48067 | 5,5:1 |

## Verfassung für Round 2 (aus Kapsel + G4 abgeleitet)

- **Kompositionsgesetz:** Laute Momente (Spielnamen im Hub, Seitentitel, „… ist dran“, Ergebnisse) stehen in schweren Versalien
  mit Versatzrhythmus links / eingerückt. Alles, was bedient oder gelesen wird, bleibt ruhig: Satzschreibung, Overused Grotesk 400–600.
- **Menschen = Kursive:** Jeder Spielername erscheint in Junicode Kursive (Grenadine Pink auf dem Grund). Spiele und Bedienung nie kursiv.
- **Farben:** nur Kombination 166. Flächen über dem Grund sind Mischungen von Deep Slate Green mit Naples Yellow (kein fremder Ton).
- **Funktionale Ausnahmen (offen, vom Besitzer zu bestätigen):** Spielerfarben (8 Wada-Farben) für Unterscheidbarkeit;
  Richtig/Falsch (Diamine Green / Carmine); Vereinsfarben und Wappen in Konferenztrinken und Tic Tac Toe; das vorhandene Linsen-Logo
  mit Orange-Yellow-Schnittmenge (Marke, unverändert).
- **Heller Modus (Vorschlag, offen):** Grund Naples Yellow, Schrift Deep Slate Green (11,5:1); Grenadine Pink erreicht auf Naples nur
  2,1:1 und wird dort nicht für Schrift benutzt – Namen bleiben über die Kursive erkennbar.
- **Bedienelemente:** Standard (Knöpfe, Listen, Schalter, Eingaben) mit iOS-Verhalten; sie übernehmen nur Schrift, Farbe, Abstände, Signatur.
- **Kein neues SVG.** Vorhandene SVG-Grafiken bleiben unverändert stehen.
- **Barrierefreiheit:** Text ≥ 4,5:1 (groß ≥ 3:1), Fokus sichtbar, „Bewegung reduzieren“ respektiert, Tippflächen ≥ 44px.

## Proof-Artefakte Round 2

1. Hub (`public/index.html`) – Identität.
2. „Der Dümmste fliegt“, Spielbildschirm (`public/dumm.html`) – Gebrauch.

Erst nach Zustimmung des Besitzers werden die übrigen Seiten übertragen und die Regeln eingefroren.

## Freigabe und Übertragung (2026-11-29)

Der Besitzer hat nach den Prüfstücken (Hub, „Der Dümmste fliegt“) und dem App-Icon mit „Mach alles“ geantwortet.
Das gilt als Freigabe der Prüfstücke einschließlich der drei vorgeschlagenen Abweichungen und als Auftrag, G4 auf alle
Seiten zu übertragen und live zu bringen.

**Übertragen auf:** Hub, Der Dümmste fliegt, Quizwand, Imposter, Zeig’s!, Konferenztrinken, TV, Datenschutz
(über `public/klirr-g4.css`) sowie Wizard, Flip 7, Tic Tac Toe (über den G4-Block in `public/klirr-game.css`).

**Bestätigte Abweichungen:** Spieler werden über die Kursive erkannt, nicht über eigene Farben (Klirr-Seiten);
Richtig/Falsch über Füllung und Beschriftung statt Grün/Rot; im hellen Modus ist Deep Slate Green die Hervorhebung.

**Funktionale Ausnahmen (bleiben bewusst farbig):** Kartenfarben in Wizard; Spielerfarben und „Bust“-Rot in Flip 7
(Spielerfarben aus Wada, aber nicht aus Kombination 166); X/O-Farben und Vereinswappen in Tic Tac Toe (X-Rot und Grün
nur für Lesbarkeit angepasst); Vereinsfarben in Konferenztrinken; das Linsen-Logo (Form unverändert, per CSS in G4 gefärbt).

**App-Icon:** `brand/klirr-icon.html` → PNG 512/192/180; gleiche Geometrie wie bisher, Grund Deep Slate Green,
Linsen Naples Yellow transparent, Schnittmenge und Perlen Grenadine Pink. `public/icon.svg` bleibt unverändert, wird aber
nicht mehr eingebunden.

**Eingefroren:** diese Datei, `STYLEGUIDE.html`, `public/klirr-g4.css`, der G4-Block in `public/klirr-game.css`.
Wieder geöffnet wird die Richtung nur bei neuer Evidenz, Barrierefreiheits- oder Umsetzungsproblemen, geänderter
Anforderung oder ausdrücklichem Wunsch des Besitzers.

## Wiederöffnung: Spielfarben (2026-11-29)

**Anlass (Besitzer):** „Bei einigen Spielen macht es keinen Sinn, alles so eintönig zu haben, das schadet der Usability
und dem Spielgefühl.“ – Bedienbarkeitsproblem und ausdrücklicher Wunsch; ein zulässiger Grund zur Wiederöffnung.

**Entscheidung:** G4 bleibt Bühne (Grund, Schrift, laute Versalien, Hub, Menschen in Kursive). In den Spielen kehrt Farbe
zurück, wo sie Information trägt. Alle Spielfarben sind helle Wada-Töne mit schiefergrüner Schrift (≥ 4,5:1), die sich
vom Grund abheben; Grün- und Grenadine-Töne sind ausgenommen.

| Rolle | Wada | Hex |
|---|---|---|
| Spieler 1–10 | Calamine Blue, Yellow Orange, Grayish Lavender A, Hermosa Pink, Lemon Yellow, Citrine, Vinaceous Cinnamon, Dark Greenish Glaucous, Spinel Red, Cream Yellow | #78cdd0 #f99d1b #b5b1d8 #f9c1ce #f8ed43 #b09f36 #eea78c #b7c2a9 #f27291 #fdbf68 |
| Teams | Blau, Orange, Violett, Gelb (vorher Petrol) | Spieler 1, 2, 3, 5 |
| Richtig / Falsch | Light Green Yellow / Coral Red | #c7d14f / #f58e84 |
| Quizwand-Spalten | offene Felder voll in der Spaltenfarbe (Slate-Zahlen); gespielte Felder auf Fläche 1 mit Streifen in der Spielerfarbe | – |

**Wer dran ist:** Karte angehoben mit Ring (dunkel Naples, hell Slate), darunter „… IST DRAN“ in der Spielerfarbe
(hell: Slate). **Unverändert:** geheime Imposter-Karte für alle Rollen gleich; Hub ohne Spielerfarben.

**Nachtrag:** Im Dunkelmodus waren die gedämpften Quizwand-Felder zu dunkel (Besitzer, Screenshot). Seitdem leuchten offene Felder voll; ältere Spielstände werden beim Laden auf die neuen Farben umgestellt.

**Nachtrag Spielerfarben (Besitzer: „Braucht man mehr Variation?“ → „Jo“):** Gemessen waren Calamine Blue/Pale King’s Blue (ΔE 15)
und Vinaceous Cinnamon/Maple (ΔE 19) zu ähnlich. Pale King’s Blue und Maple sind ersetzt, die Palette hat jetzt 10 Farben;
jedes Paar liegt bei ΔE ≥ 24,8, alle mit Slate-Schrift ≥ 5:1. Gespeicherte Quizwand-Stände werden beim Laden umgestellt.

## Neue Richtung: Arcade (2026-11-30) – ersetzt G4

**Anlass (Besitzer):** „Können wir das alles nochmal redesign in so einen Retro Arcade Automat, passt eher zum Vibe.“ –
ausdrücklicher Wunsch, zulässiger Grund zur Wiederöffnung. G4 ist damit abgelöst.

**Weg:** Runde 1 mit zehn rein typografischen Richtungen A–J (`round-arcade/` im Scratchpad); Besitzer wählte **C**
(Bestenliste: Departure Mono, Deep Indigo, Yellow/Sea Green/Eosine Pink/Cinnamon Buff). Rückmeldung „ich sehe keinen
Arcade-Automaten“ → Runde-2-Vorschau 1 (dunkler Röhrenbildschirm, Namensschild, Bedienfeld) und – nach einem Foto eines
echten Automaten als Bedarf „laut, bunt, vollgepackt“ – Vorschau 2 (heller Bildschirm, dicke schräge Umrissschrift,
bunte Spielefelder, Spielerkarten in Farbrahmen, Energiebalken, Lichtleisten). Besitzer: erst „Festlegen + Teile aus v2“
für Vorschau 1, dann „Das hier doch besser“ zu Vorschau 2. **Festgelegt ist Vorschau 2.**

**Regeln (Vorschau 2):**
- Bildschirm: Himmel Dark Tyrian Blue #12354e, Horizont Blue #006eb8, Boden Pale King’s Blue #a7d4e4; feine Bildzeilen;
  Lichtleisten (Night Green, Blue, Eosine Pink) oben/unten. Gleich in Hell- und Dunkelmodus.
- Laut: Overused Grotesk 900, schräg 12°, Versalien, Füllung Weiß→Yellow→Yellow Orange (Gold) oder Weiß→Hellblau→Blue,
  Umriss und Versatzschatten Deep Indigo #051230.
- Anzeigen: Departure Mono (Helena Zhang, SIL OFL 1.1) für Kopfleiste, Zähler, Hinweise.
- Tafeln: Fläche #0b1d47, weißer Rand + Indigo-Rand; Schrift Weiß. Text auf dem Boden: Indigo.
- Knöpfe: Farbfeld mit Verlauf, 3px Indigo-Umriss, Versatzschatten 4/5px; Hauptknopf Yellow, Richtig Night Green #87c540, Falsch Eosine Pink #f37f94.
- Spielerkarten: Rahmen in der Spielerfarbe, Verlauf innen, Name als Umrissschrift, gelber Energiebalken (Leben bzw. Punkte).
- Hub: Namensschild (dunkelblau, goldenes KLIRR), Kopfleiste 1P/2P mit Balken, „MITMACHEN“ blinkend, Spiele als bunte Felder,
  Mitspieler als Spielerkarten, „N SPIELER / CREDITS: N“.
- Blinken und Pulsieren entfallen bei „Bewegung reduzieren“.

**Umsetzung:** `public/klirr-arcade.css` (als letztes Stylesheet auf allen Klirr-Seiten), Arcade-Block in `public/klirr-game.css`
(Wizard, Flip 7, Tic Tac Toe: Nachthimmel als Grund). `klirr-g4.css` bleibt als Unterbau; Hellmodus-Regeln sind abgeschaltet.

**Nachtrag Spielerfarben (Besitzer: „Bei den Spielerfarben kannst du jetzt auch wieder klassische Farben nehmen“):**
Spieler 1–10 klassisch statt Wada: Rot #ff4040, Blau #3b8cff, Grün #2fd85a, Orange #ff8c1a, Gelb #ffe100, Lila #b36bff,
Cyan #26d9ff, Pink #ff5cc8, Limette #b4f03c, Weiß #f0f0f0 – alle mit Indigo-Schrift ≥ 5,3:1, jedes Paar ΔE ≥ 37.
Teams: Rot, Blau, Grün, Gelb (alte Wada-Teams werden samt Namen umgestellt). Flip 7 (weiße Schrift): kräftigere
klassische Töne ≥ 4,9:1. Gespeicherte Stände werden beim Laden umgestellt.

## Unslop-Politur (Besitzer: „Nutze für die ganze App den Skill unslop“ → Polier-Modus bestätigt)

Arcade bleibt Markenstil (Umrissschrift, Verlauf in Titeln, LED-Zahlen, Lichtleisten). Bereinigt:
- Emoji in Konferenztrinken (Regeln, Ticker, Live-Hinweis, Glücksrad, Picks) durch Pixel-Schilder (TOR, ROT, VAR, HZ, ENDE …) ersetzt oder entfernt.
- Einheitliche Maße: Radius 4 (Schild), 8 (Bedienelement), 12 (Karte/Tafel); Umriss 3px Indigo; Versatzschatten 3/4 (klein) bzw. 4/5 (groß).
- Laut nur in Momenten (Titel, Namen, Treffer, Zahlen); Erklärtexte ruhig in Overused Grotesk.
- Blinken nur bei „Mitmachen“, „Läuft“ und der ablaufenden Uhr; keine Dauerschleifen sonst.

## Zwei Skins (Besitzer: „Mache den Skin als Easter Egg und mach mir einen cleaned Skin im Apple Design als Standard, bei dem man die Hauptfarbe anpassen kann“)

- **Standard („Clean“)**: aufgeräumter Apple-Look, Systemschrift, folgt Hell/Dunkel, Flächen in iOS-Grautönen,
  Hauptfarbe im Hub wählbar (Blau, Indigo, Lila, Pink, Rot, Orange, Gelb, Grün, Mint, Grau; Schrift darauf automatisch
  weiß oder schwarz). Dateien: `public/klirr-clean.css` (Klirr-Seiten), `public/klirr-game-clean.css` (Wizard, Flip 7, TTT).
- **Arcade (Easter Egg)**: 7× schnell auf „Klirr“ im Hub tippen schaltet um (und zurück). Dateien: `klirr-arcade.css`,
  `klirr-fx-arcade.css`, `klirr-game-arcade.css`. Münz-Start und Röhren-Einschalten nur im Arcade-Skin.
- Ein Skin-Lader im `<head>` jeder Seite setzt `data-skin` und lädt die passenden Dateien vor dem ersten Zeichnen.
- Gemeinsam in beiden: Spielerfarben, Sound/Tastentöne, Bestenliste, Treffer-Sterne, Punkte-Hochzählen.

## Standard-Skin „TV-Studio“ (Besitzer: Fernsehquiz, erwachsen statt verspielt; nach unslop)
Studio-Grund (#0c1633 dunkel / #e9eef7 hell) mit einem Scheinwerfer oben, Pulte (#15224a/#1b2a58), Gold #ffcc4d für Uhr
und Kategorie. TV-Schrift Barlow Condensed 700/800 für Titel, Namen, Zahlen; Systemschrift für Bedienung.
Signatur: Bauchbinde (Hauptfarbe + weiß) für „Heute im Studio“ und „… ist dran“. Spieler als Kandidatenpulte mit
Farbkante oben, Spiele als Programmliste mit Farbkante links, Bestenliste als Pulte. Keine Verläufe, kein Leuchten.
