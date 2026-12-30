// Resistor colour code: each unit number is drawn as the bands every electronics student knows.
export const BANDS = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
export function unitMark(u) {
  const c = u.paper === 1 ? ['gold'] : [...String(u.no)].map((d) => BANDS[+d]);
  return `<span class="mark" aria-hidden="true">${c.map((x) => `<i class="b-${x}"></i>`).join('')}</span>`;
}
