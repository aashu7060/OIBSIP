const form = document.getElementById('converter');
const valueInput = document.getElementById('value');
const unitSelect = document.getElementById('unit');
const errorBox = document.getElementById('error');
const results = document.getElementById('results');
const SYMBOL = { C: '°C', F: '°F', K: 'K' };

function toKelvin(value, unit) {
  if (unit === 'C') return value + 273.15;
  if (unit === 'F') return (value - 32) * 5 / 9 + 273.15;
  return value;
}

function fromKelvin(k) {
  return { C: k - 273.15, F: (k - 273.15) * 9 / 5 + 32, K: k };
}

function format(n) {
  return String(parseFloat(n.toFixed(2)));
}

function showError(message) {
  results.hidden = true;
  errorBox.textContent = message;
  errorBox.hidden = false;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  errorBox.hidden = true;

  const raw = valueInput.value.trim();
  if (raw === '') {
    showError('Please enter a temperature.');
    return;
  }
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    showError('"' + raw + '" is not a valid number. Use digits only, e.g. 25 or -4.5.');
    return;
  }

  const unit = unitSelect.value;
  // Round to avoid floating-point noise right at absolute zero.
  const kelvin = Math.round(toKelvin(value, unit) * 1e9) / 1e9;
  if (kelvin < 0) {
    const limits = { C: '-273.15 °C', F: '-459.67 °F', K: '0 K' };
    showError('Impossible value: nothing can be colder than absolute zero (' + limits[unit] + ').');
    return;
  }

  const out = fromKelvin(kelvin);
  ['C', 'F', 'K'].forEach(function (u) {
    const box = document.getElementById('res-' + u);
    box.querySelector('strong').textContent = format(out[u]) + ' ' + SYMBOL[u];
    box.classList.toggle('source', u === unit);
  });
  results.hidden = false;
});
