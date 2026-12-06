# Portfolio roadmap: 30-day improvement plan

Companion to `docs/PORTFOLIO_AUDIT.md`. The order follows one rule: **fix what could cost you an offer before adding anything new.** Every item names the evidence it needs. Nothing is invented to fill a gap.

Owner key: **You** = only you can do it (facts, permissions, referees). **Build** = an implementation task that can be done in the repo once the facts are settled.

---

## Week 1 (days 1–7): integrity and consistency

Goal: the CV, site and LinkedIn tell the same, verifiable story.

| # | Task | Owner | Done when |
|---|---|---|---|
| 1.1 | Work through audit section 4 (items 1–11, 13–16). For each claim, find the evidence or delete the claim. | You | Every CV bullet can be explained in an interview with a source |
| 1.2 | Rewrite the CV headline and profile with the real title: "Data Analyst, MEAL & Research Data Management (data lead, Kenya HealthFin Diaries)". Drop the countries you cannot name projects for. | You + Build | CV, homepage meta description and LinkedIn match |
| 1.3 | Regenerate the PDF from `cv/make_cv.js` after 1.1–1.2 (see "Rebuilding the CV PDF" below). Check that it is two pages and that `pdftotext` output reads in order (ATS). | Build | PDF matches the HTML CV line for line |
| 1.4 | Add "also published as Were NA" to the publications page. Claim all 7 outputs in ORCID. Create a Google Scholar profile and link it. | You + Build | ORCID shows 7 works; Scholar is linked in the header |
| 1.5 | Standardise co-author name formatting ("Ouma OJ" vs "Ogol J"). | Build | One form site-wide |
| 1.6 | Unlist the legacy pages (`/skills/`, `/software/`, `/resources/`, `/visualizations/`, `/tidy-tuesday/*`) from `project.render`. Delete them from gh-pages on the next deploy. | Build (needs your OK) | Sitemap lists only current pages |
| 1.7 | Add Open Graph, Twitter card, canonical and Person JSON-LD (name, jobTitle, affiliation, sameAs: ORCID, GitHub, LinkedIn, Scholar). | Build | A LinkedIn share shows a preview card; Rich Results test passes |
| 1.8 | Fix `pagetitle` on Writing, Life and TidyTuesday. Rename image files that contain spaces. Replace the JPEG favicon. | Build | No `index –` titles; no spaces in asset paths |

## Week 2 (days 8–14): evidence of impact on the real work

Goal: each flagship page answers "so what?" with a number or an honest "not yet measured".

| # | Task | Owner | Done when |
|---|---|---|---|
| 2.1 | **HealthFin:** pull aggregated, non-identifying metrics you already hold: flags per interview by month since the checks began, share of flags resolved within a week, and cash-flow export time before and after the rewrite. Clear them with the study lead. | You | Approved numbers in hand |
| 2.2 | Add a small time-series chart (2.1) and a data-flow diagram (tablet app → MySQL → read-only SQL/Stata → RA reports → weekly cycle → dashboard) to the HealthFin page. State team size (RAs, supervisors, counties). | Build | The page has one diagram, one outcome chart and team scope |
| 2.3 | **Kisumu:** move the post to `projects/kisumu-cancer-surveillance/` with a redirect from the old URL. Confirm which figures are published (ASCO abstracts) and get PI permission for the rest. State abstractor team size and your exact role in the dashboard build. Remove the defensive "first in the region" sentence. | You + Build | Case study in the standard template; every number sourced |
| 2.4 | **Re:BUiLD:** state the deployment status honestly (piloted, in training or not yet used) and any usage you can share. | You + Build | One sentence on status |
| 2.5 | Apply one template to all four flagship pages: *Context · My role and team · What I built · How it works · Results · Limits · What stays private*. | Build | Four pages share one structure |

## Week 3 (days 15–21): show statistical depth

Goal: close the biostatistics gap with one public, reproducible, real-data project.

| # | Task | Owner | Done when |
|---|---|---|---|
| 3.1 | Publish a public repository for the KDHS hypertension/diabetes preprint: survey design object, weights, strata and clusters, models, sensitivity analyses and table generation. Use public KDHS data only, with a note on how to request access (DHS terms forbid redistributing the microdata). Use `renv`, a README and one-command reproduction. | You + Build | A stranger can reproduce Table 1 and the main model |
| 3.2 | Add a "Methods" panel to each preprint summary on the Research page: design, n, weighting, model, robustness checks and a code link. | Build | Each preprint shows how, not just what |
| 3.3 | Write one methods essay, either "Complex survey design in KDHS: what changes when you get it wrong" (with code) or "What a causal forest can and cannot tell a caseworker" (cleared with the gui²de team). | You | Published under Writing and featured on the homepage |
| 3.4 | Optional, for the Senior Biostatistician track: add a sample statistical analysis plan (from a public or synthetic study) as a PDF. | You | Linked from Research |

