# Elliott-Wellen-App auf GitHub Pages bereitstellen

Einmalige Einrichtung, ca. 10 Minuten, alles im Browser am PC.

## 1. GitHub-Konto anlegen
1. github.com öffnen → **Sign up**.
2. E-Mail, Passwort und Benutzernamen wählen (der Benutzername steht später im Link).
3. E-Mail-Adresse bestätigen.

## 2. Repository anlegen
1. Oben rechts **+** → **New repository**.
2. Name: `elliott-app`
3. **Public** auswählen (GitHub Pages ist im kostenlosen Konto nur für öffentliche Repositories verfügbar).
4. **Create repository**.

## 3. Dateien hochladen
1. Im neuen Repository auf **uploading an existing file** klicken.
2. Diese drei Dateien hineinziehen:
   - `index.html`
   - `elliott.js`
   - `data.js`
   (`tests.html`, `testdata.js` und diese Anleitung werden nicht benötigt.)
3. Unten **Commit changes**.

## 4. GitHub Pages einschalten
1. Im Repository **Settings** → links **Pages**.
2. Bei **Source**: „Deploy from a branch“.
3. Branch: `main`, Ordner: `/ (root)` → **Save**.
4. Nach 1–2 Minuten erscheint oben der Link: `https://BENUTZERNAME.github.io/elliott-app/`

## 5. Aufs Handy legen
- **iPhone (Safari):** Link öffnen → Teilen-Symbol → **Zum Home-Bildschirm**.
- **Android (Chrome):** Link öffnen → Menü ⋮ → **Zum Startbildschirm hinzufügen**.

## Aktualisieren der App
Neue Dateiversion im Repository hochladen (gleicher Name ersetzt die alte) → **Commit changes**. Nach 1–2 Minuten ist die neue Version online.

## Die App lesen – von oben nach unten

1. **Coin und Mindestbewegung**: Die Mindestbewegung (5–30 %) legt fest, ab welcher Größe eine Kursbewegung als eigene Welle zählt. 15 % ist der Standard.
2. **Kurzfassung** (oberste Karte): Kurs, Stand der Zählung in einem Satz, dann drei Zeilen:
   - **Tag** ▲ LONG / ▼ SHORT = Richtung des aktiven Szenarios (blau, wenn die Alternative aktiv ist).
   - **Woche** ▲ LONG / – OFFEN / ▼ SHORT = übergeordnete Richtung aus dem Großen Bild.
   - **Grenze** = Kurs, ab dem die Alternative aktiv wird, mit Abstand.
3. **Szenarien**: Zwei Karten. Die aktive ist umrandet und trägt „AKTIV“.
   - Orange = Hauptszenario: Die Welle am letzten Wendepunkt ist beendet, die nächste läuft.
   - Blau = Alternative: Die Welle am letzten Wendepunkt läuft weiter. Sie wird aktiv bei einem neuen Tief (bzw. Hoch) jenseits dieses Wendepunkts; hält das Extrem 2 Tage, gilt wieder das Hauptszenario.
   - „möglich“, „Warnzeichen“, „unwahrscheinlich“ beschreiben den Stand der nicht aktiven Karte.
4. **Darauf achten**: Kursmarken, Etikett nach Wirkung: „für Hauptszenario“, „Warnzeichen“, „für Alternative“, „Marke“. Bei „Tagesschluss …“ zählt nur der Schlusskurs (01:00 Uhr deutscher Zeit), bei „Neues Tief/Hoch“ und „Kurs über/unter“ genügt das Erreichen im Tagesverlauf.
5. **Wie einig sind sich die Einstellungen?**: Wie einheitlich die acht Mindestbewegungen urteilen (z. B. „7 von 8 Einstellungen aufwärts“). Keine Wahrscheinlichkeit. „Welle danach“ ist nicht die Wochen-Richtung.
6. **Tageschart**:
   - Zeile über dem Chart: wie „Tag“ in der Kurzfassung.
   - Linien: „Alternative aktiv unter X“ (bzw. über X) und „Alternative unwahrscheinlich über Y“.
   - Rechts von „heute“: Skizze beider Szenarien ohne Zeitmaßstab.
7. **Wochenchart**:
   - Ganze Zählung der gewählten Mindestbewegung (Start, 1–5, A-B-C).
   - Zeile über dem Chart: wie „Woche“ in der Kurzfassung. ▼ SHORT = große Korrektur läuft noch; – OFFEN = A-B-C ist da und bestätigt, Ende möglich; ▲ LONG = Kurs über dem B-Hoch der großen Korrektur.
8. **Großes Bild**: Größter regelkonformer Impuls der gesamten Historie (eigener Start) und wie weit er bisher korrigiert wurde (übliche Zone 38,2–78,6 %). Daraus stammt die Wochen-Richtung.
9. **Wichtige Kurse / Regelprüfung**: Fibonacci-Marken mit Bezugsbewegung und Abstand zum Kurs; Prüfung der drei harten Elliott-Regeln (✓ erfüllt, ! knapp, ✕ verletzt).
10. **Verlauf**:
    - Die letzten 60 Tage, Stand je nach Tagesschluss, nachgerechnet nur mit den Kerzen, die damals schon abgeschlossen waren.
    - Spalten: Tag (L/S/Alt.), Woche (L/S/offen), Kurs seither.
    - Grau hinterlegte Zeilen = Wechsel am Tag oder in der Woche.
    - Die Werte entstehen mit dem heutigen Rechenweg.

Jeder Abschnitt hat in der App ein **?** mit einer ausführlicheren Erklärung.

## Hinweise
- Die Seite ist öffentlich erreichbar, enthält aber nur öffentliche Kursdaten.
- Kurse: Binance (BTC/USDT usw.), bei Ausfall Coinbase (USD). Abweichungen zu anderen Anbietern von bis zu ca. 2 % sind möglich.
- Die App aktualisiert sich beim Öffnen und alle 5 Minuten, solange sie geöffnet ist.
- Automatische Interpretation, keine Anlageberatung. Long/Short beschreibt nur die Richtung eines Szenarios laut Wellenzählung, keine Handelsempfehlung.
