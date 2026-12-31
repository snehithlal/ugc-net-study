// npm run update
//   1. Tests every study link and paper link.
//   2. Looks for new Electronic Science papers, answer keys and syllabus files.
// It changes no lessons. It writes update-report.md, and remembers in watch.json what it has seen.
import fs from 'node:fs';

const FOLDER = 'content/electronic-science';
const WATCHED_PAGES = [
  'https://ugcnet.nta.nic.in/archive/',
  'https://ugcnetonline.in/previous_question_papers.php',
  'https://ugcnetonline.in/syllabus-new.php',
  'https://www.adda247.com/teaching-jobs-exam/ugc-net-previous-year-question-papers/',
];
const INTERESTING = /electronic[\s_%20+-]*science|\b88[-_ ]|syllabus|final answer key/i;
const AT_ONCE = 8;

interface Link {
  where: string;
  title: string;
  url: string;
}
type Seen = Record<string, string[]>;

const readJson = <T>(name: string, otherwise: T): T => {
  const file = `${FOLDER}/${name}`;
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : otherwise;
};
const get = (url: string) =>
  fetch(url, {
    headers: { 'user-agent': 'Mozilla/5.0 (study-site link checker)' },
    redirect: 'follow',
    signal: AbortSignal.timeout(20_000),
  });
const reason = (error: unknown) => {
  const { cause, message } = error as Error & { cause?: { code?: string } };
  return cause?.code || message;
};

function allLinks(): Link[] {
  const papers = readJson<{ id: string; title: string; url: string }[]>('papers.json', []);
  const links = readJson<Record<string, { title: string; url: string }[]>>('links.json', {});
  return [
    ...Object.entries(links).flatMap(([topic, list]) =>
      list.map(({ title, url }) => ({ where: topic, title, url })),
    ),
    ...papers.map(({ id, title, url }) => ({ where: `paper ${id}`, title, url })),
  ];
}

/** Null when the link works, otherwise what is wrong. */
async function testLink({ url }: Link): Promise<string | null> {
  // YouTube says "200" even for deleted videos, so ask its oEmbed service
  const isVideo = /youtube\.com\/watch/.test(url);
  const address = isVideo ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url;
  try {
    const response = await get(address);
    await response.body?.cancel();
    if (response.ok) return null;
    const isBlocked = [401, 403, 429].includes(response.status);
    return isBlocked ? `blocked our check (${response.status}), open it by hand` : `error ${response.status}`;
  } catch (error) {
    return `no reply: ${reason(error)}`;
  }
}

async function testLinks(links: Link[]): Promise<string[]> {
  const broken: string[] = [];
  for (let i = 0; i < links.length; i += AT_ONCE) {
    const group = links.slice(i, i + AT_ONCE);
    const results = await Promise.all(group.map(testLink));
    group.forEach((link, k) => {
      if (results[k]) broken.push(`${link.where}: ${link.title}, ${results[k]}\n  ${link.url}`);
    });
  }
  return broken;
}

/** The links on a page that look like a paper, a key or a syllabus for this subject. */
async function interestingLinks(page: string): Promise<string[]> {
  const response = await get(page);
  if (!response.ok) throw new Error(`error ${response.status}`);
  const html = await response.text();
  const found = new Set<string>();
  for (const [, address, inner] of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const text = inner
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const readable = decodeURI(address.replace(/%(?![0-9a-f]{2})/gi, '%25'));
    if (INTERESTING.test(`${text} ${readable}`) && URL.canParse(address, page))
      found.add(new URL(address, page).href);
  }
  return [...found].sort();
}

const links = allLinks();
const broken = await testLinks(links);

const before = readJson<Seen | null>('watch.json', null);
const now: Seen = {};
const unreadable: string[] = [];
for (const page of WATCHED_PAGES) {
  try {
    now[page] = await interestingLinks(page);
  } catch (error) {
    unreadable.push(`${page}: ${reason(error)}`);
    if (before?.[page]) now[page] = before[page];
  }
}
fs.writeFileSync(`${FOLDER}/watch.json`, JSON.stringify(now, null, 1) + '\n');

const fresh = Object.entries(now).flatMap(([page, urls]) =>
  urls.filter((url) => !before?.[page]?.includes(url)).map((url) => `${url}\n  found on ${page}`),
);
const bullets = (items: string[]) => (items.length ? items.map((item) => `- ${item}`).join('\n') : 'None.');
const report = `# Update report, ${new Date().toISOString().slice(0, 10)}

## New papers, keys or syllabus files
${before ? bullets(fresh) : 'First run: saved what is there now. Later runs will list only what is new.'}

## Links that need attention (${broken.length} of ${links.length})
${bullets(broken)}

## Pages we could not read
${bullets(unreadable)}
`;
fs.writeFileSync('update-report.md', report);
console.log(report);
