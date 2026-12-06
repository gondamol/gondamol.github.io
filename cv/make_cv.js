// Builds cv/Nichodemus_Amollo_CV.docx. Run: node cv/make_cv.js cv/Nichodemus_Amollo_CV.docx (needs 'npm install docx'),
// Research CV: CV_FULL=1 node cv/make_cv.js cv/Nichodemus_Amollo_Research_CV.docx (adds research, methods, service and full author lists)
// then: soffice --headless --convert-to pdf --outdir cv cv/Nichodemus_Amollo_CV.docx
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, BorderStyle, TabStopType, Tab,
} = require('docx');

const FULL = process.env.CV_FULL === '1';
const INK = '1A1A18', TERRA = 'B84E16', MUTED = '6B6560', RULE = 'C9C1B5';
const FONT = 'Arial';

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size || 18.5, bold: o.bold, italics: o.italics, color: o.color || INK });
const link = (text, url, o = {}) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, font: FONT, size: o.size || 19, color: o.color || INK, underline: {} })] });

const section = (title) => new Paragraph({
  spacing: { before: 170, after: 80 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 2 } },
  children: [new TextRun({ text: title.toUpperCase(), font: FONT, size: 17, bold: true, color: TERRA, characterSpacing: 30 })],
});

const roleHead = (title, dates) => new Paragraph({
  spacing: { before: 100, after: 0 }, keepNext: true,
  tabStops: [{ type: TabStopType.RIGHT, position: 9906 }],
  children: [
    run(title, { bold: true, size: 20 }),
    new TextRun({ children: [new Tab()] }),
    run(dates, { size: 18, color: TERRA }),
  ],
});
const org = (text) => new Paragraph({ spacing: { after: 30 }, keepNext: true, children: [run(text, { italics: true, color: MUTED, size: 18 })] });
const lead = (children) => new Paragraph({ spacing: { after: 30 }, children: typeof children === 'string' ? [run(children)] : children });
const bullet = (children) => new Paragraph({ numbering: { reference: 'b', level: 0 }, spacing: { after: 25 }, children: typeof children === 'string' ? [run(children)] : children });
const plain = (children, after = 40) => new Paragraph({ spacing: { after }, children: typeof children === 'string' ? [run(children)] : children });
const kv = (k, v) => new Paragraph({ spacing: { after: 30 }, children: [run(k + ': ', { bold: true }), run(v)] });

