"use strict";

const slider = document.querySelector("#velocity");
const speedValue = document.querySelector("#speed-value");
const paceValue = document.querySelector("#pace-value");
const tenKmTime = document.querySelector("#ten-km-time");
const speedInput = document.querySelector("#speed-input");
const gas = document.querySelector("#gas");
const brake = document.querySelector("#brake");
const maxSpeed = Number(slider.max);
const distance = document.querySelector("#distance");
const compareSpeed = document.querySelector("#compare-speed");
const tripCurrentSpeed = document.querySelector("#trip-current-speed");
const tripCompareSpeed = document.querySelector("#trip-compare-speed");
const currentTime = document.querySelector("#current-time");
const compareTime = document.querySelector("#compare-time");
const tripDifference = document.querySelector("#trip-difference");
const minPaceSpeed = 10;
const startAngle = Math.PI * 0.75;
const sweep = Math.PI * 1.5;
const center = 190;
const size = 380;

function minutesPerTenKm(speed) {
  return 10 * 60 / speed;
}

function drawDial(canvas, pace, color) {
  const firstMark = pace ? minutesPerTenKm(minPaceSpeed) : 0;
  const lastMark = pace ? minutesPerTenKm(maxSpeed) : maxSpeed;
  function angleFor(value) {
    return startAngle + sweep * (value - firstMark) / (lastMark - firstMark);
  }

  const ctx = canvas.getContext("2d");
  const face = document.createElement("canvas");
  const base = face.getContext("2d");

  function circle(context, x, y, radius, fill) {
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    context.fillStyle = fill;
    context.fill();
  }

  function tick(angle, inner, outer, weight, ink) {
    base.beginPath();
    base.moveTo(center + inner * Math.cos(angle), center + inner * Math.sin(angle));
    base.lineTo(center + outer * Math.cos(angle), center + outer * Math.sin(angle));
    base.lineWidth = weight;
    base.strokeStyle = ink;
    base.stroke();
  }

  function prepare() {
    const resolution = Math.max(1, Math.ceil(canvas.clientWidth * window.devicePixelRatio));
    canvas.width = canvas.height = face.width = face.height = resolution;
    base.setTransform(resolution / size, 0, 0, resolution / size, 0, 0);
    const rim = base.createLinearGradient(80, 8, 285, 356);
    [[0, "#777e82"], [.32, "#353b40"], [.55, "#15191c"], [1, "#555b60"]]
      .forEach(([offset, ink]) => rim.addColorStop(offset, ink));
    circle(base, center, center + 3, 182, "#0e1114");
    circle(base, center, center, 181, rim);
    circle(base, center, center, 177, "#0c0e10");
    const enamel = base.createRadialGradient(150, 120, 8, center, center, 177);
    enamel.addColorStop(0, "#272c31");
    enamel.addColorStop(.85, "#171a1e");
    enamel.addColorStop(1, "#111315");
    circle(base, center, center, 173, enamel);
    base.beginPath();
    base.arc(center, center, 157, startAngle, startAngle + sweep);
    base.lineWidth = 2;
    base.strokeStyle = color;
    base.stroke();

    const labels = pace ? [firstMark, 55, 50, 45, 40, 35, 30, 25, 20, 15, 10, 5, lastMark] :
      [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, maxSpeed];
    base.textAlign = "center";
    base.textBaseline = "middle";
    for (let i = 0; i < labels.length; i++) {
      const value = labels[i];
      const angle = angleFor(value);
      tick(angle, 140, 155, 3.3, "#f4f3ee");
      base.font = '600 19px "Segoe UI", sans-serif';
      base.fillStyle = "#f4f3ee";
      base.fillText(value.toLocaleString(document.documentElement.lang), center + 121 * Math.cos(angle), center + 121 * Math.sin(angle));
      if (i === labels.length - 1) continue;
      const next = labels[i + 1];
      const step = pace ? -1 : 5;
      for (let minor = value + step; pace ? minor > next : minor < next; minor += step) {
        tick(angleFor(minor), 149, 155, 1.3, "#c1c6c7");
      }
    }
    base.fillStyle = "#abb2b6";
    base.font = '16px "Segoe UI", sans-serif';
    base.fillText(pace ? "min / 10 km" : "km/h", center, 137);
    if (pace) base.fillText("km/h", center, 309);
    // An inset digital display remains legible when the needles point down.
    base.fillStyle = "#41484d";
    base.fillRect(149, 256, 82, 39);
    base.fillStyle = "#0c1012";
    base.fillRect(150, 257, 80, 37);
  }

  function paint(speed) {
    ctx.setTransform(canvas.width / size, 0, 0, canvas.height / size, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(face, 0, 0, size, size);
    const parked = pace && speed < minPaceSpeed;
    const angle = parked ? startAngle - 0.10 : angleFor(pace ? minutesPerTenKm(speed) : speed);
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(angle);
    ctx.shadowColor = "#000b";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.moveTo(-24, -4);
    ctx.lineTo(149, -1);
    ctx.lineTo(149, 1);
    ctx.lineTo(-24, 4);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
    circle(ctx, center, center, 13, "#111417");
    circle(ctx, center, center, 10, "#454c50");
    circle(ctx, center, center, 7, "#2b3035");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.font = 'bold 29px Consolas, monospace';
    ctx.fillText(String(Math.round(speed)), center, 277);
  }
  return { prepare, paint };
}

const dials = [
  drawDial(document.querySelector("#speed-dial"), false, "#ff895c"),
  drawDial(document.querySelector("#pace-dial"), true, "#74d7c2")
];


function durationText(seconds) {
  if (!Number.isFinite(seconds)) return "–";
  if (seconds > 0 && seconds < 1) return "< 1 s";
  const rounded = Math.round(seconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor(rounded / 60) % 60;
  const remainder = rounded % 60;
  const parts = [];
  if (hours) parts.push(hours + " h");
  if (minutes) parts.push(minutes + " min");
  if (remainder || !parts.length) parts.push(remainder + " s");
  return parts.join(" ");
}

// Constant-speed work against rolling resistance and aerodynamic drag.
function tripFuelLitres(kmh, km) {
  if (!(kmh > 0)) return NaN;
  const rollingForceN = 0.012 * 1500 * 9.81;
  const dragForceN = 0.5 * 1.225 * 0.65 * (kmh / 3.6) ** 2;
  const wheelEnergyKWh = (rollingForceN + dragForceN) * km / 3600;
  const propulsionLitres = wheelEnergyKWh / (0.26 * 8.7);
  return propulsionLitres + 0.7 * (km / kmh);
}

const decimals = Object.fromEntries(["de", "en"].map(lang =>
  [lang, new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })]
));

