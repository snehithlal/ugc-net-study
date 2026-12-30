// Number problems. Each make(pick) returns { q, ans, wrong[], sol } with fresh values.
// Answers are computed here, never typed by hand.
export const f = (x, d = 2) => { const a = Math.abs(x); if (a !== 0 && (a >= 1e5 || a < 1e-3)) { const e = Math.floor(Math.log10(a)); return `${+(x / 10 ** e).toFixed(2)} × 10<sup>${String(e).replace('-', '−')}</sup>`; } return String(+x.toFixed(d)).replace('-', '−'); };
export const u = (unit, d) => (x) => `${f(x, d)}${unit ? ' ' + unit : ''}`;
export const p10 = (e) => `10<sup>${e}</sup>`;
export const hex = (n, w = 4) => n.toString(16).toUpperCase().padStart(w, '0') + 'H';
export const VT = 0.026;


// Short form: num('E', { a: [1, 2], b: [3, 4] }, (v) => [question, value, unit, wrong values, solution], { n: 5, d: 2 })
// Return null to skip a set of values. Close wrong values are added if fewer than three are given.
export const num = (level, vars, fn, { n = 5, d = 2 } = {}) => ({ level, count: n, make(pick) {
  const v = Object.fromEntries(Object.entries(vars).map(([k, a]) => [k, pick(a)])), r = fn(v); if (!r) return null;
  const [q, x, unit, wrong, sol] = r, s = (y) => (typeof y === 'number' ? u(unit, d)(y) : String(y));
  const more = typeof x === 'number' ? (Number.isInteger(x) && x < 12 ? [x + 1, x + 2, Math.max(0, x - 1), x + 3] : [x * 2, x / 2, x * 4, x * 1.5]) : [];
  return { q, ans: s(x), wrong: [...wrong, ...more].map(s), sol: sol.replace(/@/g, `<b>${s(x)}</b>`) }; } });
