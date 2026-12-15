# CAPM and PMP Trainer

An unofficial practice site for the PMI CAPM and PMP exams. Pick **CAPM** or **PMP** at the top of the page. It runs entirely in the browser: no server, no sign-in, no build step.

## What it does

- **Topic quiz:** pick any of 28 topics across the four CAPM domains, type how many questions you want, and choose the mix (definitions and scenarios, definitions only, or scenarios only). Feedback after each question or at the end, with an optional exam-pace timer (72 seconds per question).
- **Varied question shapes:** definition questions are generated from the glossary as term to definition, definition to term, fill-in-the-entry, true or false, and matching, so the answer can't be recognized by its length or look.
- **Scenarios:** 410 handwritten questions: situations, definitions and concepts, multiple response, ordering, 33 calculations with a typed number answer (earned value, critical path, PERT, EMV, reserves, NPV, ROI, payback, velocity, Little's Law), and 14 questions that read values from a chart or a table. Every one has an explanation.
- **Mock exam:** all domains, weighted like the real exam (36 / 17 / 20 / 27 %), with a set number of questions, a timer, flags and a question navigator.
- **Glossary:** 343 terms with search and a topic filter, and a one-click quiz per topic.
- **Formulas:** 51 formulas with all their common forms (102 in total): earned value and every EAC, ETC and TCPI variant, PERT and sigma, float and the forward and backward pass, EMV and decision trees, NPV, IRR, ROI, BCR, payback, velocity, Little's Law and more. Each one lists its symbols, how to read the result and a worked example. Pick **Formulas only** in the Glossary, or take a formula quiz. Formula questions also appear in mixed quizzes and the mock exam.
- **Progress:** accuracy by domain and topic, terms to work on, and recent quizzes. Missed items come back more often. Progress is stored in the browser's local storage, so it stays on that device and browser only. Use **Save progress to a file** and **Load progress from a file** on the Progress page to keep a backup or move it to another device.

## PMP section

- **Outline:** follows the PMP exam content outline in use since July 2026: People 33 %, Process 41 %, Business Environment 26 %, 21 practice topics built from its 26 tasks.
- **Questions:** 307 handwritten questions (People 90, Process 130, Business Environment 87), mostly situational ("what should the project manager do"), plus definitions and concepts, multiple response, ordering, 14 typed calculations (EVM, TCPI, VAC, PERT, EMV, PTA, cost of quality and more), and 21 questions that read earned value, risk, velocity, burndown, burnup, flow, control, resource or benefits charts and tables. 19 of them belong to 4 case studies (fibre network, hospital app, plant upgrade, finance merger).
- **Glossary:** the 343 CAPM terms regrouped by PMP topic, plus 143 PMP-only terms (486 in total), and the same 51 formulas.
- **Mock exam:** 180 questions in 240 minutes (80 seconds each), weighted 33 / 41 / 26 %, case-study sets first, like the real exam.
- **Progress:** kept separately from CAPM. One backup file now holds both; older CAPM-only backup files still load and leave PMP progress as it is.
- The address `?exam=pmp` opens the PMP section directly.

## Files

| File | Contents |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `glossary.js` | The glossary: `[topic, term, definition]` |
| `questions.js` | The first 84 scenario questions. The correct option(s) come first; the page shuffles them |
| `questions-more.js` | Calculations, chart and table questions, and more Business Analysis and Agile questions, added to the same list |
| `questions-extra.js` | About 220 more definition and concept questions across all four domains, added to the same list |
| `formulas.js` | The formula sheet: each formula with its forms, symbols, how to read it and an example |
| `glossary-pmp.js` | PMP-only glossary terms: `[PMP topic, term, definition]` |
| `pmp-people.js`, `pmp-process.js`, `pmp-business.js` | PMP questions by domain (same format as the CAPM questions, PMP topic ids such as `x_gov`) |
| `pmp-cases.js` | PMP case studies (`PCASES`) and their questions, which carry `cs:"c1"` and so on |
| `pmbok8.js` | PMBOK Guide 8th edition additions: terms for the seven performance domains and AI, CAPM questions on the domains, and PMP questions on governance, AI use and reading charts, tables and numbers |
| `practice-agile.js` | Agile Practice Guide (2nd edition) questions for CAPM and PMP, each with a section and page reference that is added to the reference list |
| `practice-ba.js` | The PMI Guide to Business Analysis (2017): questions for CAPM and PMP and new glossary terms, each with a section and page reference; also adds the book as a source for the valuation, weighted ranking and WSJF formulas |
| `capm-scope.js` | Keeps the CAPM bank within the PMBOK 8 sections that match the PMBOK 7 chapters on the CAPM reference list: moves questions and terms on other chapters (motivation and communication models, AI) to PMP only, and adds CAPM questions where those sections had few |
| `practice-bap.js` | Business Analysis for Practitioners: A Practice Guide (2nd edition, 2023): questions for CAPM and PMP and new glossary terms, each with a chapter, practice and page reference; the Stewardship chapter is PMP only |
| `formulas-pmp.html`, `formulas-capm.html` | Printable formula sheets (white background, colour section headers), linked from the Glossary page |

## Put it on GitHub Pages

1. Create a repository (or use an existing one) and add these files at the root, or in a `docs/` folder.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick the branch (for example `main`) and the folder (`/ (root)` or `/docs`), then **Save**.
4. After a minute the site is live at `https://<your-user>.github.io/<repository>/`.

To try it locally, open `index.html` in a browser.

## Adding questions

Each scenario question in `questions.js` looks like this:

```js
{c:"risk", q:"Question text", o:["Correct","Wrong 1","Wrong 2","Wrong 3"],
 e:["Why it is right","Why 1 is wrong","Why 2 is wrong","Why 3 is wrong"], k:"Key idea"}
```

- `c` is the topic id (see `CAPM_TOPIC` and `PMP_TOPIC` in `index.html`).
- For multiple response add `y:"m", n:2` and list the correct options first.
- For ordering add `y:"o"` and list the steps in the correct order (no `e` needed).
- For a typed number answer add `y:"n"` with `a` (the answer, or a list of accepted answers), `tol` (allowed gap), optional `pre` (like `"$"`) and `u` (unit), and `x` (the worked solution) instead of `o` and `e`.
- To show a table under the question add `tb:[["Header 1","Header 2"],["row","row"]]`.
- To show a chart add `fig:{t:"line" or "bar", x:[labels], s:[{n:"Series", v:[values], d:1 for dashed, lab:1 to print values}], yl:"axis label", step:10}`.
- Add new questions at the end of a file, so the progress already saved for older questions still matches.
- Keep the options about the same length, so the correct one doesn't stand out.

## PMBOK 8 references

`pmbok8-refs.js` maps every question (`q#`, `p#`), glossary term (`t#`, `u#`) and formula (`f#`) to a section and printed page of the PMBOK Guide 8th edition, or says that the topic is not in PMBOK 8 and names the likely source. The trainer shows this line under each answer explanation and on glossary and formula cards. The ids come from the order of the arrays, so add new items at the end and add their references to `pmbok8-refs.js`.

## Disclaimer

Unofficial study aid, not affiliated with or endorsed by PMI. CAPM, PMP and PMBOK are marks of the Project Management Institute. All questions and definitions are original and written for practice; they are not real exam questions. Check pmi.org for the current exam content outline.
