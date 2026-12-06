# Portfolio audit: international recruitment panel review

Reviewed: 6 December 2026, live site https://gondamol.github.io and the `main` branch at `3fa3332`.
Method: read every page linked from the navigation, all flagship case studies, the HTML CV and the PDF CV. Checked all 7 publication DOIs against Crossref, checked key live URLs and external demos, and reviewed metadata, the sitemap and legacy pages.

The panel is imagined as five hiring managers: a Senior Research Data Scientist (global health institute), a Senior Biostatistician (international research institute), a Head of MEAL Data Systems (INGO), a Research Data Manager (university) and a Health Data Science Consultant (multilateral).

---

## 1. Verdict in one paragraph

The website is honest, specific and well written. It reads like the work of someone who has actually run field data operations, and that is rare. The CV does not match it. The CV carries a set of large, round, unsupported numbers (four countries, 50,000+ beneficiaries, a 41% accuracy gain, 80+ staff trained, 99% completeness, USAID/NIH reporting, "Lead Consultant" titles) that appear nowhere on the site. Until this review, the CV also listed the two ASCO abstracts with the wrong author order. A careful panel member who reads the site and then the CV will notice the gap, and the gap costs more than the numbers add. **The single most valuable change is to make the CV as evidence-based as the website.** After that, the main weaknesses are thin outcome evidence for the real-world work and limited demonstrated statistical depth for biostatistics roles.

---

## 2. Scores

| Category | Score | One-line reason |
|---|---:|---|
| Professional credibility | **6/10** | Real employers, verifiable DOIs, explicit team credits. Undermined by CV claims the site never supports, and by inconsistent seniority framing. |
| Technical depth | **7/10** | HealthFin SQL/Stata detail and the MEAL assistant (dbt, BigQuery parity, held-out evaluation) are genuinely strong. No public code for any real statistical analysis. |
| Research competence | **6/10** | 1 first-author article, 1 co-authored article, 3 first-author preprints, 2 abstracts, all from 2025–26. Methods depth is not visible anywhere. |
| Leadership potential | **5/10** | Founding GPAK Girls and designing the RA scoring and correction cycle are real signals. No evidence of team size, budget, line management or decisions owned. |
| Measurable impact | **4/10** | Mostly outputs (forms checked, dashboards built), not outcomes. The numbers that sound like outcomes sit in the CV, with no baseline or method. |
| Project documentation | **7/10** | Clear role boundaries and a candid "what stays private" section. Structure varies between pages, and Kisumu is a hedged blog post rather than a case study. |
| Communication | **8/10** | Plain, precise prose with no buzzwords. The homepage undersells for senior roles. |
| International competitiveness | **5/10** | Strong for East Africa-based data management and MEAL roles. For senior biostatistics roles at international institutes it is thin on methods, code and track record. |
| Differentiation | **7/10** | The combination of field data operations, a causal-forest app, health financing research, an NGO founder and rigorous LLM evaluation is unusual. It is diluted by seven AI practice projects that outnumber the four real ones. |
| **Overall** | **6.1/10** | Credible mid-to-senior candidate. Not yet at an exceptional international standard. |

### Fit by role

| Role | Fit today | What decides it |
|---|---|---|
| Research Data Manager (university) | **Strong (7.5)** | HealthFin and Kisumu are exactly this job. Add a data management plan sample, SOP excerpts and evidence of governance work. |
| Head of MEAL Data Systems (INGO) | **Moderate (6)** | GPAK MEAL design is thoughtful, but it is a small NGO and a 2026 document. "Head of" needs evidence of multi-country systems and team leadership, and the four-country claim is currently unsupported. |
| Senior Research Data Scientist | **Moderate (6)** | Strong engineering signals. Needs one end-to-end, real-data analytical project with code (for example, the KDHS preprints made reproducible). |
| Health Data Science Consultant (multilateral) | **Moderate (6)** | Consultancies are listed but undocumented. Multilaterals check references; the "Lead Consultant" titles must be exact. |
| Senior Biostatistician | **Weak to moderate (5)** | No visible survey-weighted modelling, no sensitivity analyses, no statistical analysis plans, no code, and the MSc was completed in 2026. This is the largest gap. |

