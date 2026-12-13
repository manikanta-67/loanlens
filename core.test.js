const test = require('node:test'), assert = require('node:assert');
const L = require('./core.js');
test('known EMI value', () => assert.ok(Math.abs(L.emi(1000000, 12, 120) - 14347.09) < 0.01));
test('loan fully repaid and extra payments save interest', () => {
  const a = L.schedule(500000, 9, 60), b = L.schedule(500000, 9, 60, 2000);
  assert.ok(Math.abs(a.rows.at(-1).bal) < 0.01);
  assert.ok(b.totalInterest < a.totalInterest && b.rows.length < a.rows.length);
});
test('zero interest', () => assert.equal(L.emi(1200, 0, 12), 100));
