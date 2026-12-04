---
name: Klirr
description: Partyspiele für eine Runde – Richtung Arcade (Spielautomat)
colors:
  ink: "#051230"
  panel: "#0b1d47"
  night: "#12354e"
  horizon: "#006eb8"
  floor: "#a7d4e4"
  yellow: "#fff200"
  orange: "#f99d1b"
  right: "#87c540"
  wrong: "#ff4040"
players: ["#ff4040", "#3b8cff", "#2fd85a", "#ff8c1a", "#ffe100", "#b36bff", "#26d9ff", "#ff5cc8", "#b4f03c", "#f0f0f0"]
typography:
  loud: { fontFamily: "Klirr Black (Overused Grotesk 900)", style: "oblique 12deg, uppercase, 3px ink outline, offset shadow" }
  display: { fontFamily: "Departure Mono", use: "numbers, counters, tags" }
  calm: { fontFamily: "Overused Grotesk", fontWeight: 600 }
rounded: { tag: "4px", control: "8px", card: "12px" }
outline: "3px #051230"
shadow: { small: "3px 4px 0 #051230", large: "4px 5px 0 #051230" }
---

# Design System: Klirr Arcade

Zwei Skins: **Standard** (aufgeräumter Apple-Look, Hauptfarbe wählbar, `public/klirr-clean.css`) und **Arcade** als Easter Egg (7× auf „Klirr“ tippen). Dieses Dokument beschreibt Arcade. Klirr sieht aus wie ein Spielautomat: Leuchtschild als Seitenkopf,
Röhrenbildschirm mit Nachthimmel und hellblauem Boden, dicke Umrissschrift für laute Momente, LED-Zahlen.

- Vollständige Regeln mit Beispielen: `STYLEGUIDE.html`
- Entstehung und Entscheidungen: `ROUND-2-CONTEXT.md`
- Umsetzung: `public/klirr-arcade.css`, `public/klirr-game.css`, `public/klirr-fx.css`, `public/klirr-arcade.js`

## Do
- Laut nur in Momenten: Titel, Namen, Treffer, Zahlen. Erklärtexte ruhig in Overused Grotesk.
- Spielerfarben in fester Reihenfolge, überall gleich (Hub = Spiele).
- Bauteile mit Radius 4/8/12, 3px Indigo-Umriss, Versatzschatten.
- „Bewegung reduzieren“ und den Schalter für Bildschirmzeilen respektieren; Sound standardmäßig aus.

## Don't
- Keine Emoji in der Oberfläche; SVG nur für die eigenen Spiel-Icons (`public/icons/klirr-*.svg`, 24×24, gefüllt, als CSS-Maske); keine Dauerschleifen außer Mitmachen/Läuft/Uhr.
- Keine Umrissschrift in kleinem Fließtext.
