---
name: Klirr
description: Partyspiele für eine Runde – Mitternacht-Indigo, Farben nach Sanzo Wada
colors:
  deep-indigo: "#051230"
  night: "#0c1a3a"
  card-dark: "#1c2743"
  card-dark-2: "#283452"
  paper: "#f8f9fb"
  paper-deep: "#eef2f6"
  card-light: "#ffffff"
  orange-yellow: "#fcb315"
  yellow-orange: "#f99d1b"
  blue-violet: "#6450a1"
  salvia-blue: "#97acc8"
  lavender: "#b5b1d8"
  violet-blue: "#40456a"
  plumbeous: "#70727c"
  diamine-green: "#1a7444"
  sea-green: "#00b49b"
  carmine: "#cc1236"
  coral-red: "#f58e84"
  burnt-sienna: "#ae5224"
  player-blue: "#006eb8"
  player-burnt-sienna: "#ae5224"
  player-blue-violet: "#6450a1"
  player-medici-blue: "#547076"
  player-olive-green: "#6b7140"
  player-orange-citrine: "#986f2d"
  player-rosolanc: "#b73f74"
  player-veronia: "#8c4c62"
  game-dumm: "#4f4086"
  game-quizwand: "#ae5224"
  game-imposter: "#b73f74"
  game-zeigs: "#d6b43e"
  game-tictactoe: "#437742"
  game-wizard: "#1c4286"
  game-flip7: "#00939b"
  game-konferenz: "#eb5324"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Display\", Inter, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "-0.015em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
  rounded:
    fontFamily: "ui-rounded, \"SF Pro Rounded\", -apple-system, Inter, system-ui, sans-serif"
    fontWeight: 600
rounded:
  control: "12px"
  card: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.blue-violet}"
    textColor: "{colors.card-light}"
    rounded: "{rounded.pill}"
    height: "56px"
  button-right:
    backgroundColor: "{colors.diamine-green}"
    textColor: "{colors.card-light}"
    rounded: "{rounded.card}"
  button-wrong:
    backgroundColor: "{colors.carmine}"
    textColor: "{colors.card-light}"
    rounded: "{rounded.card}"
  card:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.card-light}"
    rounded: "{rounded.card}"
    padding: "16px"
  player-chip:
    backgroundColor: "{colors.player-blue}"
    textColor: "{colors.card-light}"
    rounded: "{rounded.pill}"
---

# Design System: Klirr

## Overview

Klirr ist ein Spieleabend auf dem Handy: abends, oft im Halbdunkel, ein Gerät geht reihum. Der Grund ist
deshalb im Dunkelmodus Wadas **Deep Indigo** – Mitternacht, keine schwarze Fläche – und im Hellmodus ein
kühles Papier aus aufgehelltem **Salvia Blue**, das zur Nacht gehört statt zu einem warmen Cremeton.
Alle Farben stammen aus Sanzo Wadas *A Dictionary of Color Combinations* (Daten: mattdesl/dictionary-of-colour-combinations, MIT);
Karten- und Papiertöne sind Mischungen dieser Farben mit Weiß. Die Ruhe liegt im Grund, die Farbe in den
Spielen und Spielern. Apple-Plattformgefühl (Systemschrift, iOS-Bedienelemente) bleibt die Grammatik.

## Colors

Strategie: **Full palette mit festen Rollen.** Der Grund bleibt ruhig; jedes Spiel besitzt eine Wada-Kombination,
jeder Spieler eine Wada-Farbe. Token-Quelle ist `public/apple.css` (`--w-*` Grundfarben, darauf die Rollen).

### Signatur
- **Orange Yellow (#fcb315, Wada 60):** nur für „wer ist dran“ (die Linsen-Schnittmenge im Logo, Markierung auf
  der aktiven Spielerkarte, Fokusring im Dunkeln). Kombination 114 mit Antwarp Blue.