function localized(de, en) {
  return document.documentElement.lang === "en" ? en : de;
}

function quantity(value, unit) {
  if (!Number.isFinite(value)) return "–";
  const decimal = decimals[document.documentElement.lang];
  if (value > 0 && value < 0.1) return "< " + decimal.format(0.1) + " " + unit;
  return decimal.format(value) + " " + unit;
}

function drivingEstimates(kmh, km) {
  const reactionMetres = 3 * (kmh / 10);
  const brakingMetres = (kmh / 10) ** 2;
  return { reaction: reactionMetres, braking: brakingMetres,
    stopping: reactionMetres + brakingMetres, fuel: tripFuelLitres(kmh, km) };
}

function differenceText(delta, magnitude, increase, decrease) {
  if (!Number.isFinite(delta)) return "–";
  if (delta === 0) return magnitude;
  return magnitude + " " + (delta > 0 ? increase : decrease);
}

function updateComparison() {
  const kmh = slider.valueAsNumber;
  const km = distance.validity.valid ? distance.valueAsNumber : NaN;
  const other = compareSpeed.validity.valid ? compareSpeed.valueAsNumber : NaN;
  const currentSeconds = kmh > 0 ? (km / kmh) * 3600 : NaN;
  const otherSeconds = (km / other) * 3600;
  const timeChange = otherSeconds - currentSeconds;
  tripCurrentSpeed.textContent = kmh;
  tripCompareSpeed.textContent = Number.isFinite(other) ? other : "–";
  currentTime.textContent = kmh === 0 ? localized("Stillstand", "Stationary") : durationText(currentSeconds);
  compareTime.textContent = durationText(otherSeconds);
  tripDifference.textContent = differenceText(timeChange, durationText(Math.abs(timeChange)), localized("länger", "longer"), localized("gespart", "saved"));
  const current = drivingEstimates(kmh, km);
  const comparison = drivingEstimates(other, km);
  for (const key of Object.keys(current)) {
    const unit = key === "fuel" ? localized("l", "L") : "m";
    const delta = comparison[key] - current[key];
    document.getElementById("current-" + key).textContent = quantity(current[key], unit);
    document.getElementById("compare-" + key).textContent = quantity(comparison[key], unit);
    document.getElementById("diff-" + key).textContent = differenceText(delta, quantity(Math.abs(delta), unit), localized("mehr", "more"), localized("weniger", "less"));
  }
}

