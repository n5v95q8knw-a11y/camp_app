# CAPM Trainer

An unofficial practice site for the PMI CAPM exam. It runs entirely in the browser: no server, no sign-in, no build step.

## What it does

- **Topic quiz:** pick any of 25 topics across the four CAPM domains, type how many questions you want, and choose the mix (definitions and scenarios, definitions only, or scenarios only). Feedback after each question or at the end, with an optional exam-pace timer (72 seconds per question).
- **Varied question shapes:** definition questions are generated from the glossary as term to definition, definition to term, fill-in-the-entry, true or false, and matching, so the answer can't be recognized by its length or look.
- **Scenarios:** 84 handwritten situation, calculation, multiple-response and ordering questions, with an explanation for every option.
- **Mock exam:** all domains, weighted like the real exam (36 / 17 / 20 / 27 %), with a set number of questions, a timer, flags and a question navigator.
- **Glossary:** 284 terms with search and a topic filter, and a one-click quiz per topic.
- **Progress:** accuracy by domain and topic, terms to work on, and recent quizzes. Missed items come back more often. Progress is stored in the browser's local storage, so it stays on that device and browser only. Use **Save progress to a file** and **Load progress from a file** on the Progress page to keep a backup or move it to another device.

## Files

| File | Contents |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `glossary.js` | The glossary: `[topic, term, definition]` |
| `questions.js` | The scenario questions. The correct option(s) come first; the page shuffles them |

## Put it on GitHub Pages

1. Create a repository (or use an existing one) and add these three files at the root, or in a `docs/` folder.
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
- Keep the options about the same length, so the correct one doesn't stand out.

## Disclaimer

Unofficial study aid, not affiliated with or endorsed by PMI. CAPM, PMP and PMBOK are marks of the Project Management Institute. All questions and definitions are original and written for practice; they are not real exam questions. Check pmi.org for the current exam content outline.
