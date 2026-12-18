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

Oben stehen **Coin** (Auswahlliste mit zehn gängigen Coins; unter „Andere …“ lässt sich jedes Binance-Kürzel eintippen, z. B. LTC). Eine Einstellung für die Wellengröße gibt es nicht mehr: Die App zählt die Wellen achtmal (Mindestbewegung 5, 8, 10, 12, 15, 20, 25 und 30 %) und zeigt immer die **Mehrheit der acht Zählungen**. Dargestellt wird die Zählung einer Wellengröße, die diese Mehrheitsrichtung sieht – eine regelgerechte, möglichst nahe an 15 %; bei Gleichstand die nächste an 15 %.

1. **Was ist jetzt?** (immer sichtbar): Kurs, Stand der Zählung in einem Satz, dann vier Zeilen:
   - **Szenario** HAUPTSZENARIO (orange) oder ALTERNATIVE (blau) = welches Szenario gerade gilt. Hauptszenario = die Welle, die die Zählung erwartet – entweder die nächste Welle oder, wenn sie gerade neue Extreme macht, „Welle läuft noch“. Alternative = eine Welle, deren Ende schon feststand (Wendepunkt hatte 2 Tage gehalten), läuft doch weiter. Beide stammen aus der gezeigten Zählung. Darunter: wann es wechselt.
   - **Tag** ▲ LONG / ▼ SHORT = Richtung des aktiven Szenarios und damit der Mehrheit der acht Zählungen (bei „Welle läuft noch“ die Richtung der laufenden Welle; blau, wenn die Alternative aktiv ist).
   - **Wellengrößen** z. B. „6 von 8“ = bei so vielen der acht Zählungen gilt gerade diese Richtung – jede nach derselben Regel: läuft dort eine Welle noch, zählt deren Richtung (grün = weitgehend einig, gelb = knapp oder Gleichstand). Dahinter steht, welche Zählung gezeigt wird, z. B. „gezeigt: Zählung 12 %“. Keine Wahrscheinlichkeit.
   - **Woche** ▲ LONG / – OFFEN / ▼ SHORT = Richtung der **nächsten großen Welle** laut Großem Bild – nach derselben Regel wie beim Tag. LONG heißt immer steigend, SHORT immer fallend. OFFEN = ein großer Wendepunkt ist noch nicht bestätigt. Darunter: bei welchen Kursen sie wechselt, z. B. „▼ Short bei neuem Tief unter 40.833“ (Marken mehr als 100 % entfernt werden hier weggelassen).
   - „Wie lese ich das?“ öffnet die Erklärung mit einer kurzen **Begriffsliste** (Wendepunkt, bestätigt, „2 Tage hält“, Impuls, Rücklauf, Zielzone, Marke).
2. **Wie sieht das aus?** (immer sichtbar): ein Chart, umschaltbar zwischen **Tag** und **Woche**. Der **Wochenchart** zeigt die **großen Wellen** aus dem Großen Bild – dieselben, nach denen die Zeile „Woche“ LONG/SHORT/OFFEN anzeigt (Start, 1–5, große A-B-C). Gestrichelte Linien ①② = Kurse, an denen die Woche wechselt, erklärt in der Liste darunter; graues Band = übliche Endzone der großen Korrektur, ab dem Ende von Welle 5. Der Tageschart zählt kleinere Wellen darin, die Namen können deshalb abweichen. Der **Tageschart**:
   - Im Bild stehen nur Zahlen, Nummern und Kurzwörter. Die Erklärung jeder Linie und Zone steht in der **Liste direkt unter dem Chart** (gleiche Nummer, gleicher Farbpunkt). Was gerade läuft, steht in Block 1.
   - „Aktuelle Welle“ beginnt beim Wendepunkt vor der laufenden Bewegung (Zusammenhang). Die Skala richtet sich nach der laufenden Bewegung; sehr weit entfernte ältere Kurse werden abgeschnitten, der Punkt steht dann mit ↑/↓ am Rand.
   - Punkte heißen wie im Text oben (z. B. 5, A, B, C; Teilschritte i–iv nur bis zum Ende von C). „läuft“ = diese Welle ist noch nicht zu Ende, „?“ = Wendepunkt noch unbestätigt. Die Zahl daneben ist das Tageshoch bzw. -tief; die Linie zeigt Schlusskurse.
   - Höchstens drei waagerechte Linien **①②③**: Schild links mit Nummer und Kurs, daneben ein Kurzwort, z. B. „darunter: Alt. aktiv“, „darunter: Warnzeichen“ oder „Hoch A · 2 T. → B“ (hält das Hoch 2 Tage, beginnt B). Liegen zwei Linien eng beieinander, trägt nur die wichtigere ein Wort. Die Farbe der Linie richtet sich nach ihrer Wirkung (orange = für Haupt, blau = für Alt., ocker = Warnzeichen), genau wie unter „Worauf achten?“.
   - Rechts von „heute“: **Skizze** (ohne Zeitmaßstab) in die **Zielzonen**. Die Zonen heißen kurz danach, was dort passiert („Haupt: B beginnt“ / „Alt.: A läuft weiter“) mit Kursbereich; orange gepunktet = Haupt, blau gestrichelt = Alt. Das **gerade aktive** Szenario (wie in Block 1) ist kräftig gezeichnet und mit „aktiv“ markiert, das andere ausgegraut („läuft nicht“) – in Skizze, Zone, Legende und Liste. Zonen mehr als ±50 % vom Kurs stehen nur als Pfeil am Rand. Erfüllt keine Zählung alle Regeln, gibt es keine Skizze. Rechts von „heute“ zeigt der Tooltip keine Kurse (Skizze ist keine Prognose), nur die Zonen.
   - Legende kurz („Kurs · Haupt: … · Alt.: …“). Liste unter dem Chart: jede Linie mit Erklärung, beide Zielzonen mit vollem Namen, Kursbereich und Abstand in %, dazu „Skizze ohne Zeitmaßstab · Zielzonen = übliche Fibonacci-Bereiche, keine Prognose, kein Zeitpunkt“.
