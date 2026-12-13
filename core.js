'use strict';
(function (g) {
  /** EMI = P r (1+r)^n / ((1+r)^n - 1), r = monthly rate. */
  function emi(P, annualPct, n) {
    const r = annualPct / 1200;
    return r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }
  /** Month-by-month amortisation; `extra` is paid on top of EMI and shortens the loan. */
  function schedule(P, annualPct, n, extra = 0) {
    const r = annualPct / 1200, e = emi(P, annualPct, n);
    let bal = P, totalInterest = 0; const rows = [];
    for (let m = 1; bal > 0.005 && m <= n; m++) {
      const interest = bal * r, principal = Math.min(bal, e - interest + extra);
      bal -= principal; totalInterest += interest;
      rows.push({ m, interest, principal, bal: Math.max(bal, 0) });
    }
    return { emi: e, rows, totalInterest };
  }
  const api = { emi, schedule };
  if (typeof module === 'object') module.exports = api; else g.LoanLens = api;
})(this);
