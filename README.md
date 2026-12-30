# Electronic Science Guide

A free study site for UGC NET Electronic Science (code 88) and Paper 1. Plain English lessons, solved past papers, practice, mocks and revision. It is a static site: no server, no login. Progress is saved in the reader's own browser.

## Run it

Needs Node 26 or later.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # checks all content, then writes the site to dist/
npm run preview    # serve dist/, including offline mode
```

## Deploy

**Cloudflare (in use).** The Worker `ugc-net-study` is connected to this repository. Every push to `main` builds and publishes the site at https://ugc-net-study.pssnehithlal.workers.dev. Build command `npm run build`, deploy command `npx wrangler deploy`.

**GitHub Pages (backup).** Settings, Pages, Source: GitHub Actions. Then run "Deploy to GitHub Pages" by hand from the Actions tab.

Progress belongs to one web address. If you ever change the address, use **My progress, Save a backup file** on the old address and open it on the new one.

## Where things are

| Path | What |
|---|---|
| `content/syllabus.txt` | All units, topics and quick notes |
| `content/lessons/<topic>.md` | Full lessons |
| `content/questions/<topic>.txt` | Practice questions |
| `content/generators/index.mjs` | Number problems with computed answers |
| `content/papers/<id>.txt` | Solved past questions |
| `content/papers.json`, `links.json` | Paper PDFs, videos and articles |
| `src/lib/figures.mjs` | Diagrams |

## Add content

**A lesson:** create `content/lessons/<topic>.md`, using a topic name from `syllabus.txt`. Maths goes in `$...$` or `$$...$$`. Blocks start with `::: idea`, `recall`, `example`, `mistake` or `summary` and end with `:::`. A diagram is `{{fig:name}}`. The build stops if a full lesson has fewer than 30 practice questions.

**Practice questions:** the right answer comes first. The site shuffles them.

```
? M Question text
+ right answer
- wrong
- wrong
- wrong
= Why it is right
```

`E`, `M` and `H` mean easy, medium and hard.

**A past paper:** add it to `papers.json`, then create `content/papers/<id>.txt`. Keep the original option order. The number after `=` is the right option.

```
Q12 | am-fm | M
Question in your own words
1) ...
2) ...
3) ...
4) ...
= 3 The working
```

## Update

```bash
npm run update
```

This tests every link and looks for new papers, answer keys and syllabus files. It writes `update-report.md`. It does not write lessons or solutions.

## About the answers

Past paper answers are worked out for this site. They are not the official key. Not linked with UGC or NTA.