3. **Worauf achten?** (eingeklappt): die entscheidenden Kursmarken, Etikett nach Wirkung („für Hauptszenario“, „Warnzeichen“, „für Alternative“, „Marke“). Die Zielzonen stehen dort ebenfalls, mit Regel und Abstand zum Kurs. Die Texte richten sich danach, welches Szenario gerade aktiv ist. Darunter „Alle Marken zeigen“ mit den Fibonacci-Marken; Marken mehr als 50 % vom Kurs entfernt sind dort zunächst eingeklappt.
4. **Wie sicher ist das?** (eingeklappt): drei Prüfungen mit ✓ / ! / ✕ – Elliott-Regeln, Einigkeit der 8 Wellengrößen, ob der letzte Wendepunkt bestätigt ist. Darunter Szenarien im Detail, Vergleich aller Wellengrößen (die gezeigte Zählung ist markiert) und die Regelprüfung im Einzelnen.
5. **Was war bisher?** (eingeklappt): die letzten 60 Tage, Stand je nach Tagesschluss, nachgerechnet nur mit den damals abgeschlossenen Kerzen und – wie oben – mit der Mehrheit der acht Zählungen des jeweiligen Tages. Spalten Tag (L/S/Alt.), Woche (L/S/offen), Kurs seither. Grau = Wechsel am Tag oder in der Woche; nur dort (und heute) steht der Stand als Satz darunter. Darunter **Zielzonen früher**: die letzten fünf Zeiträume (Suche bis ein Jahr zurück), in denen der Tagesschluss in einer damals gültigen Zielzone lag – mit Datum, ▲ Long- oder ▼ Short-Zielzone (Ziel einer steigenden bzw. fallenden Welle), Hauptszenario oder Alternative, Kurs am letzten Tag in der Zone und Entwicklung seither. Es sind die Zonen von damals, nicht die heutigen.
6. **Hintergrund** (eingeklappt): Großes Bild (größter Impuls der ganzen Historie, eigener Start) und Hinweise.

Jeder eingeklappte Block zeigt schon zugeklappt eine Vorschau. Die App merkt sich auf dem Gerät, welche Blöcke offen waren und welcher Chart gewählt war.

Jeder Abschnitt hat in der App ein **?** mit einer ausführlicheren Erklärung.

## Hinweise
- Die Seite ist öffentlich erreichbar, enthält aber nur öffentliche Kursdaten.
- Kurse: Binance (BTC/USDT usw.), bei Ausfall Coinbase (USD). Abweichungen zu anderen Anbietern von bis zu ca. 2 % sind möglich.
- Die App aktualisiert sich beim Öffnen und alle 5 Minuten, solange sie geöffnet ist.
- Automatische Interpretation, keine Anlageberatung. Long/Short beschreibt nur die Richtung eines Szenarios laut Wellenzählung, keine Handelsempfehlung.