---

## 3. Category detail and specific fixes

### 3.1 Professional credibility (6/10)

**Working for you**
- The gui²de staff profile exists and is linked. The Re:BUiLD page shows the in-app credits screenshot ("Application: Nichodemus Amollo"), which is the best kind of role evidence.
- All 7 DOIs resolve, and the publications page author lists match Crossref exactly.
- Preprints are labelled as preprints everywhere on the site.

**Weakening you**
1. **CV numbers with no trace on the site** (full list in section 4). The homepage says "four-country health systems portfolio". Every case study describes Kenya-only work.
2. **Seniority framing is inconsistent.** The job title is "Data Analyst" in the CV, the About page and on gui²de. The CV headline and homepage meta description say "MEAL & research data lead", and the CV profile says "data lead with 9+ years in Kenya, Uganda, Tanzania and Rwanda". A recruiter will reconcile these with a reference check. Use the real title, then show the scope: "Data Analyst (data lead, Kenya HealthFin Diaries)". That form already appears on the About page and is the right one.
3. **ASCO author order was wrong in the CV** (HTML and PDF), placing "Amollo NW" in positions you do not hold and, in one entry, listing both "Were N A" and "Amollo N W" as if they were two people. **Fixed in this branch** to match Crossref, which records your name on these two abstracts as "Were, Nichodemus Amollo".
4. **Name variants.** You publish as Amollo NW, Amollo N, Amollo Nichodemus Were and Were NA. Add one line to the publications page ("also published as Were NA") and make sure ORCID lists all seven outputs.
5. **Consultancies with "Lead" titles and no outputs.** FEMNET, CMMB/Global Fund and Dalberg/MMV are named organisations that a multilateral recruiter can call. The 2024 entries overlap with full-time KEMRI employment. Either document them (a sentence of scope, deliverable type and a referee) or present them more modestly.

### 3.2 Technical depth (7/10)

**Working for you:** the 3,000-line completion and quality SQL, the fixed-join export rewrite, the per-form Stata checks, the model-to-app validation on Re:BUiLD, and the MEAL assistant's dbt project with BigQuery/DuckDB row-for-row parity. The MEAL assistant's evaluation section reports misses honestly and separates development from test questions, which is better practice than most commercial AI demos.

**Weakening you**
- None of the real-world statistical work has public code, which is understandable. But no *public-data* analysis has code either. The live `/software/` page lists two packages that are only "in planning". To a hiring manager, a planned package reads as vaporware.
- The skills lists include PostgreSQL, CommCare, DHIS2/KHIS and forecasting, and no project on the site shows any of them.
- There is no architecture diagram for HealthFin, the strongest real system. A simple diagram (tablet app → MySQL → read-only SQL/Stata checks → RA folders → weekly cycle → dashboard) would make the system legible in ten seconds.

**Fixes:** publish a reproducible repository for one KDHS preprint (survey design, weights, models, tables). Remove or hide `/software/` until a package exists. Add a HealthFin data-flow diagram. Remove unevidenced tools from the skills lists, or add evidence.

### 3.3 Research competence (6/10)

**Working for you:** a coherent research agenda (pre-SHA baseline, facility decision space, chronic care financing), plain-language summaries, the peer-review service and a clear statement of your role on co-authored work.

**Weakening you for biostatistics roles**
- The first-author peer-reviewed paper is a mixed-methods facility study across seven facilities. It is good health systems research but not a showcase for statistical methods.
- The KDHS preprints are the statistical showcase, yet the site shows only their headline findings: nothing on the survey design, the weighting, the model choice, or how the gap disappearing "once wealth and education were accounted for" was tested.
- Every output dates from 2025–26. That is fine, but say so plainly, not defensively.
- Kisumu figures ("about 59% LTFU", "5-year survival on the order of 9%", "3,400+") are framed with "on the order of", and it is unclear whether they are published. If they are not in the ASCO abstracts, check with the PI that they may be shown.