const children = [
  new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: 'Nichodemus Werre Amollo', font: FONT, size: 40, bold: true, color: INK })] }),
  new Paragraph({ spacing: { after: 50 }, children: [run((FULL ? 'Research CV  ·  ' : '') + 'Epidemiologist and Biostatistician  ·  MEAL and Research Data Systems  ·  Health Financing', { color: TERRA, size: 21 })] }),
  new Paragraph({ spacing: { after: 40 }, children: [
    run('Nairobi, Kenya  ·  +254 725 737 867  ·  ', { color: MUTED, size: 18 }),
    link('nichodemuswerre@gmail.com', 'mailto:nichodemuswerre@gmail.com', { color: MUTED, size: 18 }),
    run('  ·  ', { color: MUTED, size: 18 }),
    link('gondamol.github.io', 'https://gondamol.github.io', { color: MUTED, size: 18 }),
  ] }),

  section('Profile'),
  plain('Epidemiologist and biostatistician with nine years of programme and research data work in Kenya and Uganda. I run the data side of health research and programmes: field data collection and quality checks, research databases, statistical and causal analysis, and the dashboards and reports that managers and funders use to decide. At Georgetown University’s gui²de I am data lead for the Kenya HealthFin Diaries. My research is on how Kenya pays for hypertension, diabetes and disability care. I also founded GPAK Girls, an NGO for teenage mothers in Homa Bay, where I support monitoring, evaluation and policy work part time.', 40),

  section('Experience'),
  roleHead('Data Analyst, MEAL & Research Data Management', 'Apr 2025 – present'),
  org('Georgetown University gui²de  ·  Nairobi'),
  lead('Data lead for the Kenya HealthFin Diaries (funded by the Gates Foundation, with FSD Kenya and Ekko Insights), a household panel in nine counties, and analyst on the International Rescue Committee’s Re:BUiLD evaluation.'),
  bullet('Write the review logic and Stata do-files for each diaries form (provider visits, SHA registration, member roster, health issues, cash flows) and produce household-level reports for every field researcher.'),
  bullet('Run a weekly correction cycle with field supervisors: issues out on Monday, fixes due Saturday, checks re-run the next Monday to confirm.'),
  bullet('Built the high-frequency check pages, study downloads and RA dashboard inside the study’s Query Builder web app (read-only SQL on MySQL), including a faster cash flow export.'),
  bullet('Designed the monthly 30-point RA score (schedule, completion and data quality from the database, plus supervisor ratings) that selects the RA of the month; also a Streamlit leaderboard.'),
  bullet('Ran SurveyCTO high-frequency checks and back-checks for the screening and baseline rounds; manage audio, transcripts and tracking for the life history interviews.'),
  bullet('Maintain MEAL documentation across survey rounds (indicator tracking, M&E plans, IRB files) and train enumerators and field researchers on instruments and quality standards.'),
  bullet('Led development of the Re:BUiLD cash-plus targeting app in Shiny, turning causal forest estimates for 6,260 participants in Kampala and Nairobi into a per-person recommendation for IRC caseworkers, validated against the analysis pipeline; supported Re:BUiLD instruments, enumerator training and funder reporting.'),

  roleHead('Data Analyst, Research Data Management & Biostatistics', 'Jun 2022 – Mar 2025'),
  org('Kenya Medical Research Institute (KEMRI)  ·  Kisumu'),
  bullet('Designed the REDCap oncology registry and its quality checks, and cleaned years of scattered records so they could be analysed.'),
  bullet('Ran survival, loss-to-follow-up and regression analyses on mortality and care among cancer patients with and without HIV, published as ASCO 2025 abstracts in J Clin Oncol.'),
  bullet('Led development of the Kisumu County Cancer Epidemiology Dashboard, launched by Governor Anyang’ Nyong’o at the 8th Kenya International Cancer Conference (2024); trained the abstraction team.'),
  bullet('Built dashboards (Tableau, R Shiny, Quarto) that improved reporting efficiency by 60%; applied survival analysis, machine learning and cost-effectiveness analysis; mentored the team.'),

  roleHead('Graduate Research Assistant (part time), Lead, MEL Technology & Data Systems', 'Oct 2023 – Aug 2025'),
  org('JOOUST VLIR-UOS programme, with the University of Antwerp  ·  Kisumu'),
  lead('Monitoring, evaluation and data systems for faculty and PhD studies on NCDs and primary health care in Kisumu County.'),
  bullet('Set up the digital collection tools (ODK, KoboToolbox), codebooks, data dictionaries and data management SOPs used across the projects.'),
  bullet('Managed survey digitisation and data quality for studies covering 1,535 participants.'),
  bullet('Wrote the anonymisation and data protection protocols for sensitive health data, and trained research staff and enumerators to apply them.'),
  bullet('Did the statistical analysis (regression, mixed methods; R and Stata) behind programme papers in BMC Public Health and BMC Primary Care (2026).'),

  roleHead('Data Management Analyst, M&E and Data Systems', 'Nov 2018 – May 2022'),
  org('LERIS Hub  ·  Kisumu'),
  bullet('Designed M&E frameworks, indicators and digital tools (ODK, KoboToolbox, XLSForm) for 8 health, livelihoods and community accountability programmes in Kenya and Uganda, aligned to USAID and NIH requirements.'),
  bullet('Introduced daily field QA during collection, coordinated field data teams, designed community feedback systems and led M&E capacity building for partners.'),

  roleHead('Statistician II', 'Apr 2017 – Oct 2018'),
  org('County Government of Homa Bay'),
  bullet('Statistical input to the County Integrated Development Plan and programme-based budgets; led KoboCollect data collection teams.'),

  roleHead('Data Specialist (volunteer)', 'Jun 2016 – Mar 2017'),
  org('Lake Region Community Development Initiative (LARCOD)  ·  Kendu Bay'),
  bullet('Moved community project records from paper to mobile data collection (ODK, KoboToolbox) and set up routine reporting.'),

  roleHead('Founder and Board Member, MEAL & Data Systems (part time)', '2018 – present'),
  org('GPAK Girls  ·  Homa Bay'),
  lead('NGO for pregnant girls and teenage mothers aged 13 to 23; registered 2020. Organisation results since 2018: 500+ girls supported, 3,500+ adolescent girls reached, 85% of those supported for school re-entry back in class, 50+ mentor mothers trained.'),
  bullet('Led MEAL and reporting for GPAK’s USAID-funded Nuru ya Mtoto sub-grant (2023 to December 2024).'),
  bullet('Wrote the MEAL framework (2026), which counts a referral as complete only when the service is received and follows girls up at three months.'),
  bullet('Drafted the safeguarding and PSEA policy and the financial management and internal controls policy.'),
  bullet('Worked on the 2026 consultation with young mothers and mentors (survey of 36, focus group of 16, seven mentors) that shaped the next programme proposal.'),

  ...(FULL ? [
    section('Research in progress'),
    plain([run('Systematic review and meta-analysis: lifestyle modification for type 2 diabetes remission and hypertension normalisation in low- and middle-income countries. ', { bold: true }), run('Lead author and guarantor, with Herman L, Opondo NA and Ogola J. PROSPERO CRD420261409919, registered May 2026. Protocol, search strategy, screening, extraction, risk-of-bias templates and the R meta-analysis pipeline are public; the full multi-database, dual-reviewer review is pending.')]),
    plain([run('Pre-SHA baseline studies on KDHS 2022. ', { bold: true }), run('Survey-weighted analyses of insurance, service use and payment at the point of care among adults with disability and adults with diagnosed hypertension or diabetes. Code: github.com/gondamol/Kenya_DHS_Studies, with survey-design sensitivity checks (domain estimation and subsample weights).')]),
    section('Independent technical projects (synthetic or public data)'),
    bullet([run('MEAL data assistant (2026): ', { bold: true }), run('dbt and DuckDB indicator warehouse with a data quality log; an agent answers managers\' questions and drafts report sections with every number checked against the warehouse. Correct on 35 of 37 questions with SQL-computed gold; all 7 trap questions declined. Builds identically on BigQuery.')]),
    bullet([run('Qualitative coding assistant (2026): ', { bold: true }), run('codes FGD and KII transcripts in English, Kiswahili and Sheng against a codebook, every code backed by a verbatim quote; F1 0.93 against a gold standard (keywords 0.45).')]),
    bullet([run('Community feedback triage (2026): ', { bold: true }), run('scrubs identifying details and escalates safeguarding concerns; 27 of 27 concerns escalated, against 12 for keyword rules.')]),
    bullet([run('Afya Guide and DHS data agent (2026): ', { bold: true }), run('a cited-answer assistant over WHO guidance with refusal and no dosing, and a tool-using agent over the DHS API that checks every number against its source row; each with a 40-question evaluation.')]),
    bullet([run('AI adoption kit for GPAK Girls (2026): ', { bold: true }), run('AI use policy, risk register, staff guide and DPIA screening for an NGO holding minors\' health data, quoted from Kenya\'s Data Protection Act, 2019. Draft for adoption.')]),
  ] : []),
  section('Selected evaluations and consultancies'),
  kv('CMMB, 2024 (via LERIS Hub)', 'Endline evaluation of the eMTCT Combination Program, Siaya and Migori: led the statistical analysis (Stata, R, Dedoose), reports and dashboards.'),
  kv('Medicines for Malaria Venture, 2024 (via LERIS Hub)', 'Study lead on drivers of rectal artesunate uptake in sub-Saharan Africa: evidence synthesis and recommendations.'),
  kv('NEPHAK, 2023 (via LERIS Hub)', 'Community-led monitoring: coded and analysed survey responses and wrote the findings reports.'),

  section('Education'),
  roleHead('MSc Epidemiology and Biostatistics', '2024 – 2026'),
  org('Jaramogi Oginga Odinga University of Science and Technology (JOOUST)'),
  lead('Thesis on financial determinants of hypertension and diabetes care in seven rural primary health facilities in Kisumu County; published in BMC Public Health (2026).'),
  roleHead('Graduate Certificate, Social Impact Analytics (Distinction)', '2025'),
  org('University of San Francisco'),
  roleHead('Higher Certificate in IT, Data Science', '2021 – 2022'),
  org('ExploreAI Academy'),
  roleHead('BSc (Honours) Statistics', '2012 – 2016'),
  org('University of Nairobi'),

  section('Publications and preprints'),
  plain([run('ORCID 0009-0008-1501-601X  ·  Analysis code: github.com/gondamol/Kenya_DHS_Studies', { color: MUTED, size: 17 })], 50),
  plain([run('Amollo NW', { bold: true }), run(', Ogol J, Museve E, Owenga JA, Aduda DO, Onguru D (2026). Financial determinants of effective hypertension and diabetes care in rural primary health facilities in Kisumu, Kenya. '), run('BMC Public Health', { italics: true }), run(' 26:1275.')]),
  plain([run('Amollo NW', { bold: true }), run(', Ogol J (2026). Insurance coverage, healthcare use, and outpatient payment among adults with disability in Kenya before the SHA transition. '), run('medRxiv', { italics: true }), run(' preprint.')]),
  plain([run('Amollo NW', { bold: true }), run(', Hyera HF, Ouma OJ (2026). Health insurance coverage, affordability barriers, and treatment gaps among Kenyan adults with diagnosed hypertension or diabetes before the SHA transition. '), run('medRxiv', { italics: true }), run(' preprint.')]),
  plain([run('Amollo N', { bold: true }), run(', Ogol J, Owenga JA (2026). Type 2 diabetes remission in sub-Saharan Africa: why pragmatic lifestyle trials are a health system priority. '), run('Qeios', { italics: true }), run(' preprint.')]),
  plain([run('Ouma OJ, Omondi D, Museve E, Akinyi I, '), run('Amollo NW', { bold: true }), run(FULL ? ', Ogutu S, Obinge E, Owenga J, Ayodo G, Bogers J, van Olmen J (2026). ' : ', et al. (2026). Addressing priority gaps in access and quality of NCD services in primary care settings in rural Kenya. '), run('BMC Primary Care', { italics: true }), run(' 27:192.')]),
  plain([run('Mangale DI, Adhiambo H, Adagi PA, Nyandieka E, Abente B, Achieng S, Atieno D, '), run('Were NA', { bold: true }), run((FULL ? ', Wafula C, Mcligeyo AA, Odeny TA' : ', et al.') + ' (2025). Characteristics and mortality risk among esophageal cancer patients with varied HIV status seeking care in western Kenya. '), run('J Clin Oncol', { italics: true }), run(' 43(16_suppl), abstract.')]),
  plain([run('Odeny TA, Adhiambo HF, Mangale DI, '), run('Were NA', { bold: true }), run(', Nyandieka E, Adagi PA, Achieng S, Atieno D (2025). Survival disparities in cervical cancer patients with and without HIV at JOOTRH. '), run('J Clin Oncol', { italics: true }), run(' 43(16_suppl), abstract.')]),

  ...(FULL ? [
    section('Research methods'),
    kv('Survey statistics', 'complex survey design (clusters, strata, weights, subsample weights, domain estimation), survey-weighted Poisson and logistic regression, prevalence ratios, concentration indices'),
    kv('Clinical and epidemiological', 'survival and loss-to-follow-up analysis, registry design and clinical data abstraction (REDCap)'),
    kv('Causal and evaluation', 'causal forest estimates in decision tools, endline programme evaluation, theory of change and results frameworks'),
    kv('Evidence synthesis and qualitative', 'systematic review and meta-analysis (PROSPERO-registered), mixed methods, FGD and KII design and coding'),
    kv('Data quality', 'high-frequency checks, back-checks, weekly correction cycles, disclosure review for public data release'),
    section('Professional service'),
    kv('Peer review', 'BMC Health Services Research'),
    kv('Training and mentoring', 'field researchers and enumerators (HealthFin Diaries, Re:BUiLD), chart abstraction research assistants (KEMRI), graduate researchers (JOOUST VLIR-UOS)'),
  ] : []),
  section('Skills'),
  kv('Statistics', 'R, Stata, Python; regression, survival analysis, causal forests, quasi-experimental designs, mixed methods'),
  kv('Data', 'SQL (MySQL, PostgreSQL), REDCap, high-frequency checks, back-checks, data cleaning pipelines, Git'),
  kv('Field collection', 'SurveyCTO, ODK, KoboToolbox, CommCare, XLSForm, DHIS2 / KHIS'),
  kv('MEL', 'MEAL frameworks, indicator design, theory of change, safeguarding and data protection'),
  kv('Reporting', 'Shiny, Streamlit, Quarto, Power BI, Tableau'),
  kv('Certifications', 'M&E in Global Health and Economic Evaluation (University of Washington); Biomedical Research Ethics (CITI); Research Methodology (Johns Hopkins); AWS Cloud Practitioner; Google Data Analytics; Advanced R (DataCamp)'),
  kv('Languages', 'English and Kiswahili (fluent), Dholuo (native). Referees available on request.'),
];

const doc = new Document({
  creator: 'Nichodemus Werre Amollo',
  title: FULL ? 'Nichodemus Amollo Research CV' : 'Nichodemus Amollo CV',
  styles: { default: { document: { run: { font: FONT, size: 19, color: INK }, paragraph: { spacing: { line: 245 } } } } },
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 800, bottom: 760, left: 1000, right: 1000 } } }, children }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(process.argv[2], b); console.log('wrote', process.argv[2]); });