### Grund und Flächen
- Dunkel: Deep Indigo #051230 (Wada 131), Verlauf von #0c1a3a; Karten #1c2743 / #283452.
- Hell: #f8f9fb → #eef2f6 (Salvia Blue + Weiß), Karten weiß, Schrift Deep Indigo.
- Sekundärtext ist aus dem Grund getönt (rgba von #dee6f8 bzw. #051230), nie Neutralgrau.

### Bedeutung
- Richtig: Diamine Green #1a7444 als Fläche (weiße Schrift 5,8:1); Sea Green #00b49b als Schrift im Dunkeln.
- Falsch: Carmine #cc1236 als Fläche (5,7:1); Coral Red #f58e84 als Schrift im Dunkeln.
- Rot und Grün kommen in keiner Spieler- oder Teamfarbe vor.

### Spieler (Reihenfolge = Hub-Reihenfolge)
Blue #006eb8 · Burnt Sienna #ae5224 · Blue Violet #6450a1 · Dark Medici Blue #547076 · Olive Green #6b7140 ·
Orange Citrine #986f2d · Rosolanc Purple #b73f74 · Veronia Purple #8c4c62. Alle tragen weiße Schrift ≥ 4,5:1.
Teams: Blau, Orange (Burnt Sienna), Violett, Petrol (Dark Medici Blue).

### Spiele (Kachel · Kombination)
| Spiel | Kachel | Wada |
|---|---|---|
| Der Dümmste fliegt | Violet #4f4086, Herzen Orange Yellow | 164 |
| Quizwand | Burnt Sienna #ae5224, Spalten aus 286 | 286 |
| Imposter | Rosolanc Purple #b73f74, Figuren Red Violet | 170 |
| Zeig’s! | Olive Ocher #d6b43e, Punkte Cerulian Blue | 148 |
| Tic Tac Toe | Cossack Green #437742 | – |
| Wizard | Deep Lyons Blue #1c4286 | – |
| Flip 7 | Peacock Blue #00939b (Knöpfe Antwarp Blue) | 286 |
| Konferenztrinken | Jasper Red #eb5324 | 155 |

### Named Rules
- **Eine Signatur:** Orange Yellow markiert nur, wer dran ist. Nicht als Knopf- oder Dekorfarbe verwenden.
- **Echte Wada-Farben:** neue Farben kommen aus dem Wörterbuch (oder sind Mischungen einer Wada-Farbe mit Weiß);
  Vereinsfarben in Konferenztrinken und Tic Tac Toe sind die einzige Ausnahme.

## Typography

Systemschrift (SF Pro) in Satzschreibung; Display 600 mit leicht negativem Tracking, Zahlen und Punktestände
in SF Pro Rounded mit tabellarischen Ziffern. iPad/PC skalieren Fragen bis ca. 3,4rem.

## Layout

Eine Spalte bis 600px (Handy). Ab 700px größere Schrift und breitere Seite, ab 1000px in „Der Dümmste fliegt“
Spieler links und Frage rechts. Tippflächen mindestens 44px.

## Elevation & Depth

Karten mit weichem Schatten mit Versatz; aktive Spielerkarte hebt sich um 3px und bekommt einen hellen Ring.
Glas (Blur) nur für schwebende Leisten und Toasts über Inhalt.

## Shapes

Karten 22px, Bedienelemente 12px, kleine Steuerungen und Chips als Pille.

## Do's and Don'ts

- Do: neue Spiele mit einer Wada-Kombination einführen (Kachel + Akzent + heller Schriftton für Dunkel).
- Do: jede Textfarbe in Hell und Dunkel gegen ihren Grund messen (≥ 4,5:1, große Zahlen ≥ 3:1).
- Don't: Orange Yellow als allgemeine Akzentfarbe benutzen.
- Don't: Rot oder Grün als Spielerfarbe vergeben.
- Don't: radiale Licht-Halos als Seitenhintergrund.