**Fixes:** add a "Methods" panel to each preprint summary (design, n, weighting, model, robustness checks). Link to the analysis code. Write one methods essay, for example on handling KDHS complex survey design in R or Stata, or on what causal forests can and cannot tell a caseworker.

### 3.4 Leadership potential (5/10)

Founding and registering an NGO, setting up the weekly correction cycle with supervisors, designing the RA incentive score and briefing the field team are real leadership. But nowhere does the site say how many RAs, how many supervisors, whether you manage anyone, what budget you hold or what decision you owned. "Head of" panels look for exactly that.

**Fixes:** state team sizes and reporting lines on HealthFin and Kisumu ("a team of N RAs across nine counties; I set the quality standard and run the correction cycle with N supervisors"). On Kisumu, say how many abstractors you recruited and trained. Add a short "How I lead data teams" paragraph to About, backed by these facts.

### 3.5 Measurable impact (4/10)

This is the weakest category. Examples:
- HealthFin: the weekly cycle has run for months, but there is no before/after measure, such as the share of flagged items resolved within a week or the change in flag rate per interview since the checks started. The export rewrite is "faster" with no timing. The screenshot shows one month's level (97% clean), not a change.
- Kisumu: no evidence of how the dashboard was used after launch.
- Re:BUiLD: no usage evidence (caseworker training, number of assessments, or "in pilot or not yet used").
- GPAK: the framework is a 2026 document, so its impact is necessarily future. Say that directly.

**Fixes:** pull two or three real time-series metrics from data you already have (flag rate, resolution rate, export time before and after) and show them as a small, honest chart on the HealthFin page. Where impact is unknown, say "not yet measured".

### 3.6 Project documentation (7/10)

- The four flagship pages use different structures. Adopt one short template on all four: *Context · My role (and team) · What I built · How it works · Evidence of results · Limits · What stays private*.
- Kisumu is a 2024 blog post, not a case study. It contains a defensive sentence ("Claims about 'first in the region' are easy to overstate") that reads as if someone challenged you. Move it to `projects/kisumu-cancer-surveillance/` and use the template.
- The home and projects pages link the Kisumu card to a post while the others link to projects. Make it consistent.
- The AI practice projects are documented to a higher standard than the real work, with metrics tables, failure cases and costs. A reader may infer that the real work had less rigour. Bring the real pages up to that standard where confidentiality allows.

### 3.7 Communication (8/10)

The plain voice is an asset. Keep it. Two adjustments:
- The homepage opens "I work on the data side of health and development programmes". For senior roles, lead with the outcome and scope instead, for example: "I design and run the data systems behind health research and programmes in Kenya: field quality control, research databases, causal and survival analysis, and decision tools."
- The contact section limits the scope to "roles … in East Africa". If you want international roles, say so.

### 3.8 International competitiveness (5/10)

Against candidates with an MPH or PhD from an international school and several years of first-author output, your edge is implementation depth, and the site should make that the headline. Gaps are: no Google Scholar profile linked, no public analysis code, a 2026 MSc, and AI projects that all date from a short burst in 2026, which can read as a portfolio sprint.

### 3.9 Differentiation (7/10)

Few candidates can show field data operations, a production causal-ML decision app and health financing research together. On the projects page, though, there are 11 practice items against 4 real ones. For biostatistics and MEAL readers, seven LLM projects shift the identity towards "AI builder". Show three (the MEAL assistant, qualitative coding and feedback triage, which tie directly to MEAL) and move the rest to a separate Lab page.

---

## 4. Verification checklist (unsupported or inconsistent claims)

Each item needs evidence, a rewrite or removal **before** the next application. Nothing here has been changed except items 0 and 12.

