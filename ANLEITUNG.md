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
2. **Kopfzeile**: Kurs, Stand der Zählung in einem Satz.
3. **Szenarien**: Zwei Karten. Die aktive ist umrandet und trägt „AKTIV“.
   - Orange = Hauptszenario, Blau = Alternative.
   - Die zweite Zeile nennt die Bedingung, unter der das Szenario gilt.
   - „möglich“, „Warnzeichen“, „unwahrscheinlich“ beschreiben den Stand der jeweils anderen Karte.
4. **Gesamtbild aller Einstellungen**: Wie einheitlich die acht Mindestbewegungen urteilen (z. B. „7 von 8 aufwärts“). Das ist keine Wahrscheinlichkeit.
5. **Darauf achten**: Kursmarken mit ihrer Bedeutung. Erst „Tagesschluss bestätigt“ zählt (Tagesschluss 01:00 Uhr deutscher Zeit).
6. **Tageschart**:
   - Zeile über dem Chart: **Hauptszenario Tag ▲ LONG / ▼ SHORT** = Richtung des aktiven Hauptszenarios. Bei aktiver Alternative steht dort „nicht aktiv“.
   - Gestrichelte Linien: „Hauptszenario ungültig unter X“ und „Alternative unwahrscheinlich über Y“ (bei Short-Szenario umgekehrt).
   - Rechts von „heute“: schematischer Verlauf beider Szenarien, Zeitachse frei gewählt.
7. **Wochenchart**:
   - Ganze Zählung (Start, 1–5, A–B–C).
   - Zeile über dem Chart: **Übergeordnet Woche** = Richtung eine Ebene höher aus dem „Großen Bild“. Tag und Woche dürfen sich widersprechen.
8. **Großes Bild**: Größter regelkonformer Impuls der gesamten Historie und wie weit er bisher korrigiert wurde (übliche Zone 38,2–78,6 %).
9. **Wichtige Kurse / Regelprüfung**: Fibonacci-Marken mit Abstand zum Kurs; Prüfung der drei harten Elliott-Regeln (Grün/Gelb/Rot).
10. **Verlauf**:
    - Die letzten 60 Tage, nachgerechnet nur mit den Kerzen, die am jeweiligen Tag schon abgeschlossen waren.
    - Spalten: Tag (L/S/Alt.), Woche (L/S), Kursänderung seither.
    - Hinterlegte Zeilen = Wechsel des Szenarios.
    - Die Werte entstehen mit dem heutigen Rechenweg.

Jeder Abschnitt hat in der App ein **?** mit einer ausführlicheren Erklärung.

## Hinweise
- Die Seite ist öffentlich erreichbar, enthält aber nur öffentliche Kursdaten.
- Kurse: Binance (BTC/USDT usw.), bei Ausfall Coinbase (USD). Abweichungen zu anderen Anbietern von bis zu ca. 2 % sind möglich.
- Die App aktualisiert sich beim Öffnen und alle 5 Minuten, solange sie geöffnet ist.
- Automatische Interpretation, keine Anlageberatung. Long/Short beschreibt nur die Richtung eines Szenarios laut Wellenzählung, keine Handelsempfehlung.