## Week 4 (days 22–30): focus, design and launch

Goal: a simpler site in the spirit of the reference you liked, with a two-minute path for every audience.

| # | Task | Owner | Done when |
|---|---|---|---|
| 4.1 | **Typography:** move to one sans (Inter) and one mono (JetBrains Mono or DM Mono). Drop Playfair Display and Noto Sans Condensed. Keep the existing `s-*` listing layout. | Build | Two font families; fewer font requests |
| 4.2 | **Navigation:** About · Research · Projects · Writing · CV. Projects page order: Programmes and studies → Research → Lab (3 featured AI/data engineering builds: MEAL assistant, qualitative coding, feedback triage) → other practice work collapsed. | Build | Real work clearly outweighs practice work |
| 4.3 | **Homepage:** a headline with outcome and scope, one paragraph, the four flagship rows, three publications and three writing links. Cut "Recent" to three items or remove it. Widen the contact line beyond East Africa if you want international roles. | Build | The homepage fits about two screens on a laptop |
| 4.4 | Add a "How I lead data teams" paragraph to About, using only the facts gathered in 2.2 and 2.3. | You + Build | Leadership claims backed by numbers |
| 4.5 | Decide the second CV: keep the two-page executive PDF and add a comprehensive research CV (all roles, consultancies with scope, every output, training given, peer review). Generate both from one data file so they cannot drift. | Build | Two PDFs from one source |
| 4.6 | **Pre-launch QA:** `quarto render` from a clean `_site`, an internal link check, an external link check, mobile at 375 px, keyboard-only navigation, Lighthouse accessibility ≥ 95, and a review of the PDFs. Grep the repo for names, phone numbers in images, and keys. | Build | Checklist below fully ticked |
| 4.7 | Ask two people from the target audience (one PI, one INGO MEAL lead) to do the two-minute test: "What would you hire this person for?" | You | Their answer matches your positioning |

---

## Pre-launch checklist

- [ ] Every CV number traces to evidence (audit §4)
- [ ] CV HTML = CV PDF = LinkedIn (titles, dates, employers)
- [ ] Preprints never labelled as peer-reviewed; author order matches Crossref
- [ ] No participant names, household details, partner extracts or unredacted RA names
- [ ] `quarto render` clean; no broken internal links
- [ ] OG/canonical/JSON-LD present; sitemap contains only live pages
- [ ] Mobile 375 px with no horizontal overflow; keyboard focus visible
- [ ] External demos load, or are labelled "may take ~30 s to wake"

## Rebuilding the CV PDF

`cv/make_cv.js` writes a `.docx`. LibreOffice converts it to PDF.

```bash
# one-off: install the docx library outside the repo
mkdir -p /tmp/cvbuild && (cd /tmp/cvbuild && npm init -y && npm install docx@9)
NODE_PATH=/tmp/cvbuild/node_modules node cv/make_cv.js /tmp/cvbuild/cv.docx
(cd /tmp/cvbuild && soffice --headless --convert-to pdf cv.docx)
pdfinfo /tmp/cvbuild/cv.pdf | grep Pages   # must be 2
cp /tmp/cvbuild/cv.pdf cv/Nichodemus_Amollo_CV.pdf
```

(`cv/make_cv.py` is an older ReportLab version with a stale output path. Retire it to avoid two sources of truth.)

## Deployment

Pushing to `main` triggers the Quarto publish workflow, which deploys to `gh-pages`. Work on a branch, review the rendered preview locally (`quarto preview`), then merge.

---

## Progress log

### Week 2: scoped down (decision, 6 December 2026)
No internal project metrics (flag rates, export timings, team headcounts, Kisumu figures) will be added. The case studies stay at their current level of detail. The only optional Week 2 item left is the shared page template (2.5).

