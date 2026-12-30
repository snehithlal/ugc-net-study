import { num, f, p10 } from './kit.mjs';
const sq = Math.sqrt, PI = Math.PI, g = (x) => f(x, 3);
export default {
  electrostatics: [
    num('E', { q: [1, 2, 5, 10], r: [0.1, 0.2, 0.5, 1, 3] }, ({ q, r }) => [`The electric field at ${r} m from a point charge of ${q} nC in air is`, 9 * q / r / r, 'V/m', [9 * q / r, 9 * q * r, 18 * q / r / r], `E = 9 × 10⁹ × Q/r².\n= 9 × ${q}/${f(r * r, 3)} = @.`]),
    num('E', { q: [1, 2, 5, 10], r: [0.1, 0.2, 0.5, 3] }, ({ q, r }) => [`The potential at ${r} m from a point charge of ${q} nC in air is`, 9 * q / r, 'V', [9 * q / r / r, 9 * q * r, 4.5 * q / r], `V = 9 × 10⁹ × Q/r = 9 × ${q}/${r} = @. (The field has r², the potential only r.)`]),
    num('M', { a: [1, 2, 3], b: [2, 3, 4], x: [1, 2], y: [1, 2, 3] }, ({ a, b, x, y }) => [`V = ${a === 1 ? '' : a}x²y + ${b}y volts. The size of E<sub>x</sub> at x = ${x}, y = ${y} is`, 2 * a * x * y, 'V/m', [a * x * x + b, a * x * x * y, 2 * a * x], `E<sub>x</sub> = −∂V/∂x = −${2 * a}xy.\nPut the values: ${2 * a} × ${x} × ${y} = @ in size. Its direction is −x.`]),
    num('M', { a: [100, 200, 400], d: [0.1, 0.5, 1, 2], e: [1, 2.2, 4, 5] }, ({ a, d, e }) => [`Two plates of ${a} cm² are ${d} mm apart, with ε<sub>r</sub> = ${e}. The capacitance is`, 8.854 * e * a * 0.1 / d, 'pF', [8.854 * e * d / a * 1000, 8.854 * a * 0.1 / d / e * (e === 1 ? 2 : 1), 8.854 * e * a / d], `C = ε₀ε<sub>r</sub>A/d.\nA = ${a} × 10<sup>−4</sup> m², d = ${d} × 10<sup>−3</sup> m.\nC = 8.854 × 10<sup>−12</sup> × ${e} × ${f(a * 0.1 / d)} = @.`], { d: 1 }),
    num('M', { a: [1, 2, 3], b: [1, 2, 4], c: [1, 3, 5], x: [1, 2], z: [1, 2] }, ({ a, b, c, x, z }) => [`A = ${a === 1 ? '' : a}x² x̂ + ${b === 1 ? '' : b}y ŷ + ${c === 1 ? '' : c}z² ẑ. Its divergence at x = ${x}, z = ${z} is`, 2 * a * x + b + 2 * c * z, '', [a * x * x + b + c * z * z, 2 * a * x + 2 * c * z, 2 * a + b + 2 * c], `∂/∂x: ${2 * a}x = ${2 * a * x}. ∂/∂y: ${b}. ∂/∂z: ${2 * c}z = ${2 * c * z}.\nAdd: @.`]),
  ],
  magnetostatics: [
    num('E', { i: [2, 5, 10, 20, 50], r: [1, 2, 5, 10] }, ({ i, r }) => [`A long wire carries ${i} A. The magnetic field H at ${r} cm from it is`, i / (2 * PI * r / 100), 'A/m', [i / (2 * r / 100), i / (4 * PI * r / 100) , i * 2 * PI * r / 100], `H = I/(2πr) = ${i}/(2π × ${r / 100}) = @.`], { d: 1 }),
    num('M', { n: [50, 100, 200, 500], a: [1, 2, 4, 6], t: [10, 20, 50] }, ({ n, a, t }) => [`The flux through a coil of ${n} turns changes by ${a} mWb in ${t} ms. The induced voltage is`, n * a / t, 'V', [a / t, n * a * t / 1000, n * t / a], `e = N Δφ/Δt = ${n} × ${a} mWb/${t} ms = @.`]),
    num('M', { b: [0.2, 0.5, 1, 1.5], l: [0.1, 0.5, 1], v: [2, 5, 10, 20] }, ({ b, l, v }) => [`A wire ${l} m long moves at ${v} m/s across a field of ${b} T. The voltage between its ends is`, b * l * v, 'V', [b * v / l, b * l / v, b * v + l], `e = Blv = ${b} × ${l} × ${v} = @.`], { d: 3 }),
    num('M', { a: [1, 4, 9, 16], b: [1, 4, 9, 25], k: [0.2, 0.5, 0.6, 0.8] }, ({ a, b, k }) => a === b ? null : [`Two coils of ${a} mH and ${b} mH have a coupling coefficient of ${k}. Their mutual inductance is`, k * sq(a * b), 'mH', [sq(a * b), k * (a + b), k * a * b], `M = k√(L₁L₂) = ${k} × √${a * b} = ${k} × ${sq(a * b)} = @.`]),
  ],
};
