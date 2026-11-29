const screen = document.getElementById('screen');
const OPS = ['+', '−', '×', '÷'];
let expr = '';
let justEvaluated = false;

function render() {
  screen.textContent = expr === '' ? '0' : expr;
}

// Evaluate without eval(): × and ÷ first, then + and −, left to right.
function evaluate(text) {
  const tokens = text.match(/\d*\.?\d+|\d+\.|[+−×÷]/g) || [];
  if (OPS.includes(tokens[tokens.length - 1])) tokens.pop();   // drop trailing operator
  if (tokens[0] === '−' && tokens.length > 1) {                // leading minus
    tokens.splice(0, 2, '-' + tokens[1]);
  }
  if (tokens.length === 0) return 0;

  const terms = [parseFloat(tokens[0])];
  const adds = [];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const n = parseFloat(tokens[i + 1]);
    if (op === '×') terms[terms.length - 1] *= n;
    else if (op === '÷') {
      if (n === 0) return NaN;
      terms[terms.length - 1] /= n;
    } else { adds.push(op); terms.push(n); }
  }
  let result = terms[0];
  adds.forEach(function (op, i) {
    result = op === '+' ? result + terms[i + 1] : result - terms[i + 1];
  });
  return result;
}

function currentNumber() {
  const parts = expr.split(/[+−×÷]/);
  return parts[parts.length - 1];
}

function pressDigit(d) {
  if (expr === 'Error' || justEvaluated) { expr = ''; justEvaluated = false; }
  expr += d;
}

function pressDecimal() {
  if (expr === 'Error' || justEvaluated) { expr = ''; justEvaluated = false; }
  if (currentNumber().includes('.')) return;
  expr += currentNumber() === '' ? '0.' : '.';
}

function pressOperator(op) {
  if (expr === 'Error') return;
  justEvaluated = false;
  if (expr === '') { if (op === '−') expr = '−'; return; }
  if (expr === '−') return;
  const last = expr[expr.length - 1];
  if (OPS.includes(last)) expr = expr.slice(0, -1);            // replace operator
  expr += op;
}

function pressEquals() {
  if (expr === '' || expr === 'Error') return;
  const result = evaluate(expr);
  if (!Number.isFinite(result)) { expr = 'Error'; }
  else { expr = String(parseFloat(result.toFixed(10))).replace('-', '−'); }
  justEvaluated = true;
}

function pressBack() {
  if (expr === 'Error' || justEvaluated) { expr = ''; justEvaluated = false; }
  else expr = expr.slice(0, -1);
}

document.querySelectorAll('.key').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const { digit, operator, action } = btn.dataset;
    if (digit !== undefined) pressDigit(digit);
    else if (operator) pressOperator(operator);
    else if (action === 'decimal') pressDecimal();
    else if (action === 'equals') pressEquals();
    else if (action === 'back') pressBack();
    else if (action === 'clear') { expr = ''; justEvaluated = false; }
    render();
  });
});

// Keyboard support
document.addEventListener('keydown', function (e) {
  const map = { '*': '×', '/': '÷', '-': '−', '+': '+' };
  if (/^\d$/.test(e.key)) pressDigit(e.key);
  else if (map[e.key]) { e.preventDefault(); pressOperator(map[e.key]); }
  else if (e.key === '.') pressDecimal();
  else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); pressEquals(); }
  else if (e.key === 'Backspace') pressBack();
  else if (e.key === 'Escape') { expr = ''; justEvaluated = false; }
  else return;
  render();
});
