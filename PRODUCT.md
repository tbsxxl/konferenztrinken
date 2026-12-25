# Product

<!-- impeccable:product-schema 1 -->

<!-- Erstellt ohne Interview: Der Besitzer hat „völlige Freiheiten“ gegeben. Fakten stammen aus
     dem Code und aus seinen Wünschen in der Entwicklung; Erschlossenes ist mit (erschlossen) markiert. -->

## Platform

web

## Users

Freundesgruppen, die zusammen an einem Tisch, auf dem Sofa oder vor dem Fernseher spielen.
Meist hält eine Person das Handy (oder ein iPad) und liest vor, wertet und reicht es weiter;
bei einigen Spielen spielen alle mit dem eigenen Handy mit. Gespielt wird abends, oft bei
gedimmtem Licht, mit Ablenkung und wechselnder Aufmerksamkeit. Sprache: Deutsch.

## Product Purpose

Klirr ist ein Hub für Partyspiele ohne Anmeldung: Der Dümmste fliegt, Quizwand, Imposter, Hausnummer (Schätz-Poker),
Zeig’s!, Tic Tac Toe (Bundesliga), Wizard- und Flip-7-Punktezähler, Konferenztrinken.
Die Mitspieler werden einmal im Hub eingetragen und gelten für alle Spiele.
Erfolg: Eine Runde startet in Sekunden, alle verstehen sofort, wer dran ist und was passiert.

## Positioning

Ein einziger, ruhiger Ort für viele Spiele einer Runde – mit gemeinsamer Spielerliste,
versteckbarem Trinkmodus (per Tipp auf das Logo) und Fernseher-Ansicht über ein zweites Gerät.

## Operating Context

- Ein Gerät wird herumgereicht; Abstimmungen geheim nacheinander.
- Mehrspieler über Raumcode (Cloudflare Durable Object), Fernseher-Anzeige per zweitem Gerät.
- Installierbar als Web-App (Home-Bildschirm), läuft auf iPhone, iPad und PC.
- Hell- und Dunkelmodus folgen dem System.

## Capabilities and Constraints

- Statisches HTML/CSS/JS ohne Framework in `public/`, ausgeliefert von Cloudflare Workers.
- Gemeinsame Stile: `apple.css`, `app.css`, `klirr-fx.css`, `klirr-game.css`; gemeinsames Skript `klirr.js`.
- Tic Tac Toe, Wizard und Flip 7 sind übernommene Apps mit eigenem CSS.
- Trinkmodus ist ein verstecktes Feature: ohne ihn darf nirgends von Trinken die Rede sein (außer Konferenztrinken).

## Brand Commitments

- Name „Klirr“, Logo aus zwei sich überschneidenden Glaslinsen; die Schnittmenge ist farbig
  (seit G4 Grenadine Pink) und zeigt als Signatur an, wer am Zug ist.
- Der Besitzer will Apple-ähnliches Design-Gefühl (keine Kopie), Liquid-Glass-Anmutung ohne Ränder.
- Farbgebung nach Sanzo Wadas „A Dictionary of Color Combinations“ (ausdrücklicher Wunsch, verbindlich); festgelegte Richtung Arcade (Spielautomat), Farben aus Sanzo Wada plus klassische Spielerfarben (siehe ROUND-2-CONTEXT.md, STYLEGUIDE.html).
- Spieler haben in allen Spielen dieselbe Farbe in fester Reihenfolge; Richtig/Falsch über Grün/Rot und Beschriftung.
  Richtig/Falsch über Füllung und Beschriftung (vom Besitzer bestätigt, siehe ROUND-2-CONTEXT.md).

## Evidence on Hand

Keine Testimonials, Nutzerzahlen oder Pressestimmen. Nichts davon erfinden.

## Product Principles

1. Wer dran ist, muss man von weitem sehen.
2. Eine Hand, ein Daumen, schlechtes Licht: große Ziele, klare Kontraste.
3. Jedes Spiel fühlt sich wie Teil derselben Familie an, behält aber eine eigene Farbe.
4. Spaß zuerst, Regeln knapp; Bedienfehler lassen sich rückgängig machen.

## Accessibility & Inclusion

Texte und Bedienelemente erfüllen WCAG 2.2 AA-Kontraste in Hell und Dunkel; Bewegung respektiert
„Bewegung reduzieren“; VoiceOver-Beschriftungen auf Spielerkarten und Knöpfen (erschlossen aus
bisherigen Wünschen nach Apple-Richtlinien).
