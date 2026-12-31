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

## How it fits together

```
content/    what she reads: lessons, questions, papers (plain text)
   ↓        src/data reads and checks it
src/pages   one file for each page, built from src/components
   ↓        astro build writes plain HTML to dist/
src/browser what happens after a tap: quiz, notes, progress
```

Nothing runs on a server. The build turns the text files into HTML, and the browser code keeps her progress in `localStorage`.

## Where things are

| I want to change ...                          | Open                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------- |
| a lesson, a question, a paper                 | `content/electronic-science/`, see "Add content"                                      |
| the text or layout of a page                  | `src/pages/<page>.astro`                                                              |
| the header, footer, cards, chips              | `src/components/`                                                                     |
| how a question card looks                     | `src/lib/question-card.ts` (HTML), `src/styles/questions.css`                         |
| what a question card does                     | `src/browser/question-cards.ts`                                                       |
| the lesson page: tabs, parts, notes, practice | `src/browser/lesson/`                                                                 |
| quizzes and exams                             | `src/browser/quiz/`: `start.ts` chooses, `run.ts` shows, `report.ts` gives the result |
| what is saved in the browser                  | `src/browser/store.ts`                                                                |
| how the content files are read                | `src/data/`, starting with `types.ts`                                                 |
| how the mock exams are put together           | `src/data/mocks/index.ts`                                                             |
| a diagram                                     | `src/figures/<unit>.ts`                                                               |
| a number problem                              | `content/electronic-science/generators/<unit>.ts`                                     |
| colours                                       | `src/styles/colours.css`                                                              |

### The content folder

| File                                      | What                                                                         |
| ----------------------------------------- | ---------------------------------------------------------------------------- |
| `syllabus.txt`, `syllabus-official.txt`   | Units, topics and quick notes; the official lines with their lessons         |
| `lessons/<topic>.md`                      | Full lessons                                                                 |
| `questions/<topic>.txt`                   | Practice questions                                                           |
| `papers/<id>.txt`, `papers.json`          | Solved past questions, and the list of papers                                |
| `problem-notes.txt`                       | The idea and the shortcut of number problems                                 |
| `solutions.txt`                           | Step-by-step working for past questions                                      |
| `mock/`                                   | Facts for the mock exams, and reading passages                               |
| `words.txt`, `formulas.txt`, `links.json` | Word list, formula sheets, videos and articles                               |
| `symbols.txt`                             | What each letter in a formula means: for all lessons, one unit or one lesson |

## Working on the code

```bash
npm run format     # one style everywhere (Prettier)
npm run typecheck  # finds wrong names and types
npm run build      # stops when the content has a mistake
```

- One file does one thing. When a file grows past about 300 lines, split it.
- Names say what a thing is. Short names are kept only in the saved progress (`store.ts`), because old backups use them.
- Everything is TypeScript. Node runs the `.ts` files in `scripts/` directly, so imports end in `.ts`.
- To add a page: create `src/pages/<name>.astro` with `<Layout title="..." page="<name>">`. If it needs browser code, add `src/browser/<name>.ts` and start it in `main.ts`.
- **Never change** the storage key, the short names in `store.ts` or how question ids are made (`hash` in `src/lib/random.ts`). Her progress depends on them.

## Add content

**A lesson:** create `content/electronic-science/lessons/<topic>.md`, using a topic name from `syllabus.txt`. Maths goes in `$...$` or `$$...$$`. Blocks start with `::: story`, `idea`, `recall`, `example`, `check`, `exam`, `mistake` or `summary` and end with `:::`. Use `::: try Title` for an example with hidden steps: the question, a line with `---`, then the steps. A question or solution may end with a line `! ...`: the shortcut, shown in its own box. `::: define Name` is for an exact definition, one line for each part: `Definition: `, `Explanation: `, `Simple example: `, `Scientific example: `. `::: shortcut` holds exam shortcuts. A list of the letters in the formulas is added below definitions and quick checks by itself. A diagram is `{{fig:name}}`. The build stops if a full lesson has fewer than 30 practice questions.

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

Add ` | old` to the first line of a question about something that is no longer in the syllabus: `Q12 | hdl | M | old`. It is then marked "Old syllabus" and shown only on the page of its paper.

Then add the working to `solutions.txt`: `@<paper id>-q12`, a line `~ hint`, then one step on each line.

Then add every fact the paper asked, and the lessons do not have, to the matching lesson under `## Also asked in the exam`. `npm run gaps -- <paper id>` lists words in that paper which no lesson contains.

## Add another subject

Each subject is one folder in `content/` with the same files as `electronic-science`.

1. Copy the folder structure to `content/<subject>/` and write its `syllabus.txt`, lessons and questions. Paper 1 is unit `p1`; copy it, because it is the same for every subject.
2. Try it alone: `SUBJECT=<subject> npm run dev`.
3. Add a card to `content/subjects.json`. `href` is the path where that subject is served.
4. The number problems need their own `generators/index.ts` and `generators/kit.ts` (copy the kit).
5. Still to do when a second subject arrives: publish both builds together, for example with `BASE_PATH=/<subject>`, and give each its own storage key in `src/browser/store.ts` and `src/layouts/Layout.astro`, and its own cache name in `scripts/offline.ts`, so that progress stays separate.

## Update

```bash
npm run update
```

This tests every link and looks for new papers, answer keys and syllabus files. It writes `update-report.md`. It does not write lessons or solutions.

## About the answers

Past paper answers are worked out for this site. They are not the official key. Not linked with UGC or NTA.