| # | Claim (where) | Problem | Action |
|---|---|---|---|
| 0 | ASCO author lists (CV HTML + PDF) | Wrong author order; name duplicated | **Fixed in this branch** to match Crossref |
| 1 | "Lead MEL and research data for a four-country health systems portfolio reaching 50,000+ beneficiaries, with reporting aligned to USAID and NIH" (CV, gui²de) | Not supported anywhere on the site; HealthFin is Kenya-only | Confirm with your supervisor what the portfolio is and your exact role, or remove |
| 2 | "9+ years in Kenya, Uganda, Tanzania and Rwanda" (CV profile, PDF) | No non-Kenya work shown | Name the projects and countries, or remove the countries |
| 3 | "Lead economic and effectiveness analyses of maternal health, infectious disease and nutrition interventions … cost-per-outcome" (CV, gui²de) | No trace on the site | Evidence (a report title, even internal) or remove |
| 4 | "Improved data accuracy by 41%" (CV) | No baseline, metric or method | State the metric and period, or remove |
| 5 | "Trained and mentored 80+ programme staff in four countries" (CV) | Not supported | Give the count with its source (training logs) |
| 6 | KEMRI: "M&E systems across 15+ high-burden health facilities, 99% completeness via ODK–Power BI" (CV) | Conflicts with the oncology registry role (REDCap/Tableau) described everywhere else | Clarify which project this was, or remove |
| 7 | KEMRI: "cost-effectiveness frameworks, donor-ready reports" (CV HTML) | Not supported | Evidence or remove |
| 8 | KEMRI: "Built the Kisumu cancer surveillance dashboard" (CV) | Was it built alone or as a team? | Confirm and say "built" or "led the build of" |
| 9 | LERIS: "completeness 60% → 92%" (CV) | No method | Keep only if you can explain the calculation in an interview |
| 10 | JOOUST: six partner NGOs, 30+ staff trained, 1,535 participants (CV) | Not on the site | Confirm the figures |
| 11 | Consultancies: FEMNET "Lead Consultant", CMMB/Global Fund "Technical Lead … led cost-effectiveness analysis", Dalberg/MMV "Lead Consultant" (CV) | Exact titles will be reference-checked; the 2024 entries overlap with full-time KEMRI work | Check against contracts; add scope and a deliverable for each |
| 12 | "4 first-author papers and preprints, 2026" (CV proof row) | Mixes peer-reviewed and preprint | **Fixed:** now "1 + 3 first-author journal article + preprints" |
| 13 | CV headline "MEAL & Research Data Lead"; homepage "I lead MEAL and research data" | The job title is Data Analyst | Use "Data Analyst (data lead, HealthFin Diaries)" |
| 14 | Kisumu: 59% LTFU, ~9% 5-year survival, 3,400+ records | Are these published? Hedged wording | Cite the source or get the PI's permission |
| 15 | Graduate Certificate, Social Impact Analytics (USF, Distinction); certifications | Unverified here | Link the credentials (Credly or the certificate) |
| 16 | Skills: PostgreSQL, CommCare, DHIS2/KHIS, forecasting | No evidence on the site | Add evidence or remove |
| 17 | Co-author shown as both "Ogol J" and "Ouma OJ" | Same person (Crossref: Ouma Ogol Japheth) | Standardise across the site |
| 18 | `/software/` lists packages "in planning" | Reads as vaporware | Unlist until released |

---

## 5. Technical and site findings

