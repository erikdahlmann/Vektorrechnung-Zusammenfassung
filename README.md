# Vektorgeometrie im Raum – Zusammenfassung und Übungen

Interaktive Lernwebsite zur analytischen Geometrie für den Mathe-LK Q1 (Abitur NRW).

## Inhalt

19 Kapitel in sechs Teilen. Jedes Kapitel nutzt nur, was vorher erklärt wurde.

1. **Grundlagen:** 3D-Koordinatensystem, Abstand, Vektorbegriff, Rechnen mit Vektoren, Kollinearität
2. **Geraden:** Parameterform, lineare Gleichungssysteme, Lagebeziehungen
3. **Ebenen:** Parameterform, Skalarprodukt, Normalenform, Koordinatenform, Spurpunkte, Lage Gerade und Ebene, Lage zweier Ebenen (mit Schnittgerade und Winkel zwischen Ebenen)
4. **Winkel:** zwischen Geraden, zwischen Gerade und Ebene
5. **Abstände:** Punkt–Ebene, Punkt–Gerade, parallele und windschiefe Geraden, jeweils mit mehreren Lösungswegen
6. **Training:** zwei Aufgaben im Stil des Abiturs (Pyramidenzelt, Flugbahnen)

Jedes Kapitel hat Erklärungen, drehbare 3D-Zeichnungen, Übungsaufgaben mit Musterlösung und interaktive Aufgaben mit Sofortkorrektur in drei Stufen (Basis, Standard, Abiturniveau).

## Technik

- `src/` enthält die Quellen, `python3 build.py` baut daraus die eine `index.html`.
- `src/raum3d.js`: eigene kleine 3D-Zeichenmaschine (Canvas, Parallelprojektion). Die Zeichnungen lassen sich mit Maus oder Finger drehen, Konstruktionen zeichnen sich Schritt für Schritt, Regler verändern Parameter.
- `src/szenen.js`: was in jeder Zeichnung zu sehen ist.
- Tailwind CSS und MathJax 3 über CDN, die Kapitelbilder liegen in `bilder/`.
- Kapitel sind über die Adresse ansteuerbar, z. B. `#abstandsprobleme`.

Erik Dahlmann · Paul-Klee-Gymnasium Overath
