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

Oben stehen **Coin** (Auswahlliste mit zehn gängigen Coins; unter „Andere …“ lässt sich jedes Binance-Kürzel eintippen, z. B. LTC) und **Wellengröße** (= Mindestbewegung, 5–30 %): ab welcher Größe eine Kursbewegung als eigene Welle zählt. 15 % ist der Standard.

1. **Was ist jetzt?** (immer sichtbar): Kurs, Stand der Zählung in einem Satz, dann vier Zeilen:
   - **Szenario** HAUPTSZENARIO (orange) oder ALTERNATIVE (blau) = welches Szenario gerade gilt. Darunter: bei welchem Kurs es wechselt, mit Abstand.
   - **Tag** ▲ LONG / ▼ SHORT = Richtung des aktiven Szenarios (blau, wenn die Alternative aktiv ist).
   - **Wellengrößen** z. B. „6 von 8“ = so viele der acht Wellengrößen erwarten dieselbe Richtung wie das aktive Szenario (grün = weitgehend einig, gelb = geteilt, rot = mehrheitlich anderer Meinung). Keine Wahrscheinlichkeit.
   - **Woche** ▲ LONG / – OFFEN / ▼ SHORT = übergeordnete Richtung aus dem Großen Bild. Rechts: bei welchen Kursen sie wechselt, z. B. „▲ Long ab Tagesschluss über 87.396 · ▼ Short bei neuem Tief unter 40.833“.
   - „Wie lese ich das?“ öffnet die Erklärung.
2. **Wie sieht das aus?** (immer sichtbar): ein Chart, umschaltbar zwischen **Tag** (aktuelle Welle, Kursmarken, Skizze beider Szenarien und **Zielzonen**: getönte Bänder rechts von „heute“, orange = übliches Ziel der nächsten Welle laut Hauptszenario, blau = übliches Ziel, wenn die Alternative gilt; gestrichelt = unsicherste Zone; liegt eine Zone außerhalb des Bildes, zeigt ein Pfeil ↑/↓ die Kurse) und **Woche** (ganze Zählung, getöntes Band = übliche Endzone der großen Korrektur).
3. **Worauf achten?** (eingeklappt): die entscheidenden Kursmarken, Etikett nach Wirkung („für Hauptszenario“, „Warnzeichen“, „für Alternative“, „Marke“). Die Zielzonen stehen dort ebenfalls, mit Regel und Abstand zum Kurs. Darunter „Alle Marken zeigen“ mit den Fibonacci-Marken.
4. **Wie sicher ist das?** (eingeklappt): drei Prüfungen mit ✓ / ! / ✕ – Elliott-Regeln, Einigkeit der 8 Wellengrößen, ob der letzte Wendepunkt bestätigt ist. Darunter Szenarien im Detail, Vergleich aller Wellengrößen und die Regelprüfung im Einzelnen.
5. **Was war bisher?** (eingeklappt): die letzten 60 Tage, Stand je nach Tagesschluss, nachgerechnet nur mit den damals abgeschlossenen Kerzen. Spalten Tag (L/S/Alt.), Woche (L/S/offen), Kurs seither. Grau = Wechsel.
6. **Hintergrund** (eingeklappt): Großes Bild (größter Impuls der ganzen Historie, eigener Start) und Hinweise.

Jeder eingeklappte Block zeigt schon zugeklappt eine Vorschau. Die App merkt sich auf dem Gerät, welche Blöcke offen waren und welcher Chart gewählt war.

Jeder Abschnitt hat in der App ein **?** mit einer ausführlicheren Erklärung.

## Hinweise
- Die Seite ist öffentlich erreichbar, enthält aber nur öffentliche Kursdaten.
- Kurse: Binance (BTC/USDT usw.), bei Ausfall Coinbase (USD). Abweichungen zu anderen Anbietern von bis zu ca. 2 % sind möglich.
- Die App aktualisiert sich beim Öffnen und alle 5 Minuten, solange sie geöffnet ist.
- Automatische Interpretation, keine Anlageberatung. Long/Short beschreibt nur die Richtung eines Szenarios laut Wellenzählung, keine Handelsempfehlung.
