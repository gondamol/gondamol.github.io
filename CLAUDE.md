# gondamol.github.io

Quarto portfolio site. Pushing to `main` publishes it through GitHub Actions,
so a push here is a public change. `quarto render` builds it locally;
`tests/homepage-editorial-smoke.sh` checks the homepage.

- Pages with `title: ""` (home, Projects, Writing, About, Research and the
  programme pages) mark the page name as `<p role="heading" aria-level="1">` on
  purpose. A real `<h1>` makes Quarto lift it into its own title header and
  breaks the layout, so a crawler's "no h1" warning on these pages is expected.
- Case studies keep Quarto's title block as the one h1 and use
  `<h2 class="section-h section-h--pitch">` for the pitch line.
- Applied-AI case studies live at `projects/ai-applications/<name>/` and must
  also be listed in `projects/index.qmd` and `_quarto.yml`. Their recorded demos
  are copied in from the project repos; re-copy after re-recording.
- `.gitignore` ignores `*.md` except READMEs and this file, to keep working notes
  local.
- Where the CV, About page and LinkedIn disagree, LinkedIn is the source of truth.
