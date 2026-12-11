# CAPM Trainer

An unofficial practice site for the PMI CAPM exam. It runs entirely in the browser: no server, no sign-in, no build step.

## What it does

- **Topic quiz:** pick any of 25 topics across the four CAPM domains, type how many questions you want, and choose the mix (definitions and scenarios, definitions only, or scenarios only). Feedback after each question or at the end, with an optional exam-pace timer (72 seconds per question).
- **Varied question shapes:** definition questions are generated from the glossary as term to definition, definition to term, fill-in-the-entry, true or false, and matching, so the answer can't be recognized by its length or look.
- **Scenarios:** 401 handwritten questions: situations, definitions and concepts, multiple response, ordering, 33 calculations with a typed number answer (earned value, critical path, PERT, EMV, reserves, NPV, ROI, payback, velocity, Little's Law), and 14 questions that read values from a chart or a table. Every one has an explanation.
- **Mock exam:** all domains, weighted like the real exam (36 / 17 / 20 / 27 %), with a set number of questions, a timer, flags and a question navigator.
- **Glossary:** 335 terms with search and a topic filter, and a one-click quiz per topic.
- **Formulas:** 51 formulas with all their common forms (102 in total): earned value and every EAC, ETC and TCPI variant, PERT and sigma, float and the forward and backward pass, EMV and decision trees, NPV, IRR, ROI, BCR, payback, velocity, Little's Law and more. Each one lists its symbols, how to read the result and a worked example. Pick **Formulas only** in the Glossary, or take a formula quiz. Formula questions also appear in mixed quizzes and the mock exam.
- **Progress:** accuracy by domain and topic, terms to work on, and recent quizzes. Missed items come back more often. Progress is stored in the browser's local storage, so it stays on that device and browser only. Use **Save progress to a file** and **Load progress from a file** on the Progress page to keep a backup or move it to another device.

## Files

| File | Contents |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `glossary.js` | The glossary: `[topic, term, definition]` |
| `questions.js` | The first 84 scenario questions. The correct option(s) come first; the page shuffles them |
| `questions-more.js` | Calculations, chart and table questions, and more Business Analysis and Agile questions, added to the same list |
| `questions-extra.js` | About 220 more definition and concept questions across all four domains, added to the same list |
| `formulas.js` | The formula sheet: each formula with its forms, symbols, how to read it and an example |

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

- `c` is the topic id (see `TOPIC` in `index.html`).
- For multiple response add `y:"m", n:2` and list the correct options first.
- For ordering add `y:"o"` and list the steps in the correct order (no `e` needed).
- For a typed number answer add `y:"n"` with `a` (the answer, or a list of accepted answers), `tol` (allowed gap), optional `pre` (like `"$"`) and `u` (unit), and `x` (the worked solution) instead of `o` and `e`.
- To show a table under the question add `tb:[["Header 1","Header 2"],["row","row"]]`.
- To show a chart add `fig:{t:"line" or "bar", x:[labels], s:[{n:"Series", v:[values], d:1 for dashed, lab:1 to print values}], yl:"axis label", step:10}`.
- Add new questions at the end of a file, so the progress already saved for older questions still matches.
- Keep the options about the same length, so the correct one doesn't stand out.

## Disclaimer

Unofficial study aid, not affiliated with or endorsed by PMI. CAPM, PMP and PMBOK are marks of the Project Management Institute. All questions and definitions are original and written for practice; they are not real exam questions. Check pmi.org for the current exam content outline.
