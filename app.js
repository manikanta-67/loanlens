'use strict';
function draw(a, b) {
  const c = $('#cv'), g = c.getContext('2d'), W = c.width, H = c.height, P = a[0].bal + a[0].principal;
  g.clearRect(0, 0, W, H);
  [[a, '#8b98a5'], [b, '#2fb88a']].forEach(([rows, col]) => {
    g.beginPath(); g.strokeStyle = col; g.lineWidth = 3; g.moveTo(0, 0);
    rows.forEach((q, i) => g.lineTo(((i + 1) / a.length) * W, H * (1 - q.bal / P)));
    g.stroke();
  });
}
function run() {
  const P = +$('#p').value, r = +$('#r').value, n = Math.round(+$('#y').value * 12), x = +$('#x').value || 0;
  const out = $('#out'); out.replaceChildren();
  if (!(P > 0 && n > 0 && r >= 0 && x >= 0)) return void out.append(el('p', { className: 'err' }, 'Enter a positive amount and tenure.'));
  const base = LoanLens.schedule(P, r, n), fast = LoanLens.schedule(P, r, n, x);
  out.append(el('div', { className: 'grid' }, stat('Monthly EMI', inr(base.emi)), stat('Total interest', inr(base.totalInterest)),
    stat('Interest saved', inr(base.totalInterest - fast.totalInterest)), stat('Months saved', String(base.rows.length - fast.rows.length))));
  draw(base.rows, fast.rows);
}
document.querySelectorAll('input').forEach((i) => i.addEventListener('input', run)); run();
