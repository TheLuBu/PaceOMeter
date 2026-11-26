# PaceoMeter

**[PaceoMeter im Browser öffnen](https://thelubu.github.io/PaceOMeter/)**

![Speedometer und PaceoMeter bei 130 km/h. Das PaceoMeter zeigt eine Fahrzeit von 4 Minuten und 37 Sekunden für 10 km.](./docs/images/instrumente.jpg)

<details>
<summary>Inhaltsverzeichnis</summary>

- [Über das Projekt](#über-das-projekt)
- [Lokal starten](#lokal-starten)
- [Zwei Geschwindigkeiten vergleichen](#zwei-geschwindigkeiten-vergleichen)
- [Was die Werte bedeuten](#was-die-werte-bedeuten)
- [Mitwirken und Kontakt](#mitwirken-und-kontakt)
- [Lizenz](#lizenz)

</details>

## Über das Projekt

Wie viel Zeit sparst du, wenn du 20 km/h schneller fährst? Von 60 auf 80 km/h sparst du auf 10 km **2 Minuten 30 Sekunden**. Von 120 auf 140 km/h sind es für dieselbe Strecke nur **rund 43 Sekunden**.

PaceoMeter macht diesen Unterschied mit zwei Rundinstrumenten sichtbar. Der Tacho zeigt die Geschwindigkeit in **km/h**. Das PaceoMeter zeigt, wie viele **Minuten du für 10 km** bei diesem Tempo brauchst. Seine Digitalanzeige zeigt weiterhin km/h.

### Technik

Die App besteht aus HTML, CSS und JavaScript. Die Zifferblätter werden mit der Canvas-API gezeichnet. Alle Berechnungen laufen im Browser.

## Lokal starten

1. Lade das Repository auf GitHub über **Code → Download ZIP** herunter und entpacke es. Alternativ kannst du das Repository mit Git klonen.

   ```sh
   git clone https://github.com/TheLuBu/PaceOMeter.git
   ```

2. Öffne `index.html` aus dem Projektordner in einem aktuellen Browser mit aktiviertem JavaScript. Weitere Installationsschritte entfallen.

## Zwei Geschwindigkeiten vergleichen

1. Stelle das Tachotempo zwischen 0 und 250 km/h ein. Nutze das Zahlenfeld, den Regler oder die Tasten **Gas** und **Bremse** für Schritte von je 1 km/h.
2. Wähle unter **Fahrt vergleichen** eine Strecke und ein Vergleichstempo. Beim Start stehen beide Geschwindigkeiten auf **130 km/h** und die Strecke auf **100 km**.
3. Lies in der Spalte **Differenz zum Tacho** ab, wie viel Fahrzeit du gewinnst oder verlierst, wie sich der Anhalteweg ändert und wie viele Liter Benzin du auf der gewählten Strecke mehr oder weniger verbrauchst.

Stelle zum Beispiel **140 km/h** am Tacho und **180 km/h** als Vergleichstempo ein. Auf den voreingestellten **100 km** sparst du damit gut neun Minuten.

| Messgröße | 140 km/h | 180 km/h | Differenz zum Tacho |
| --- | ---: | ---: | ---: |
| Fahrzeit | 42 min 51 s | 33 min 20 s | 9 min 31 s gespart |
| Anhalteweg gesamt | 238 m | 378 m | 140 m mehr |
| Benzin für die Strecke (ca.) | 10,1 l | 14,8 l | 4,7 l mehr |

## Was die Werte bedeuten

- **Fahrzeit** setzt konstantes Tempo auf der gesamten Strecke voraus. Tempolimits, Baustellen und Pausen können die tatsächliche Reisezeit verlängern. Das Info-Symbol neben der Fahrzeit erklärt diese Annahme auch in der Tabelle.
- **Anhalteweg** ist die Summe aus Reaktionsweg und Bremsweg. Die App verwendet die Fahrschul-Faustformeln für eine normale Bremsung. Bei 50 km/h ergeben sich beispielsweise 15 m Reaktionsweg und 25 m Bremsweg, zusammen also 40 m. [Faustformeln beim ADAC](https://www.adac.de/verkehr/rund-um-den-fuehrerschein/erwerb/anhalteweg-berechnen/)
- **Benzinverbrauch** ist eine Modellschätzung für einen 1.500 kg schweren Benziner bei gleichmäßiger Fahrt auf ebener Strecke und ohne Wind. Die Tabelle zeigt Liter für die gewählte Strecke. Die Modellparameter stehen unter **Annahmen für Bremsweg und Verbrauch**.

## Mitwirken und Kontakt

Bei einem Rechenfehler helfen die eingestellte Strecke, beide Geschwindigkeiten sowie der erwartete und der angezeigte Wert. Fehler und Vorschläge kannst du als [GitHub-Issue](https://github.com/TheLuBu/PaceOMeter/issues) melden. Für Codeänderungen kannst du einen Fork erstellen und einen Pull Request öffnen.

Kontakt zum Betreiber findest du im [Impressum](https://thelubu.github.io/PaceOMeter/impressum.html).

## Lizenz

PaceoMeter steht unter der [MIT-Lizenz](./LICENSE).