- **No Open Graph, Twitter card, canonical or JSON-LD** on the homepage. A shared LinkedIn link shows no preview card.
- **Legacy pages still live and in the sitemap:** `/skills/`, `/visualizations/`, `/software/`, `/resources/`, `/tidy-tuesday/` and five analyses. They use an older emoji-heavy design, generic "resources for aspiring analysts" content and contradictory claims. They are not in the navigation but are indexed. Remove them from `project.render` or mark them `draft`.
- **Page titles** `index – Nichodemus Amollo` on Writing, Life and TidyTuesday. Set `pagetitle`.
- **Image filenames with spaces** (`img/new profile pic.jpeg`, launch photos). They work, but they are fragile and produce bad image-search URLs. Rename them to kebab-case.
- The favicon is a full-size JPEG portrait. Use a small PNG or SVG monogram.
- The local `_site/` is stale and contains pages no longer rendered. That is harmless because CI deploys, but it confuses local link checks. Clean it before auditing.
- Live checks passed: home, all flagship pages, the CV page and PDF, the publications and thesis pages, the MEAL assistant page, robots.txt and sitemap.xml all return 200. The Re:BUiLD Shiny app (202, waking up) and the Streamlit leaderboard (303 redirect, not followed further) respond, but free-tier apps sleep. Open both in a browser to confirm they load, and warn readers that they may take about 30 seconds to wake.

## 6. Design note: the reference you liked

You pointed to https://astro-academics-page.vercel.app/ (the Academic Portfolio Astro template). Its traits are a single text column, Inter for body text with JetBrains Mono for small labels, the avatar, name, affiliation and one-line bio at the top, a flat navigation (About · Publications · Talks · Teaching · Code · Blog · CV), no cards and no hero banner, a light/dark toggle and Person JSON-LD.

Your current `s-*` design is already close in spirit, and much closer than the earlier card-and-emoji design. Its listing pattern for work and publications is already right. Moving closer means:
- Replacing Playfair Display, DM Sans and Noto Sans Condensed with **one sans (Inter) and one mono**, which removes two font downloads.
- **Flattening the navigation** to About · Research · Projects · Writing · CV, with the Lab as a section of Projects.
- **Dropping the "Recent" news list** or keeping it to three lines.
- **Adding Person JSON-LD** (the template does this).

There is no reason to leave Quarto for Astro. The look is CSS, not framework.

---

## 7. Week 1 progress (6 December 2026)

Decision from you: where the CV differed from LinkedIn, use LinkedIn. Source: your LinkedIn Experience and Projects sections, read on 6 December 2026.

### CV claims reconciled with LinkedIn

| Audit item | Was (CV) | Now (from LinkedIn) |
|---|---|---|
| 1 | Four-country portfolio, 50,000+ beneficiaries, USAID/NIH (gui²de) | Removed; not on LinkedIn. USAID/NIH alignment moved to LERIS Hub, where LinkedIn places it |
| 2 | 9+ years in Kenya, Uganda, Tanzania and Rwanda | "Nine years … in Kenya and Uganda" (LERIS Hub programmes in Kenya and Uganda; Re:BUiLD in Kampala) |
| 3 | Economic and effectiveness analyses, cost-per-outcome (gui²de) | Removed |
| 4–5 | 41% accuracy gain; 80+ staff trained in four countries | Removed. Replaced with LinkedIn's "Maintain MEAL documentation … train enumerators and field researchers" |
| 6 | KEMRI: 15+ facilities, 99% completeness, ODK–Power BI | Removed. Replaced with LinkedIn's "dashboards (Tableau, R Shiny, Quarto) improving reporting efficiency by 60%" |
| 8 | "Built" the Kisumu dashboard | "Led development of …, launched by Governor Anyang' Nyong'o at the 8th Kenya International Cancer Conference (2024)" |
| 9 | LERIS: 15+ field sites; completeness 60% → 92% | "8 health, livelihoods and community accountability programmes in Kenya and Uganda", daily field QA, coordination of field teams, feedback systems, capacity building |
| 10 | JOOUST: six partner NGOs, IPTTs, 30+ staff | Removed; 1,535 participants kept (on LinkedIn); added "mentored graduate researchers" |
| 11 | "Technical Lead, CMMB / Global Fund … protocol … cost-effectiveness" | "Endline evaluation of the eMTCT Combination Program, Siaya and Migori, CMMB (via LERIS Hub): led the statistical analysis" |
| 11 | "Lead Consultant, Dalberg / MMV" | "Study lead, drivers of rectal artesunate uptake, MMV (via LERIS Hub)"; Dalberg removed |
| 11 | "MEL Consultant, NEPHAK: logistics dashboards" | "Community-led monitoring, NEPHAK: coded and analysed survey responses, wrote reports" |
| 13 | Headline "MEAL & research data lead" | "Epidemiologist and biostatistician · MEAL and research data systems · Health financing" |
| — | GPAK: "Founder (part time, voluntary)" | "Founder and Board Member, MEAL & Data Systems"; adds USAID Nuru ya Mtoto sub-grant (2023–Dec 2024) and organisation-level results (500+ girls, 85% school re-entry, 50+ mentor mothers), labelled as the organisation's results |
| — | Homa Bay Statistician II: no detail | CIDP and programme-based budget input; led KoboCollect teams |

