---
name: Klirr
description: Partyspiele für eine Runde – Richtung G4, Sanzo Wada Kombination 166
colors:
  deep-slate-green: "#112f2c"
  naples-yellow: "#fbe6a0"
  grenadine-pink: "#f48067"
  surface: "#243e35"
  surface-2: "#32493c"
  light-surface: "#efd994"
  light-surface-2: "#e3cd8a"
typography:
  loud:
    fontFamily: "Overused Grotesk, system-ui, sans-serif"
    fontWeight: 900
    letterSpacing: "-0.035em"
    lineHeight: 0.82
  calm:
    fontFamily: "Overused Grotesk, system-ui, sans-serif"
    fontWeight: 450
    lineHeight: 1.5
  person:
    fontFamily: "Junicode, Georgia, serif"
    fontWeight: 560
rounded:
  card: "22px"
  pill: "999px"
spacing:
  offset: "18vw"
components:
  button-primary:
    backgroundColor: "{colors.naples-yellow}"
    textColor: "{colors.deep-slate-green}"
    rounded: "{rounded.pill}"
    height: "52px"
  player-card:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.grenadine-pink}"
    rounded: "{rounded.card}"
  player-card-now:
    backgroundColor: "{colors.grenadine-pink}"
    textColor: "{colors.deep-slate-green}"
    rounded: "{rounded.card}"
---

# Design System: Klirr (G4)

## Overview

Festgelegte Richtung **G4** aus einem typografischen Entwurfsprozess (zehn Richtungen A–J, ausgewählt G, Farbe nach Wada,
festgelegt G4). Prämisse: Am Tisch werden Antworten gerufen – laute Momente in schweren, versetzten Versalien, Menschen als
Kursive, Bedienung ruhig. Vollständige Regeln: `STYLEGUIDE.html`; Festlegung und Ausnahmen: `ROUND-2-CONTEXT.md`.

## Colors

Nur Sanzo Wada Kombination **166**: Deep Slate Green (Grund), Naples Yellow (Text, Versalien, Bedienung), Grenadine Pink
(Menschen, „… ist dran“, Gewinn). Flächen sind Mischungen von Slate mit Naples. Heller Modus: Grund Naples, Schrift Slate;
Grenadine trägt dort keine Schrift. Funktionale Ausnahmen siehe `ROUND-2-CONTEXT.md`.

## Typography

Overused Grotesk (laut 900 Versalien, ruhig 400–700), Junicode Kursive für Menschen. Beide SIL OFL 1.1.

## Layout

Gerufene Listen abwechselnd bündig und 18vw eingerückt; Unterzeile unter dem Titel; flacher Grund; Tippflächen ≥ 44px.

## Do's and Don'ts

- Do: Menschen immer in Kursive; „… ist dran“ als einzige Grenadine-Fläche.
- Do: in Spielen die festgelegten hellen Wada-Spielfarben mit Slate-Schrift; Richtig Light Green Yellow, Falsch Coral Red.
- Don't: andere Spielfarben, weiße Schrift auf Spielfarben, Verläufe, farbige Schatten, neues SVG.