for (const field of [distance, compareSpeed, speedInput]) {
  const error = document.getElementById(field.id + "-error");
  function validateField(event) {
    if (field === distance) {
      distance.setCustomValidity(distance.valueAsNumber <= 0 ? error.textContent : "");
    }
    const showError = !field.validity.valid && (event.type === "blur" || !error.hidden);
    error.hidden = !showError;
    field.setAttribute("aria-invalid", String(showError));
    if (showError) field.setAttribute("aria-describedby", error.id);
    else field.removeAttribute("aria-describedby");
    if (field === speedInput) {
      if (field.validity.valid) setSpeed(field.valueAsNumber);
    } else {
      updateComparison();
    }
  }
  field.addEventListener("input", validateField);
  field.addEventListener("blur", validateField);
}

function setSpeed(kmh) {
  slider.value = kmh;
  if (speedInput.valueAsNumber !== kmh || !speedInput.validity.valid) {
    speedInput.value = kmh;
  }
  speedInput.removeAttribute("aria-invalid");
  speedInput.removeAttribute("aria-describedby");
  document.querySelector("#speed-input-error").hidden = true;
  renderSpeed(kmh);
}

function renderSpeed(kmh) {
  slider.setAttribute("aria-valuetext", kmh + localized(" Kilometer pro Stunde", " kilometres per hour"));
  speedValue.textContent = kmh;
  const seconds = Math.round(3600 / kmh);
  paceValue.textContent = kmh === 0 ? localized("Stillstand", "Stationary") : Math.floor(seconds / 60) + " min " + (seconds % 60) + " s";
  tenKmTime.textContent = kmh === 0 ? localized("Stillstand", "Stationary") : durationText(minutesPerTenKm(kmh) * 60);
  brake.disabled = kmh === 0;
  gas.disabled = kmh === maxSpeed;
  for (const dial of dials) dial.paint(kmh);
  updateComparison();
}

slider.addEventListener("input", () => setSpeed(slider.valueAsNumber));
gas.addEventListener("click", () => setSpeed(Math.min(maxSpeed, slider.valueAsNumber + 1)));
brake.addEventListener("click", () => setSpeed(Math.max(0, slider.valueAsNumber - 1)));
const info = document.querySelector("#info");
document.querySelector("#help").addEventListener("click", () => info.showModal());
const timeInfo = document.querySelector("#time-info");
const noteRow = document.getElementById(timeInfo.getAttribute("aria-controls"));
timeInfo.addEventListener("click", () => {
  noteRow.hidden = !noteRow.hidden;
  timeInfo.setAttribute("aria-expanded", String(!noteRow.hidden));
});

function resizeDials() {
  for (const dial of dials) {
    dial.prepare();
    dial.paint(slider.valueAsNumber);
  }
}
document.addEventListener("languagechange", () => {
  if (distance.validity.customError) {
    distance.setCustomValidity(document.querySelector("#distance-error").textContent);
  }
  for (const dial of dials) dial.prepare();
  renderSpeed(slider.valueAsNumber);
});
window.addEventListener("resize", resizeDials);
resizeDials();
setSpeed(slider.valueAsNumber);