Also done: the homepage no longer claims a four-country portfolio. The Re:BUiLD wording is now "led development of", matching LinkedIn.

### Other Week 1 items done
- Legacy pages removed from the render list: `/skills/`, `/software/`, `/resources/`, `/visualizations/`, `/tidy-tuesday/` and its five analyses. The sitemap drops from 47 to 37 URLs. The source files stay in the repo, unrendered.
- Open Graph, Twitter card (summary_large_image) and canonical URLs on every page. Person JSON-LD on the homepage.
- Page titles fixed site-wide. The name was doubled ("About | Nichodemus Amollo – Nichodemus Amollo"), and the CV, Writing and Life pages were titled "index".
- New optimised portrait (98 KB, down from 256 KB), with a kebab-case filename. Square OG image and a 64 px favicon.
- Publications page notes "also published as Were NA".
- CV PDF rebuilt; still two pages.

### Still open (needs you)
1. **KEMRI "60% reporting efficiency"** came from LinkedIn as you asked, but it is still a figure with no stated method. Be ready to explain it, or soften it on both CV and LinkedIn.
2. **LinkedIn contradicts itself on GPAK reach:** Experience says "3,000+ people reached", Projects says "3,500+ adolescent girls". The CV uses neither. Pick one and fix LinkedIn.
3. **Consultancy dates vs LERIS Hub:** LinkedIn ties the 2023–24 CMMB, MMV and NEPHAK projects to LERIS Hub, but your LERIS role ends in May 2022. Either extend or annotate the role ("consultant, 2023–2024") or list them as independent consultancies.
4. **FEMNET (2025)** is on the CV but not on LinkedIn. It is kept unchanged. Confirm it and add it to LinkedIn, or remove it.
5. **Not copied from LinkedIn** because they are unsupported and riskier than the CV: the Kisumu dashboard "is now in use across Kisumu County", "positioned Kisumu as a national model" and "set a benchmark for … Sub-Saharan Africa", and KEMRI "designed … statistically rigorous studies ensuring representative sampling". Consider toning these down on LinkedIn.
6. **Co-author names (item 17):** "Ogol J" and "Ouma OJ" are how each paper printed the name (Crossref), so they stay as printed. No change needed.
7. **Skills without evidence** (PostgreSQL, CommCare, DHIS2/KHIS, forecasting) are still listed.
8. **Week 3 head start:** LinkedIn lists a public repository, `github.com/gondamol/Kenya_DHS_Studies` (it exists). Link it from the Research page once checked.
9. The publish workflow still installs R packages for the TidyTuesday pages, which no longer render. This is harmless, but the step could be trimmed to speed up CI.

### Your decisions on the open items (6 December 2026)
1. KEMRI 60%: keep as is.
2. GPAK reach: use 3,500+ (LinkedIn Projects wording). Added to the CV as an organisation result.
3. Consultancies: keep as on LinkedIn ("via LERIS Hub").
4. FEMNET: removed from the CV.
5. LinkedIn wording: you will tone it down on LinkedIn.
