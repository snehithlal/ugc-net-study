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

**GitHub Pages.** In the repository: Settings, Pages, Source, choose **GitHub Actions**. Every push to `main` then publishes the site. If a run failed before you did this, open the Actions tab and re-run it.

**Cloudflare, later.** Pick one:
- Connect the repository in the Cloudflare dashboard. Build command `npm run build`, deploy command `npx wrangler deploy`.
- Or add the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to this repository and run the "Deploy to Cloudflare" workflow by hand.

Progress belongs to one web address. When you move from GitHub Pages to Cloudflare, use **My progress, Save a backup file** on the old address and open it on the new one.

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