### Week 3: started 6 December 2026
- **3.1 Repository.** `github.com/gondamol/Kenya_DHS_Studies` already meets the goal. ST02 (disability) and ST03 (NCD insurance) each have a scripted R workflow (`run_st0X_workflow.R`) and Quarto manuscript source, with an MIT licence and CITATION.cff. No DHS microdata is committed. ST10 holds the PROSPERO-registered systematic review pipeline.
- **3.2 Methods panels.** Each medRxiv preprint on the Research page now has a Methods panel (data, survey design, models, robustness checks) and a Code link. Every statement in the panels was checked against the scripts. The registered systematic review is listed under "In progress", with no results claimed.
- The repository is linked from the Research page header, the Projects page and the CV (HTML and PDF).
- **3.3 Methods essay:** on hold until the issue below is resolved.

### Methodological issue found in the repository (needs your decision)
In both ST02 and ST03, the analysis data are **filtered first** (adults, complete cases, diagnosed subgroup or outpatient users) and the survey design is **then built on the filtered data** (`make_design(model_data)`). Standard practice for domain estimation is to build the design on the full sample and use `subset(design, ...)`. Point estimates are identical either way. Standard errors and confidence intervals can differ, mainly where whole PSUs drop out. That matters most for ST03's diagnosed subgroup (n = 1,932) and ST02's outpatient-users-with-disability model, where `survey.lonely.psu = "adjust"` is already being triggered.

A methods reviewer at a journal or an international institute is likely to raise this. Recommended action: add a sensitivity script that refits the main models with `subset()` on the full design and reports the CIs side by side. If they agree closely, note it in the manuscripts. If not, update the preprints. Running this needs the KDHS microdata on your machine.

### Design sensitivity results (6 December 2026)
`_CHECKS/design_sensitivity.R` was added on the local branch `design-sensitivity-checks` of Kenya_DHS_Studies (clone at `~/gondamol/research/Kenya_DHS_Studies`, not pushed). It was run against the local KDHS 2022 files. Both study workflows reproduce the published headline figures.

- **Filter vs `subset()` (ST02, ST03): no material difference.** Ratios are identical, and standard-error ratios fall between 0.98 and 1.11. The concern above is resolved, and the published CIs stand.
- **hv005 vs hv028 weight (ST02): no material difference.** The largest ratio change is 0.08%, and disability prevalence is 6.7% under both weights.
- **ST03 pooled weights: a real issue for the pooled descriptive figures.** Only men's weights are scaled up for the half-sample, but women in the analysis also come only from long-questionnaire households. Men therefore make up 44.9% of the weighted pooled sample, against 27.4% when women are scaled the same way (unweighted: 28.4%). Under consistent scaling the pooled headline figures move from 47.7% to 45.7% insured and from 63.8% to 65.1% with a treatment gap. The insurance–treatment gap association is unchanged (aPR 0.93 vs 0.92). Sex-stratified results are unaffected.
- Recommended: confirm the pooling approach against the DHS guidance. If confirmed, revise the pooled figures in the preprint (a new medRxiv version) and on the Research page.
- Methods essay (3.3): now unblocked for the domain-estimation topic.

### Week 4: done on branch `week4-design` (6 December 2026)
- **4.1 Typography:** Inter and DM Mono only. Playfair Display, DM Sans and Noto Sans Condensed were removed from every stylesheet and from the font request. Headings use weight and tighter tracking instead.
- **4.2 Navigation:** About · Research · Projects · Writing · CV. On the Projects page, three Lab builds (each with a public repo and an evaluation) are featured, and the other 8 practice projects sit behind a collapsible list.
- **4.3 Homepage:** new role line and lede. "Recent" is cut to three items. The contact line now covers international and remote roles (About page too).
- **4.4 "How I lead data teams":** skipped. It depended on the Week 2 team facts, which you chose not to add.
- **4.5 Research CV:** `CV_FULL=1 node cv/make_cv.js …` builds a 3-page research CV from the same source as the 2-page CV. It adds research in progress, independent technical projects, research methods, professional service and full author lists. Both are linked from the CV page.
- **4.6 QA:** clean full render. 0 broken internal links. External links: 37 of 40 resolve. The two ASCO DOIs return 403 to automated requests (both verified via Crossref) and LinkedIn returns 999 (bot block). Desktop (1280 px) and mobile (375 px) screenshots of home, projects, research, CV, about and the essay show no horizontal overflow. The credentials scan found nothing. Fixed: post subtitles were nearly invisible on the dark title banner, and posts no longer show a source-code button.
- **4.7 Two-minute test with real readers:** for you to do.
