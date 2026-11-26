# PaceoMeter

[PaceoMeter im Browser öffnen](https://thelubu.github.io/PaceOMeter/)

Wie viel Zeit sparst du, wenn du 20 km/h schneller fährst? Von 60 auf 80 km/h sparst du auf 10 km **2 Minuten 30 Sekunden**. Von 120 auf 140 km/h sind es für dieselbe Strecke nur **rund 43 Sekunden**.

PaceoMeter macht diesen Unterschied mit zwei Rundinstrumenten sichtbar. Der Tacho zeigt die Geschwindigkeit in **km/h**. Das PaceoMeter zeigt, wie viele **Minuten du für 10 km** bei diesem Tempo brauchst. Seine Digitalanzeige zeigt weiterhin km/h.

## Ausprobieren

Öffne nach dem Herunterladen des Projekts die Datei `index.html` im Browser. Die Anwendung besteht aus HTML, CSS und JavaScript und läuft direkt aus dem Projektordner.

1. Stelle das Tachotempo zwischen 0 und 250 km/h ein. Nutze das Zahlenfeld, den Regler oder die Tasten **Gas** und **Bremse** für Schritte von je 1 km/h.
2. Wähle unter **Fahrt vergleichen** eine Strecke und ein Vergleichstempo. Beim Start stehen beide Geschwindigkeiten auf **130 km/h** und die Strecke auf **100 km**.
3. Lies in der Spalte **Differenz zum Tacho** ab, wie viel Fahrzeit du gewinnst oder verlierst, wie sich der Anhalteweg ändert und wie viele Liter Benzin du auf der gewählten Strecke mehr oder weniger verbrauchst.

## Was die Werte bedeuten

- **Fahrzeit** setzt konstantes Tempo auf der gesamten Strecke voraus. Tempolimits, Baustellen und Pausen können die tatsächliche Reisezeit verlängern. Das Info-Symbol neben der Fahrzeit erklärt diese Annahme auch in der Tabelle.
- **Anhalteweg** ist die Summe aus Reaktionsweg und Bremsweg. Die App verwendet die Fahrschul-Faustformeln für eine normale Bremsung. Bei 50 km/h ergeben sich beispielsweise 15 m Reaktionsweg und 25 m Bremsweg, zusammen also 40 m. [Faustformeln beim ADAC](https://www.adac.de/verkehr/rund-um-den-fuehrerschein/erwerb/anhalteweg-berechnen/)
- **Benzinverbrauch** ist eine Modellschätzung für einen 1.500 kg schweren Benziner bei gleichmäßiger Fahrt auf ebener Strecke und ohne Wind. Die Tabelle zeigt Liter für die gewählte Strecke. Die Modellparameter stehen unter **Annahmen für Bremsweg und Verbrauch**.

## Auf GitHub Pages veröffentlichen

1. Lade die Projektdateien in das Stammverzeichnis eines GitHub-Repositorys hoch. Dort liegen `index.html`, `impressum.html`, `datenschutz.html`, `style.css` und `cockpit.js` nebeneinander. Wenn du eine eigene Kopie betreibst, passe die Betreiberangaben und die Datenschutzerklärung an deinen Betrieb an.
2. Öffne im Repository **Settings → Pages**. Wähle unter **Build and deployment → Source** die Option **Deploy from a branch**.
3. Wähle den Branch mit den Projektdateien, beispielsweise `main`, und den Ordner **/(root)**. Klicke auf **Save**.

Nach der Bereitstellung findest du die Adresse der Website unter **Settings → Pages**. Änderungen im ausgewählten Branch werden automatisch veröffentlicht. [GitHub-Dokumentation zu Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Lizenz

PaceoMeter steht unter der [MIT-Lizenz](./LICENSE).
