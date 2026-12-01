# CLAUDE.md

Project brief (Parts 1–3 of BRIEF.md). Page text lives in `docs/portfolio.md`; source map data in `docs/source-map.md`.

## Part 1: What this is

- **Owner:** Alex Leppard. English 2010 at SLCC, instructor Brandon Alva.
- **What:** A website version of my Midterm Portfolio. Research question: "How has A.I. affected the current job market?"
- **Thesis:** Total employment has stayed steady, but A.I. is shifting work toward the people and companies that use it. Demand is dropping for work A.I. can do on its own, and uneven access is widening existing gaps.
- **Audience (from my remix notes):** software engineers who build A.I., teachers, and unemployed adults looking for work. Most of them assume A.I. is killing jobs. They know a little or a lot about how A.I. works, but not the worker side: layoffs, hiring, and who gets access.
- **Goal:** Inform, don't persuade. Show what the evidence says, what it doesn't show yet, and where economists disagree.

## Part 2: Tech constraints

- Plain HTML, CSS, and JavaScript. No frameworks, no build step, no npm packages, no CDNs.
- The site must work two ways: opening `public/index.html` directly from disk, and on GitHub Pages as-is.
- Put source data in `public/js/sources.js` as a JS array (`const SOURCES = [...]`). Don't load a `.json` file with `fetch()`, because browsers block `fetch()` on `file://` URLs.
- Use multiple pages (one HTML file per section, all in `public/`), with one shared `public/css/styles.css` and one shared `public/js/main.js`. Copy the header and nav into each page by hand and keep them identical. The nav must work without JS.
- Use semantic HTML (`header`, `nav`, `main`, `article`, `footer`). Build mobile-first. Everything must work from the keyboard with visible focus states, meet WCAG AA contrast, and respect `prefers-reduced-motion`.
- Use a system font stack. No web fonts.
- Keep the MLA conventions: in-text citations like (Brynjolfsson et al.) stay as written, and the Works Cited uses a hanging indent.

## Part 3: Site map, features, rules

### Pages

1. **`index.html` (Home):** the question, the thesis, and 5–6 stat cards. Each card has the number, a one-line caption, the source, and a link to the essay paragraph it comes from. Use these numbers exactly as the essay states them:
   - 55% of adults under 30 are more concerned than excited about A.I. (McClain and Park / Pew)
   - Support agents with an A.I. assistant resolved about 15% more issues per hour (Brynjolfsson et al.)
   - Freelancers in the most exposed jobs earned about 5% less (Hui and Reshef)
   - About 12% of New York-area service firms using A.I. hired fewer people because of it (Abel et al.)
   - The share of workers in high-, medium-, and low-exposure jobs stayed steady for 33 months after ChatGPT (Kinder et al.)
   - 170 million jobs created vs. 92 million displaced by 2030 (World Economic Forum)
2. **`essay.html`:** the full essay "Who Gets the Work? A.I. and the Shifting Job Market," then the Author's Note, then Works Cited. Give each essay paragraph an `id` so the home page cards can link to it. Add a reading progress bar and a small table of contents (Essay / Author's Note / Works Cited).
3. **`sources.html`:** the annotated bibliography as 14 cards. Each card shows the MLA citation (with a link), Summary, Conversation Placement, and Credibility Note. Add a JS filter by placement (All / Positive / Negative / Neutral) and a text search. Add a "New since source map" badge on Acemoglu et al., Babina et al., Brynjolfsson et al., and Hui and Reshef.
4. **`source-map.html`:** rebuild the source map from Part 4 as an inline SVG or an HTML/CSS diagram. Clicking a source opens its annotation. Below about 700px wide, switch to a grouped list layout.
5. **`about.html`:** the Reflective Introduction and the A.I. use disclosure.

Every page gets a footer link to the A.I. use disclosure.

### Rules

- **Don't rewrite, summarize, or "improve" my essay, reflection, annotations, author's note, or citations.** This is graded academic work. Copy it word for word from `docs/portfolio.md`. Only UI labels and stat-card captions are new text.
- Every number on the site must trace back to `docs/portfolio.md`. Don't add statistics.
- Ask me before changing the A.I. use disclosure. I'll want to add that this website was built with Claude Code.

### How to work with me

- I'm a CS student who knows syntax better than systems. When you write something non-obvious, name the concept in one line (e.g., "event delegation," "CSS grid auto-fit," "same-origin policy") so I can look it up.
- Ask me questions for clarification as needed instead of guessing.
- Keep explanations short and put the code first. Commit after each page works.
- For previewing, tell me to run `python3 -m http.server -d public` and open `http://localhost:8000`.

### Build order

1. `public/css/styles.css` design tokens (color, spacing, type scale), the shared layout and nav, and `index.html`
2. `essay.html`
3. `public/js/sources.js` data, then `sources.html` with filter and search
4. `source-map.html`
5. `about.html`
6. An accessibility and mobile pass across all pages
7. Deploy to GitHub Pages (`.github/workflows/pages.yml` publishes `public/` on every push to `main`)
