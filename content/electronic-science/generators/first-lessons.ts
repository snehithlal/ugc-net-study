// Number problems for the first lessons that were written, from several units.
import { f, u, p10, hex, VT, type ProblemSet } from './kit.ts';

export const problems: ProblemSet = {
  'pn-junction': [
    {
      level: 'M',
      make(pick) {
        const a = pick([15, 16, 17, 18]),
          d = pick([14, 15, 16, 17]),
          ni = 1.5e10,
          k = 10 ** (a + d) / ni ** 2,
          v = VT * Math.log(k),
          s = u('V', 3);
        return {
          q: `A silicon junction has N<sub>A</sub> = ${p10(a)} cm⁻³ and N<sub>D</sub> = ${p10(d)} cm⁻³. With n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm⁻³ and V<sub>T</sub> = 26 mV, the built-in potential is about`,
          ans: s(v),
          wrong: [s(VT * Math.log10(k)), s((VT * Math.log(10 ** (a + d) / ni)) / 1), s(v / 2)],
          sol: `V<sub>bi</sub> = V<sub>T</sub> ln(N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub>²).\nN<sub>A</sub>N<sub>D</sub>/n<sub>i</sub>² = ${p10(a + d)} ÷ 2.25 × 10<sup>20</sup> = ${f(k)}.\nIts natural log is ${f(Math.log(k))}.\n0.026 × ${f(Math.log(k))} = <b>${s(v)}</b>. Use ln, not log₁₀.`,
        };
      },
    },
    {
      level: 'E',
      make(pick) {
        const i = pick([0.5, 1, 2, 4, 5, 6.5, 10, 13]),
          n = pick([1, 2]),
          r = (n * 26) / i,
          s = u('Ω');
        return {
          q: `Find the dynamic resistance of a diode carrying ${i} mA, if η = ${n} and V<sub>T</sub> = 26 mV.`,
          ans: s(r),
          wrong: [s(r * 2), s(700 / i), s(r / 2), s(i / (n * 26))],
          sol: `r<sub>d</sub> = ηV<sub>T</sub>/I = ${n} × 26 mV ÷ ${i} mA = <b>${s(r)}</b>.\nIt gets smaller as the current rises.`,
        };
      },
    },
    {
      level: 'M',
      make(pick) {
        const i0 = pick([1, 2, 5, 10]),
          dt = pick([20, 30, 40, 50]),
          v = i0 * 2 ** (dt / 10),
          s = u('nA');
        return {
          q: `The reverse saturation current of a diode is ${i0} nA at 25 °C. If it doubles for every 10 °C rise, its value at ${25 + dt} °C is`,
          ans: s(v),
          wrong: [s(((i0 * dt) / 10) * 2), s(i0 * (1 + dt / 10)), s(v / 2), s(v * 2)],
          sol: `The rise is ${dt} °C, which is ${dt / 10} steps of 10 °C.\nI = ${i0} × 2<sup>${dt / 10}</sup> = <b>${s(v)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      make(pick) {
        const c = pick([20, 30, 40, 60, 100]),
          vbi = 0.8,
          vr = pick([2.4, 4, 6.4, 12]),
          r = Math.sqrt(1 + vr / vbi),
          s = u('pF');
        return {
          q: `An abrupt junction has a zero-bias capacitance of ${c} pF and V<sub>bi</sub> = 0.8 V. Its capacitance at a reverse bias of ${vr} V is`,
          ans: s(c / r),
          wrong: [s(c / r ** 2), s(c * r), s(c / Math.sqrt(vr / vbi)), s(c / Math.cbrt(1 + vr / vbi))],
          sol: `C = C<sub>0</sub>/√(1 + V<sub>R</sub>/V<sub>bi</sub>).\n1 + ${vr}/0.8 = ${f(1 + vr / vbi)}, and its square root is ${f(r)}.\n${c} ÷ ${f(r)} = <b>${s(c / r)}</b>.`,
        };
      },
    },
  ],
  'mos-inverter': [
    {
      level: 'M',
      count: 6,
      make(pick) {
        const b = pick([0.5, 1, 2, 4]),
          vt = pick([0.5, 1, 1.5]),
          vg = pick([2.5, 3, 3.5, 4]),
          vd = pick([5, 6, 8]),
          o = vg - vt,
          i = (b / 2) * o * o,
          s = u('mA', 3);
        return {
          q: `An nMOS has β = μ<sub>n</sub>C<sub>ox</sub>W/L = ${b} mA/V² and V<sub>T</sub> = ${vt} V. Find I<sub>D</sub> for V<sub>GS</sub> = ${vg} V and V<sub>DS</sub> = ${vd} V.`,
          ans: s(i),
          wrong: [
            s(2 * i),
            s((b / 2) * vg * vg),
            s(b * o),
            s(b * (o * vd - (vd * vd) / 2) > 0 ? b * (o * vd - (vd * vd) / 2) : i / 2),
          ],
          sol: `Overdrive = ${vg} − ${vt} = ${f(o)} V.\nV<sub>DS</sub> = ${vd} V is larger, so the device is in saturation.\nI<sub>D</sub> = (${b}/2) × ${f(o)}² = <b>${s(i)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const b = pick([1, 2, 4]),
          vt = 1,
          vg = pick([4, 5, 6]),
          vd = pick([0.5, 1, 2]),
          o = vg - vt;
        if (vd >= o) return null;
        const i = b * (o * vd - (vd * vd) / 2),
          s = u('mA', 3);
        return {
          q: `An nMOS has β = ${b} mA/V² and V<sub>T</sub> = 1 V. Find I<sub>D</sub> for V<sub>GS</sub> = ${vg} V and V<sub>DS</sub> = ${vd} V.`,
          ans: s(i),
          wrong: [s((b / 2) * o * o), s(b * o * vd), s(b * (o * vd - vd * vd))],
          sol: `Overdrive = ${o} V. V<sub>DS</sub> = ${vd} V is smaller, so the device is in the triode region.\nI<sub>D</sub> = β[(V<sub>GS</sub> − V<sub>T</sub>)V<sub>DS</sub> − V<sub>DS</sub>²/2] = ${b}[${f(o * vd)} − ${f((vd * vd) / 2, 3)}] = <b>${s(i)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const c = pick([10, 20, 50, 100]),
          v = pick([1, 1.2, 1.8, 3.3, 5]),
          g = pick([10, 50, 100, 200]),
          w = c * 1e-15 * v * v * g * 1e6 * 1e6,
          s = u('µW', 3);
        return {
          q: `A CMOS inverter drives ${c} fF at ${g} MHz from a ${v} V supply, switching every cycle (α = 1). Its dynamic power is`,
          ans: s(w),
          wrong: [s(w / v), s(w / 2), s(w * 2), s(w * v)],
          sol: `P = αCV²f = ${c} × 10<sup>−15</sup> × ${v}² × ${g} × 10<sup>6</sup> = <b>${s(w)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const t = pick([5, 10, 20, 25, 40, 50]),
          c = ((3.9 * 8.85e-14) / (t * 1e-7)) * 1e9,
          s = u('nF/cm²', 1);
        return {
          q: `The gate oxide of a MOSFET is ${t} nm thick. With ε<sub>ox</sub> = 3.9 × 8.85 × 10<sup>−14</sup> F/cm, C<sub>ox</sub> is about`,
          ans: s(c),
          wrong: [s(c / 3.9), s(c / 2), s(c * 10), s(c * 2)],
          sol: `C<sub>ox</sub> = ε<sub>ox</sub>/t<sub>ox</sub> = 3.45 × 10<sup>−13</sup> ÷ (${t} × 10<sup>−7</sup> cm) = <b>${s(c)}</b>.\nRemember that 1 nm = 10<sup>−7</sup> cm.`,
        };
      },
    },
  ],
  'network-theorems': [
    {
      level: 'E',
      count: 6,
      make(pick) {
        const v = pick([10, 12, 20, 24, 30]),
          a = pick([2, 3, 4, 6]),
          b = pick([2, 3, 6, 12]),
          x = (v * b) / (a + b),
          s = u('V');
        return {
          q: `A ${v} V source feeds ${a} Ω in series, then ${b} Ω to ground. The Thevenin voltage across the ${b} Ω resistor is`,
          ans: s(x),
          wrong: [s((v * a) / (a + b)), s(v), s(v / (a + b)), s(v / 2), s(x / 2)],
          sol: `Voltage divider: ${v} × ${b}/(${a} + ${b}) = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const a = pick([3, 4, 6, 12, 20]),
          b = pick([5, 6, 12, 30]),
          r = (a * b) / (a + b),
          s = u('Ω');
        return {
          q: `A voltage source feeds ${a} Ω in series, then ${b} Ω to ground. The Thevenin resistance seen across the ${b} Ω resistor is`,
          ans: s(r),
          wrong: [s(a + b), s(a), s(b), s(Math.abs(b - a) || a * 2)],
          sol: `Short the voltage source. The two resistors are now in parallel.\nR<sub>TH</sub> = ${a} × ${b}/(${a} + ${b}) = <b>${s(r)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const v = pick([6, 8, 10, 12, 20, 40]),
          r = pick([2, 4, 5, 8, 10]),
          p = (v * v) / 4 / r,
          s = u('W');
        return {
          q: `A network has V<sub>TH</sub> = ${v} V and R<sub>TH</sub> = ${r} Ω. The largest power it can give to a load is`,
          ans: s(p),
          wrong: [s(4 * p), s(2 * p), s(p / 2), s(v / r)],
          sol: `Choose R<sub>L</sub> = ${r} Ω.\nP = V²/(4R) = ${v * v}/${4 * r} = <b>${s(p)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const a = pick([6, 12, 18, 24]),
          b = pick([6, 8, 10, 20]),
          r1 = pick([2, 3, 4]),
          r2 = pick([2, 4, 6]),
          r3 = pick([2, 3, 6, 12]);
        const g = 1 / r1 + 1 / r2 + 1 / r3,
          x = (a / r1 + b / r2) / g,
          s = u('V');
        return {
          q: `A node is joined to a ${a} V source through ${r1} Ω, to a ${b} V source through ${r2} Ω and to ground through ${r3} Ω. The node voltage is`,
          ans: s(x),
          wrong: [
            s((a + b) / 2),
            s(a / r1 / g),
            s(b / r2 / g),
            s((a / r1 - b / r2) / g),
            s((a / r1 + b / r2) / (1 / r1 + 1 / r2)),
          ],
          sol: `Millman: V = (${a}/${r1} + ${b}/${r2}) ÷ (1/${r1} + 1/${r2} + 1/${r3}) = ${f(a / r1 + b / r2, 3)} ÷ ${f(g, 3)} = <b>${s(x)}</b>.`,
        };
      },
    },
  ],
  'op-amps': [
    {
      level: 'E',
      count: 5,
      make(pick) {
        const r1 = pick([1, 2, 5, 10]),
          k = pick([4, 5, 10, 20]),
          v = pick([0.1, 0.2, 0.3, 0.5]),
          s = u('V');
        return {
          q: `An inverting amplifier has R<sub>1</sub> = ${r1} kΩ and R<sub>f</sub> = ${r1 * k} kΩ. For an input of ${v} V, the output is (±15 V supply)`,
          ans: s(-k * v),
          wrong: [s(k * v), s((1 + k) * v), s(-(1 + k) * v), s(-v / k)],
          sol: `Gain = −R<sub>f</sub>/R<sub>1</sub> = −${k}.\n−${k} × ${v} = <b>${s(-k * v)}</b>. This is inside the supply limits.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const r1 = pick([1, 2, 5, 10]),
          k = pick([3, 4, 9, 14, 19]),
          v = pick([0.1, 0.2, 0.5]),
          s = u('V');
        return {
          q: `A non-inverting amplifier has R<sub>1</sub> = ${r1} kΩ (to ground) and R<sub>f</sub> = ${r1 * k} kΩ. For an input of ${v} V, the output is (±15 V supply)`,
          ans: s((1 + k) * v),
          wrong: [s(k * v), s(-k * v), s(-(1 + k) * v), s(v)],
          sol: `Gain = 1 + R<sub>f</sub>/R<sub>1</sub> = 1 + ${k} = ${k + 1}.\n${k + 1} × ${v} = <b>${s((1 + k) * v)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const sr = pick([0.5, 1, 5, 10, 13]),
          v = pick([1, 2, 5, 10]),
          x = (sr * 1e6) / (2 * Math.PI * v) / 1000,
          s = u('kHz', 1);
        return {
          q: `An op-amp has a slew rate of ${sr} V/µs. The highest frequency for an undistorted sine output of ${v} V peak is about`,
          ans: s(x),
          wrong: [s(x * 2 * Math.PI), s(x / 2), s(x * 2), s(x * v * 1.5)],
          sol: `f = SR/(2πV<sub>p</sub>) = ${sr} × 10<sup>6</sup> ÷ (2π × ${v}) = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const e1 = pick([2, 3, 4, 5]),
          c = pick([0.01, 0.1, 1]),
          r = 20 * Math.log10(10 ** e1 / c),
          s = u('dB', 0);
        return {
          q: `An amplifier has a differential gain of ${p10(e1)} and a common-mode gain of ${c}. Its CMRR is`,
          ans: s(r),
          wrong: [s(r / 2), s(20 * e1 - 20 * Math.abs(Math.log10(c)) - 10), s(r + 20), s(r - 20)],
          sol: `CMRR = 20 log<sub>10</sub>(A<sub>d</sub>/A<sub>cm</sub>) = 20 log<sub>10</sub>(${p10(e1 - Math.log10(c))}) = <b>${s(r)}</b>.`,
        };
      },
    },
  ],
  'flip-flops-counters': [
    {
      level: 'E',
      count: 6,
      make(pick) {
        const n = pick([5, 6, 7, 9, 10, 12, 20, 24, 30, 60, 100]),
          k = Math.ceil(Math.log2(n));
        return {
          q: `The smallest number of flip-flops needed for a mod-${n} binary counter is`,
          ans: k,
          wrong: [k + 1, k - 1, n, k + 2],
          sol: `Find the smallest n with 2<sup>n</sup> ≥ ${n}.\n2<sup>${k - 1}</sup> = ${2 ** (k - 1)} is too small and 2<sup>${k}</sup> = ${2 ** k} is enough. Answer: <b>${k}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const n = pick([3, 4, 5, 8]),
          t = pick([10, 20, 25, 50]),
          x = 1000 / (n * t),
          s = u('MHz');
        return {
          q: `A ${n}-bit ripple counter uses flip-flops with a delay of ${t} ns each. Its highest clock frequency is about`,
          ans: s(x),
          wrong: [s(1000 / t), s(1000 / (2 ** n * t)), s(x * 2), s(x / 2)],
          sol: `Delays add: ${n} × ${t} = ${n * t} ns.\nf = 1/${n * t} ns = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const m = pick([4, 5, 8, 10, 12, 16]),
          c = pick([1, 2, 4, 8, 10]),
          x = (c * 1000) / m,
          s = u('kHz');
        return {
          q: `A ${c} MHz clock drives a mod-${m} counter. The output frequency of the last stage is`,
          ans: s(x),
          wrong: [s(x * 2), s(x / 2), s(c * m * 1000), s((c * 1000) / 2 ** m)],
          sol: `A mod-N counter divides by N: ${c * 1000} kHz ÷ ${m} = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const n = pick([4, 5, 6, 8]),
          start = pick([0, 3, 5, 9, 11]),
          p = pick([20, 37, 50, 75, 100, 135]),
          M = 2 ** n;
        if (start >= M) return null;
        const a = (start + p) % M;
        return {
          q: `A ${n}-bit up counter shows ${start} (decimal). What does it show after ${p} clock pulses?`,
          ans: a,
          wrong: [(a + 1) % M, (a + M - 1) % M, p % M, (a + 2) % M],
          sol: `It repeats every 2<sup>${n}</sup> = ${M} pulses.\n(${start} + ${p}) = ${start + p}. The remainder after dividing by ${M} is <b>${a}</b>.`,
        };
      },
    },
  ],
  '8086-architecture': [
    {
      level: 'E',
      count: 7,
      make(pick) {
        const s = pick([0x1000, 0x1234, 0x2000, 0x2a50, 0x3500, 0x4b00, 0x7ff0]),
          o = pick([0x0022, 0x0100, 0x0345, 0x1234, 0x2f10, 0xffff]),
          a = s * 16 + o;
        if (a > 0xfffff) return null;
        return {
          q: `CS = ${hex(s)} and IP = ${hex(o)}. The physical address of the next instruction is`,
          ans: hex(a, 5),
          wrong: [hex(s + o, 5), hex(s * 10 + o, 5), hex(a + 0x10, 5), hex((o * 16 + s) & 0xfffff, 5)],
          sol: `Add a zero to the segment: ${hex(s * 16, 5)}.\n${hex(s * 16, 5)} + ${hex(o)} = <b>${hex(a, 5)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const d = pick([0x1000, 0x2000, 0x3400]),
          b = pick([0x0100, 0x0200, 0x1000]),
          i = pick([0x0030, 0x0045, 0x0200]),
          n = pick([0x04, 0x10, 0x20]),
          a = d * 16 + b + i + n;
        return {
          q: `For <code>MOV AX, [BX+SI+${hex(n, 2)}]</code> with DS = ${hex(d)}, BX = ${hex(b)} and SI = ${hex(i)}, the memory address is`,
          ans: hex(a, 5),
          wrong: [hex(a - n, 5), hex(a - i, 5), hex(d + b + i + n, 5), hex(a + n, 5)],
          sol: `Offset = ${hex(b)} + ${hex(i)} + ${hex(n, 2)} = ${hex(b + i + n)}.\nBX uses DS: ${hex(d * 16, 5)} + ${hex(b + i + n)} = <b>${hex(a, 5)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const s = pick([0x1000, 0x2500, 0x4000, 0x5a00, 0x8000, 0xa120]),
          a = s * 16 + 0xffff;
        return {
          q: `A segment register holds ${hex(s)}. The last address of this 64 KB segment is`,
          ans: hex(a, 5),
          wrong: [hex(a + 1, 5), hex(s * 16 + 0xfff, 5), hex(s + 0xffff, 5), hex(s * 16, 5)],
          sol: `Start = ${hex(s * 16, 5)}. The largest offset is FFFFH.\n${hex(s * 16, 5)} + FFFFH = <b>${hex(a, 5)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const d = pick([0x2000, 0x3000, 0x1800]),
          o = pick([0x0450, 0x1230, 0x0abc, 0x2008]),
          a = d * 16 + o;
        return {
          q: `A byte is at physical address ${hex(a, 5)} and DS = ${hex(d)}. Its offset is`,
          ans: hex(o),
          wrong: [hex(o + 0x10), hex((a - d) & 0xffff), hex(o >> 4), hex(o + 0x100)],
          sol: `Offset = physical address − segment × 10H = ${hex(a, 5)} − ${hex(d * 16, 5)} = <b>${hex(o)}</b>.`,
        };
      },
    },
  ],
  'transmission-lines': [
    {
      level: 'E',
      count: 5,
      make(pick) {
        const z = pick([50, 75, 100]),
          k = pick([0.25, 0.5, 1.5, 2, 3, 4]),
          l = z * k,
          g = (l - z) / (l + z),
          s = u('', 3);
        return {
          q: `A ${z} Ω line ends in a ${f(l)} Ω resistor. The voltage reflection coefficient is`,
          ans: s(g),
          wrong: [s(-g), s(1 - Math.abs(g)), s(g * g), s(l / z)],
          sol: `Γ = (Z<sub>L</sub> − Z<sub>0</sub>)/(Z<sub>L</sub> + Z<sub>0</sub>) = (${f(l)} − ${z})/(${f(l)} + ${z}) = <b>${s(g)}</b>.\nThe sign is ${g < 0 ? 'negative because the load is smaller than' : 'positive because the load is larger than'} Z<sub>0</sub>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const g = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]),
          S = (1 + g) / (1 - g),
          s = u('');
        return {
          q: `The magnitude of the reflection coefficient on a line is ${g}. The VSWR is`,
          ans: s(S),
          wrong: [s(1 / S), s(1 + g), s(1 / (1 - g)), s(S * S)],
          sol: `S = (1 + |Γ|)/(1 − |Γ|) = ${f(1 + g)}/${f(1 - g)} = <b>${s(S)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const a = pick([50, 75, 100, 200]),
          b = pick([12.5, 25, 100, 200, 300, 450]);
        if (a === b) return null;
        const z = Math.sqrt(a * b),
          s = u('Ω', 1);
        return {
          q: `A quarter-wave line matches a ${b} Ω load to a ${a} Ω line. Its characteristic impedance must be`,
          ans: s(z),
          wrong: [s((a + b) / 2), s((a * b) / (a + b)), s(Math.abs(a - b)), s((a * a) / b)],
          sol: `Z = √(${a} × ${b}) = √${f(a * b)} = <b>${s(z)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const S = pick([1.5, 2, 3, 4, 5, 9]),
          g = (S - 1) / (S + 1),
          s = u('%', 1);
        return {
          q: `The VSWR on a line is ${S}. What part of the incident power is reflected?`,
          ans: s(g * g * 100),
          wrong: [s(g * 100), s((1 - g * g) * 100), s(100 / S), s(g * 50)],
          sol: `|Γ| = (S − 1)/(S + 1) = ${f(g, 3)}.\nPower uses the square: |Γ|² = ${f(g * g, 3)} = <b>${s(g * g * 100)}</b>.`,
        };
      },
    },
  ],
  'am-fm': [
    {
      level: 'E',
      count: 5,
      make(pick) {
        const pc = pick([50, 100, 200, 400, 500]),
          m = pick([0.4, 0.5, 0.6, 0.8, 1]),
          x = pc * (1 + (m * m) / 2),
          s = u('W');
        return {
          q: `An AM transmitter has a carrier power of ${pc} W and a modulation index of ${m}. The total power is`,
          ans: s(x),
          wrong: [s(pc * (1 + m * m)), s(pc * (1 + m / 2)), s((pc * m * m) / 2), s(pc * (1 + m))],
          sol: `P = P<sub>c</sub>(1 + m²/2) = ${pc}(1 + ${f((m * m) / 2, 3)}) = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const d = pick([25, 50, 60, 75]),
          m = pick([3, 5, 10, 15]),
          x = 2 * (d + m),
          s = u('kHz');
        return {
          q: `An FM signal has a deviation of ${d} kHz and a message frequency of ${m} kHz. Its bandwidth by Carson's rule is`,
          ans: s(x),
          wrong: [s(2 * d), s(2 * m), s(d + m), s(2 * d + m)],
          sol: `BW = 2(Δf + f<sub>m</sub>) = 2(${d} + ${m}) = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const a = pick([10, 12, 15, 18, 20]),
          b = pick([2, 3, 4, 5, 6]),
          m = (a - b) / (a + b),
          s = u('', 3);
        return {
          q: `The envelope of an AM wave varies between ${a} V and ${b} V. The modulation index is`,
          ans: s(m),
          wrong: [s(b / a), s((a - b) / a), s((a + b) / (2 * a)), s(m / 2)],
          sol: `m = (${a} − ${b})/(${a} + ${b}) = ${a - b}/${a + b} = <b>${s(m)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const a = pick([0.3, 0.4, 0.5, 0.6]),
          b = pick([0.2, 0.3, 0.4, 0.8]);
        const m = Math.hypot(a, b);
        if (m > 1 || a === b) return null;
        const s = u('', 3);
        return {
          q: `One carrier is amplitude modulated by two sine waves with indices ${a} and ${b}. The total modulation index is`,
          ans: s(m),
          wrong: [s(a + b), s((a + b) / 2), s(a * b), s(m * m)],
          sol: `m = √(${a}² + ${b}²) = √${f(m * m, 3)} = <b>${s(m)}</b>. Sideband powers add, so squares add.`,
        };
      },
    },
  ],
  'control-stability': [
    {
      level: 'M',
      count: 7,
      make(pick) {
        const a = pick([1, 2, 3, 4, 5]),
          b = pick([2, 3, 4, 6, 8, 10]);
        if (a >= b) return null;
        const k = (a + b) * a * b,
          s = (x: number) => `0 &lt; K &lt; ${x}`;
        return {
          q: `A unity feedback system has G(s) = K/[s(s + ${a})(s + ${b})]. It is stable for`,
          ans: s(k),
          wrong: [s(a * b), s(a + b), s(k * 2), s(a * b * 2)],
          sol: `Characteristic equation: s³ + ${a + b}s² + ${a * b}s + K = 0.\nInner product &gt; outer product: ${a + b} × ${a * b} &gt; K.\nAlso K &gt; 0, so <b>${s(k)}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const a = pick([1, 2, 3, 4]),
          b = pick([2, 3, 4, 5, 8]);
        if (a > b) return null;
        const w = Math.sqrt(a * b),
          s = u('rad/s');
        return {
          q: `A unity feedback system has G(s) = K/[s(s + ${a})(s + ${b})]. When K is at its limit, it oscillates at`,
          ans: s(w),
          wrong: [s(a * b), s(a + b), s(Math.sqrt(a + b)), s((a + b) * a * b), s(w / 2)],
          sol: `At the limit K = ${(a + b) * a * b}.\nThe s² row gives ${a + b}s² + ${(a + b) * a * b} = 0, so ω² = ${a * b}.\nω = <b>${s(w)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const k = pick([10, 20, 40, 50, 100]),
          a = pick([2, 4, 5, 8, 10]),
          e = a / k,
          s = u('', 3);
        return {
          q: `A stable unity feedback system has G(s) = ${k}/[s(s + ${a})]. Its steady-state error to a unit ramp is`,
          ans: s(e),
          wrong: [s(1 / k), s(k / a), s(1 / (1 + k / a)), '0'],
          sol: `K<sub>v</sub> = lim sG(s) = ${k}/${a} = ${f(k / a)}.\nError = 1/K<sub>v</sub> = <b>${s(e)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const a = pick([1, 2, 3]),
          b = pick([1, 2, 4]),
          c = pick([4, 6, 8, 10, 20]);
        const x = (a * b - c) / a;
        if (x === 0) return null;
        const n = x < 0 ? 2 : 0;
        return {
          q: `How many roots of s³ + ${a}s² + ${b}s + ${c} = 0 are in the right half plane?`,
          ans: n,
          wrong: [0, 1, 2, 3],
          sol: `First column: 1, ${a}, (${a}×${b} − ${c})/${a} = ${f(x)}, ${c}.\nSign changes: ${n}. So <b>${n}</b> roots are on the right.`,
        };
      },
    },
  ],
  'transducers-bridges': [
    {
      level: 'E',
      count: 5,
      make(pick) {
        const r = pick([120, 350, 1000]),
          g = pick([2, 2.1, 2.5]),
          e = pick([200, 400, 500, 1000]),
          x = r * g * e * 1e-6,
          s = u('Ω', 3);
        return {
          q: `A ${r} Ω strain gauge with gauge factor ${g} feels a strain of ${e} microstrain. Its resistance changes by`,
          ans: s(x),
          wrong: [s(x / g), s(x * 10), s(x / 2), s(x * 1.5)],
          sol: `ΔR = G<sub>f</sub> × strain × R = ${g} × ${e} × 10<sup>−6</sup> × ${r} = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const a = pick([10, 100, 200]),
          b = pick([50, 150, 250, 400]),
          c = pick([20, 35, 60, 80]),
          x = (c * b) / a,
          s = u('Ω');
        return {
          q: `A bridge with R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub> balances at R<sub>1</sub> = ${a} Ω, R<sub>2</sub> = ${b} Ω and R<sub>3</sub> = ${c} Ω. R<sub>4</sub> is`,
          ans: s(x),
          wrong: [s((a * c) / b), s((a * b) / c), s(c + b - a), s(x * 2)],
          sol: `R<sub>4</sub> = R<sub>3</sub>R<sub>2</sub>/R<sub>1</sub> = ${c} × ${b}/${a} = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const e = pick([5, 10, 12]),
          g = 2,
          st = pick([200, 500, 800, 1000]),
          [nm, n] = pick([
            ['one active gauge', 4],
            ['two active gauges (half bridge)', 2],
            ['four active gauges (full bridge)', 1],
          ]),
          x = ((e * g * st * 1e-6) / n) * 1000,
          s = u('mV');
        return {
          q: `A bridge with ${nm} has a ${e} V supply, gauge factor 2 and ${st} microstrain. Its output is about`,
          ans: s(x),
          wrong: [s(x * 2), s(x / 2), s(x * 4), s(x / 4)],
          sol: `Output = (E/${n}) × G<sub>f</sub> × strain = ${f(e / n)} × 2 × ${st} × 10<sup>−6</sup> = <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const T = pick([20, 40, 60, 80, 100, 150, 200]),
          r = 100 * (1 + 0.00385 * T),
          s = u('Ω');
        return {
          q: `A Pt100 sensor has α = 0.00385 per °C. Its resistance at ${T} °C is`,
          ans: s(r),
          wrong: [s(100 + T), s(0.385 * T), s(100 / (1 + 0.00385 * T)), s(100 * (1 + (0.0385 * T) / 5))],
          sol: `R = 100(1 + 0.00385 × ${T}) = <b>${s(r)}</b>.`,
        };
      },
    },
  ],
  'maths-reasoning': [
    {
      level: 'E',
      count: 5,
      make(pick) {
        const a = pick([10, 20, 25, 30, 40]),
          d = pick([10, 20, 25, 30]),
          x = a - d - (a * d) / 100,
          s = (v: number) =>
            v === 0 ? 'no change' : `${f(Math.abs(v))}% ${v > 0 ? 'increase' : 'decrease'}`;
        return {
          q: `A price goes up by ${a}% and then down by ${d}%. The overall change is`,
          ans: s(x),
          wrong: [s(a - d), s(a + d), s(x + (a * d) / 50), s(-(a + d) / 2)],
          sol: `a + b + ab/100 = ${a} − ${d} − ${f((a * d) / 100)} = ${f(x)}, that is <b>${s(x)}</b>.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const a = pick([30, 40, 60]),
          b = pick([20, 50, 60, 90, 120]);
        if (a === b) return null;
        const x = (2 * a * b) / (a + b),
          s = u('km/h', 1);
        return {
          q: `A car goes at ${a} km/h and returns the same way at ${b} km/h. Its average speed is`,
          ans: s(x),
          wrong: [s((a + b) / 2), s(Math.sqrt(a * b)), s(x / 2), s((a * b) / (a + b) + 5)],
          sol: `2xy/(x + y) = 2 × ${a} × ${b}/${a + b} = <b>${s(x)}</b>. The simple average is wrong here.`,
        };
      },
    },
    {
      level: 'M',
      count: 5,
      make(pick) {
        const [a, b] = pick([
            [10, 15],
            [12, 6],
            [20, 30],
            [12, 24],
            [6, 3],
            [10, 40],
            [15, 30],
            [18, 9],
          ]),
          x = (a * b) / (a + b),
          s = u('days');
        return {
          q: `A finishes a job in ${a} days and B in ${b} days. Working together they need`,
          ans: s(x),
          wrong: [s((a + b) / 2), s(a + b), s(Math.abs(a - b)), s(x + 1)],
          sol: `ab/(a + b) = ${a * b}/${a + b} = <b>${s(x)}</b>. It must be less than either one alone.`,
        };
      },
    },
    {
      level: 'E',
      count: 5,
      make(pick) {
        const n = pick([4, 5, 6, 9]),
          a = pick([20, 24, 30, 35]),
          k = pick([1, 2, 3]),
          x = (n + 1) * (a + k) - n * a;
        return {
          q: `The average of ${n} numbers is ${a}. After one more number is added, the average becomes ${a + k}. The new number is`,
          ans: x,
          wrong: [a + k, a + n, x + n, x - k],
          sol: `New total = ${n + 1} × ${a + k} = ${(n + 1) * (a + k)}. Old total = ${n * a}.\nDifference = <b>${x}</b>.`,
        };
      },
    },
    {
      level: 'H',
      count: 5,
      make(pick) {
        const h = pick([1, 2, 3, 4, 5, 7, 8, 9, 10]),
          m = pick([10, 20, 25, 40, 50]);
        let x = Math.abs(30 * h - 5.5 * m);
        if (x > 180) x = 360 - x;
        const s = (v: number) => `${f(v, 1)}°`;
        return {
          q: `What is the smaller angle between the hands of a clock at ${h}:${m}?`,
          ans: s(x),
          wrong: [s(Math.abs(30 * h - 6 * m) % 180), s(x + 10), s(Math.abs(x - 15)), s(180 - x)],
          sol: `|30 × ${h} − 5.5 × ${m}| = ${f(Math.abs(30 * h - 5.5 * m), 1)}°.${Math.abs(30 * h - 5.5 * m) > 180 ? ' Subtract from 360.' : ''} Answer: <b>${s(x)}</b>.`,
        };
      },
    },
  ],
};
