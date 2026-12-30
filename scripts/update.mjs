// npm run update
// 1. Tests every study link and paper link.  2. Looks for new Electronic Science papers, keys and syllabus files.
// It changes no lessons. It writes update-report.md and remembers what it has seen in content/electronic-science/watch.json.
import fs from 'node:fs';
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const papers = read('content/electronic-science/papers.json', []), links = read('content/electronic-science/links.json', {}), seen = read('content/electronic-science/watch.json', null);
const UA = { 'user-agent': 'Mozilla/5.0 (study-site link checker)' };
const get = (u, o = {}) => fetch(u, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(20000), ...o });
const all = [...Object.entries(links).flatMap(([t, l]) => l.map((x) => ({ where: t, ...x }))), ...papers.map((p) => ({ where: 'paper ' + p.id, title: p.title, url: p.url }))];

async function test(l) {
  try {
    const yt = /youtube\.com\/watch/.test(l.url); // YouTube says "200" even for deleted videos, so ask its oEmbed service
    const r = await get(yt ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(l.url) : l.url); await r.body?.cancel();
    if (r.ok) return null;
    return { ...l, why: [401, 403, 429].includes(r.status) ? `blocked our check (${r.status}), open it by hand` : `error ${r.status}` };
  } catch (e) { return { ...l, why: 'no reply: ' + (e.cause?.code || e.name) }; }
}
const problems = []; for (let i = 0; i < all.length; i += 8) problems.push(...(await Promise.all(all.slice(i, i + 8).map(test))).filter(Boolean));

const WATCH = ['https://ugcnet.nta.nic.in/archive/', 'https://ugcnetonline.in/previous_question_papers.php', 'https://ugcnetonline.in/syllabus-new.php', 'https://www.adda247.com/teaching-jobs-exam/ugc-net-previous-year-question-papers/'];
const now = {}, failed = [];
for (const w of WATCH) try {
  const r = await get(w); if (!r.ok) throw new Error('error ' + r.status); const h = await r.text(); now[w] = [];
  for (const m of h.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) { const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); let u; try { u = new URL(m[1], w).href; } catch { continue; }
    if (/electronic[\s_%20+-]*science|\b88[-_ ]|syllabus|final answer key/i.test(text + ' ' + decodeURI(m[1].replace(/%(?![0-9a-f]{2})/gi, '%25')))) now[w].push(u); }
  now[w] = [...new Set(now[w])].sort();
} catch (e) { failed.push(`${w}: ${e.cause?.code || e.message}`); if (seen?.[w]) now[w] = seen[w]; }
const fresh = seen ? Object.entries(now).flatMap(([w, l]) => l.filter((u) => !(seen[w] || []).includes(u)).map((u) => `${u}\n  found on ${w}`)) : [];
fs.writeFileSync('content/electronic-science/watch.json', JSON.stringify(now, null, 1) + '\n');
const list = (a) => (a.length ? a.map((x) => '- ' + x).join('\n') : 'None.');
const out = `# Update report, ${new Date().toISOString().slice(0, 10)}

## New papers, keys or syllabus files
${seen ? list(fresh) : 'First run: saved what is there now. Later runs will list only what is new.'}

## Links that need attention (${problems.length} of ${all.length})
${list(problems.map((p) => `${p.where}: ${p.title}, ${p.why}\n  ${p.url}`))}

## Pages we could not read
${list(failed)}
`;
fs.writeFileSync('update-report.md', out); console.log(out);
