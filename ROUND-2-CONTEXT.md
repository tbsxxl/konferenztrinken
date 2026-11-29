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
