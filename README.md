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
| `content/electronic-science/syllabus.txt` | All units, topics and quick notes |
| `content/electronic-science/lessons/<topic>.md` | Full lessons |
| `content/electronic-science/questions/<topic>.txt` | Practice questions |
| `content/electronic-science/generators/index.mjs` | Number problems with computed answers |
| `content/electronic-science/papers/<id>.txt` | Solved past questions |
| `content/electronic-science/papers.json`, `links.json` | Paper PDFs, videos and articles |
| `content/electronic-science/solutions.txt` | Step-by-step working for past questions |
| `content/electronic-science/mock/` | Facts for the mock exams: true and false statements, pairs and orders for each topic, and reading passages |
| `src/lib/mocks.mjs` | Builds the 10 mock exams (50 + 100 questions each) in the pattern of the real papers |
| `content/electronic-science/words.txt` | The word list. Marked words in lessons open their meaning on a tap |
| `content/electronic-science/formulas.txt` | Formula sheets, one for each unit |
| `content/subjects.json` | The subjects on the first screen |
| `src/lib/figures.mjs` | Diagrams |

## Add content

**A lesson:** create `content/electronic-science/lessons/<topic>.md`, using a topic name from `syllabus.txt`. Maths goes in `$...$` or `$$...$$`. Blocks start with `::: story`, `idea`, `recall`, `example`, `check`, `exam`, `mistake` or `summary` and end with `:::`. Use `::: try Title` for an example with hidden steps: the question, a line with `---`, then the steps. A diagram is `{{fig:name}}`. The build stops if a full lesson has fewer than 30 practice questions.

**Practice questions:** the right answer comes first. The site shuffles them.

```
? M Question text
+ right answer
- wrong
- wrong
- wrong
~ Hint: the idea to use
= First step
Second step
```

`E`, `M` and `H` mean easy, medium and hard.

**Facts for the mock exams:** in `content/electronic-science/mock/<number>-<name>.txt`. Changing them changes the exams, so do it before somebody starts them, not in the middle.

```
@topic
+ a true statement
- a false statement :: what is right
= Match title | left ~ right | left ~ right | left ~ right | left ~ right
> Arrange title | first > second > third > fourth :: how to remember it
```

**A past paper:** add it to `papers.json`, then create `content/electronic-science/papers/<id>.txt`. Keep the original option order. The number after `=` is the right option.

```
Q12 | am-fm | M
Question in your own words
1) ...
2) ...
3) ...
4) ...
= 3 The working
```

Then add every fact the paper asked, and the lessons do not have, to the matching lesson under `## Also asked in the exam`. `node scripts/gaps.mjs <paper id>` lists words in that paper which no lesson contains.

## Add another subject

Each subject is one folder in `content/` with the same files as `electronic-science`.

1. Copy the folder structure to `content/<subject>/` and write its `syllabus.txt`, lessons and questions. Paper 1 is unit `p1`; copy it, because it is the same for every subject.
2. Try it alone: `SUBJECT=<subject> npm run dev`.
3. Add a card to `content/subjects.json`. `href` is the path where that subject is served.
4. Still to do when a second subject arrives: publish both builds together, for example with `BASE_PATH=/<subject>`, and give each its own storage key in `src/scripts/app.js` (`KEY`) and cache name in `scripts/offline.mjs`, so that progress stays separate.

## Update

```bash
npm run update
```

This tests every link and looks for new papers, answer keys and syllabus files. It writes `update-report.md`. It does not write lessons or solutions.

## About the answers

Past paper answers are worked out for this site. They are not the official key. Not linked with UGC or NTA.
