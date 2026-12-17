'use strict';
const form = document.querySelector('#restock');
const results = document.querySelector('#results');
const feedback = document.querySelector('#feedback');
const number = new Intl.NumberFormat();
const sample = Object.freeze({
  dailyDemand: 12, leadDays: 5, bufferDays: 3, reviewDays: 7,
  onHand: 40, onOrder: 24, committed: 10, packSize: 12
});

function render() {
  const input = {};
  for (const key of Object.keys(RestockCalculator.fields)) {
    const raw = form.elements.namedItem(key).value.trim();
    input[key] = /^\d+$/.test(raw) ? Number(raw) : NaN;
  }
  try {
    const metrics = RestockCalculator.calculate(input);
    for (const [key, value] of Object.entries(metrics)) {
      document.querySelector('#metric-' + key).textContent = number.format(value);
    }
    results.hidden = false;
    feedback.className = '';
    feedback.textContent = metrics.packs === 0
      ? 'No order suggested: inventory position meets or exceeds the stock target.'
      : 'Suggested order: ' + number.format(metrics.suggestedOrder) + ' units (' +
        number.format(metrics.packs) + (metrics.packs === 1 ? ' pack).' : ' packs).');
  } catch (error) {
    results.hidden = true;
    feedback.className = 'error';
    feedback.textContent = error.message;
  }
}

function loadSample() {
  for (const [key, value] of Object.entries(sample)) form.elements.namedItem(key).value = value;
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  render();
});
form.addEventListener('input', () => {
  results.hidden = true;
  feedback.className = '';
  feedback.textContent = 'Inputs changed. Calculate to update your order.';
});
document.querySelector('#sample').addEventListener('click', loadSample);
loadSample();
