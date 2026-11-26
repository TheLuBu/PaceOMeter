# PaceoMeter

**[Open PaceoMeter in your browser](https://thelubu.github.io/PaceOMeter/)**

![Both gauges at 130 km/h. The PaceoMeter shows that 10 km takes 4 minutes and 37 seconds.](./docs/images/instrumente.jpg)

<details>
<summary>Table of contents</summary>

- [About the project](#about-the-project)
- [Run locally](#run-locally)
- [Compare two speeds](#compare-two-speeds)
- [How to read the estimates](#how-to-read-the-estimates)
- [Contributing and contact](#contributing-and-contact)
- [License](#license)

</details>

## About the project

How much time does an extra 20 km/h save? Over 10 km, increasing your speed from 60 to 80 km/h saves **2 minutes 30 seconds**. Going from 120 to 140 km/h over the same distance saves **about 43 seconds**.

PaceoMeter shows the difference on two dials. The speedometer measures speed in **km/h**. The PaceoMeter measures **minutes per 10 km**, with a digital readout in km/h so you can compare the two at a glance.

The app uses the first German or English language preference in your browser. If your browser lists only other languages, the app opens in English. With no language preference, it opens in German. Use the flag in the upper-right corner to switch languages at any time.

### Technology

The app uses HTML, CSS and JavaScript. The Canvas API draws the dials, and all calculations run in your browser.

## Run locally

1. Download and extract the repository using **Code → Download ZIP** on GitHub, or clone it with Git.

   ```sh
   git clone https://github.com/TheLuBu/PaceOMeter.git
   ```

2. Open `index.html` in a modern browser with JavaScript enabled. No build or installation is required.

## Compare two speeds

1. Set the speedometer between 0 and 250 km/h. Enter a number, move the slider, or use **Accelerate** and **Brake** to change the speed by 1 km/h per click.
2. Under **Compare speeds**, enter a distance and a comparison speed. Both speeds start at **130 km/h** and the distance starts at **100 km**.
3. Read the **Difference from speedometer** column to see how much time the comparison speed saves or adds, how the stopping distance changes and how much more or less fuel the trip takes.

For example, set the speedometer to **140 km/h** and the comparison speed to **180 km/h**. Over the default **100 km**, the higher speed saves just over nine minutes.

| Measure | 140 km/h | 180 km/h | Difference from speedometer |
| --- | ---: | ---: | ---: |
| Travel time | 42 min 51 s | 33 min 20 s | 9 min 31 s saved |
| Total stopping distance | 238 m | 378 m | 140 m more |
| Fuel for the trip (est.) | 10.1 L | 14.8 L | 4.7 L more |

## How to read the estimates

- **Travel time** assumes you maintain the selected speed for the entire trip. Speed limits, roadworks and stops can make the trip longer. The info button beside **Travel time** explains this assumption in the table.
- **Stopping distance** combines reaction distance and braking distance. The app uses rules of thumb taught in German driving schools for normal braking. At 50 km/h, for example, 15 m of reaction distance plus 25 m of braking distance gives a total of 40 m. [ADAC guide to stopping distances (in German)](https://www.adac.de/verkehr/rund-um-den-fuehrerschein/erwerb/anhalteweg-berechnen/)
- **Fuel use** is an estimate for a 1,500 kg petrol car travelling at a constant speed on level ground with no wind. The table shows litres for the selected trip. Open **Braking and fuel assumptions** to see the model parameters.

## Contributing and contact

For calculation errors, include the distance, both speeds and the expected and displayed results. To propose a code change, fork the repository and open a pull request. Submit bug reports and suggestions through [GitHub Issues](https://github.com/TheLuBu/PaceOMeter/issues).

You can contact the operator through the [legal notice](https://thelubu.github.io/PaceOMeter/impressum.html#lang=en).

## License

PaceoMeter is available under the [MIT License](./LICENSE).
