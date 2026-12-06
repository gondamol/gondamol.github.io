// Builds cv/Nichodemus_Amollo_CV.docx. Run: node cv/make_cv.js cv/Nichodemus_Amollo_CV.docx (needs 'npm install docx'),
// then: soffice --headless --convert-to pdf --outdir cv cv/Nichodemus_Amollo_CV.docx
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, BorderStyle, TabStopType, Tab,
} = require('docx');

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
  new Paragraph({ spacing: { after: 50 }, children: [run('MEAL & Research Data Lead  ·  Health Systems and Financing  ·  Biostatistician', { color: TERRA, size: 21 })] }),
  new Paragraph({ spacing: { after: 40 }, children: [
    run('Nairobi, Kenya  ·  +254 725 737 867  ·  ', { color: MUTED, size: 18 }),
    link('nichodemuswerre@gmail.com', 'mailto:nichodemuswerre@gmail.com', { color: MUTED, size: 18 }),
    run('  ·  ', { color: MUTED, size: 18 }),
    link('gondamol.github.io', 'https://gondamol.github.io', { color: MUTED, size: 18 }),
  ] }),

  section('Profile'),
  plain('Health systems and MEAL data lead with 9+ years in Kenya, Uganda, Tanzania and Rwanda, including county government in Homa Bay. I lead the data behind health programmes and research: monitoring systems, data quality, economic and effectiveness analysis, and the dashboards and reports that managers, governments and donors use to decide. I build and train the teams that run these systems. At Georgetown University’s gui²de I am data lead for the Kenya HealthFin Diaries. My research is on how Kenya pays for hypertension, diabetes and disability care. I also founded GPAK Girls, an NGO for teenage mothers in Homa Bay, where I support monitoring, evaluation and policy work part time.', 40),

  section('Experience'),
  roleHead('Data Analyst, MEAL & Research Data Management', 'Apr 2025 – present'),
  org('Georgetown University gui²de  ·  Nairobi'),
  lead('Data lead for the Kenya HealthFin Diaries (funded by the Gates Foundation, with FSD Kenya and Ekko Insights), a household panel in nine counties, and analyst on the International Rescue Committee’s Re:BUiLD evaluation.'),
  bullet('Lead MEL and research data for a four-country health systems portfolio reaching 50,000+ beneficiaries, with reporting aligned to USAID and NIH requirements.'),
  bullet('Lead economic and effectiveness analyses of maternal health, infectious disease and nutrition interventions, turning programme data into cost-per-outcome metrics for portfolio reviews.'),
  bullet('Designed automated data quality workflows that improved data accuracy by 41%; trained and mentored 80+ programme staff in four countries.'),
  bullet('Write the review logic and Stata do-files for each diaries form (provider visits, SHA registration, member roster, health issues, cash flows) and produce household-level reports for every field researcher.'),
  bullet('Run a weekly correction cycle with field supervisors: issues out on Monday, fixes due Saturday, checks re-run the next Monday to confirm.'),
  bullet('Built the high-frequency check pages, study downloads and RA dashboard inside the study’s Query Builder web app (read-only SQL on MySQL), including a faster cash flow export.'),
  bullet('Designed the monthly 30-point RA score (schedule, completion and data quality from the database, plus supervisor ratings) that selects the RA of the month; also a Streamlit leaderboard.'),
  bullet('Ran SurveyCTO high-frequency checks and back-checks for the screening and baseline rounds; manage audio, transcripts and tracking for the life history interviews.'),
  bullet('Built the Re:BUiLD cash-plus targeting app in Shiny, turning causal forest estimates for 6,260 participants into a per-person recommendation for IRC caseworkers, with a check that app predictions match the analysis pipeline.'),

  roleHead('Data Analyst, Research Data Management & Biostatistics', 'Jun 2022 – Mar 2025'),
  org('Kenya Medical Research Institute (KEMRI)  ·  Kisumu'),
  bullet('Designed the REDCap oncology registry and its quality checks, and cleaned years of scattered records so they could be analysed.'),
  bullet('Ran survival, loss-to-follow-up and regression analyses on mortality and care among cancer patients with and without HIV, published as ASCO 2025 abstracts in J Clin Oncol.'),
  bullet('Built the Kisumu cancer surveillance dashboard, launched with county health leadership.'),
  bullet('Designed and ran M&E systems across 15+ high-burden health facilities, reaching 99% data completeness and accuracy through integrated ODK–Power BI reporting; mentored junior analysts.'),

  roleHead('Graduate Research Assistant (part time), Lead, MEL Technology & Data Systems', 'Oct 2023 – Aug 2025'),
  org('JOOUST VLIR-UOS programme, with the University of Antwerp  ·  Kisumu'),
  lead('Monitoring, evaluation and data systems for faculty and PhD studies on NCDs and primary health care in Kisumu County.'),
  bullet('Set up the digital collection tools (ODK, KoboToolbox), codebooks, data dictionaries and data management SOPs used across the projects.'),
  bullet('Managed survey digitisation and data quality for studies covering 1,535 participants.'),
  bullet('Developed theories of change with six partner NGOs, maintained IPTTs for every active project, and trained 30+ partner staff on MEL systems and data quality.'),
  bullet('Wrote the anonymisation and data protection protocols for sensitive health data, and trained research staff and enumerators to apply them.'),
  bullet('Did the statistical analysis (regression, mixed methods; R and Stata) behind programme papers in BMC Public Health and BMC Primary Care (2026).'),

  roleHead('Data Management Analyst, M&E and Data Systems', 'Nov 2018 – May 2022'),
  org('LERIS Hub  ·  Kisumu'),
  bullet('Designed M&E frameworks for community accountability and livelihood programmes, rolled out ODK/KoBo collection across 15+ field sites, and raised data completeness from 60% to 92% through systematic validation.'),

  roleHead('Statistician II', 'Apr 2017 – Oct 2018'),
  org('County Government of Homa Bay'),

  roleHead('Data Specialist (volunteer)', 'Jun 2016 – Mar 2017'),
  org('Lake Region Community Development Initiative (LARCOD)  ·  Kendu Bay'),
  bullet('Moved community project records from paper to mobile data collection (ODK, KoboToolbox) and set up routine reporting.'),

  roleHead('Founder (part time, voluntary)', '2018 – present'),
  org('GPAK Girls  ·  Homa Bay'),
  lead('NGO supporting pregnant girls and teenage mothers aged 13 to 23 in western Kenya; registered with the NGOs Co-ordination Board in 2020.'),
  bullet('Wrote the MEAL framework (2026), which counts a referral as complete only when the service is received and follows girls up at three months.'),
  bullet('Drafted the safeguarding and PSEA policy and the financial management and internal controls policy.'),
  bullet('Worked on the 2026 consultation with young mothers and mentors (survey of 36, focus group of 16, seven mentors) that shaped the next programme proposal.'),

  section('Selected evaluations and consultancies'),
  kv('Lead Consultant, FEMNET, 2025', 'SRHR advocacy toolkit: co-designed the MEL framework and led stakeholder consultations.'),
  kv('Technical Lead, CMMB / Global Fund, 2024', 'PMTCT effectiveness study: evaluation protocol and tools; led the statistical and cost-effectiveness analysis.'),
  kv('Lead Consultant, Dalberg / Medicines for Malaria Venture, 2024', 'RAS antimalarial uptake study: mixed-methods evaluation and evidence synthesis informing deployment decisions.'),
  kv('NEPHAK, 2023', 'Community health logistics dashboards and indicator definitions.'),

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
  plain([run('ORCID 0009-0008-1501-601X', { color: MUTED, size: 17 })], 50),
  plain([run('Amollo NW', { bold: true }), run(', Ogol J, Museve E, Owenga JA, Aduda DO, Onguru D (2026). Financial determinants of effective hypertension and diabetes care in rural primary health facilities in Kisumu, Kenya. '), run('BMC Public Health', { italics: true }), run(' 26:1275.')]),
  plain([run('Amollo NW', { bold: true }), run(', Ogol J (2026). Insurance coverage, healthcare use, and outpatient payment among adults with disability in Kenya before the SHA transition. '), run('medRxiv', { italics: true }), run(' preprint.')]),
  plain([run('Amollo NW', { bold: true }), run(', Hyera HF, Ouma OJ (2026). Health insurance coverage, affordability barriers, and treatment gaps among Kenyan adults with diagnosed hypertension or diabetes before the SHA transition. '), run('medRxiv', { italics: true }), run(' preprint.')]),
  plain([run('Amollo N', { bold: true }), run(', Ogol J, Owenga JA (2026). Type 2 diabetes remission in sub-Saharan Africa: why pragmatic lifestyle trials are a health system priority. '), run('Qeios', { italics: true }), run(' preprint.')]),
  plain([run('Ouma OJ, Omondi D, Museve E, Akinyi I, '), run('Amollo NW', { bold: true }), run(', et al. (2026). Addressing priority gaps in access and quality of NCD services in primary care settings in rural Kenya. '), run('BMC Primary Care', { italics: true }), run(' 27:192.')]),
  plain([run('Mangale DI, Adhiambo H, Adagi PA, Nyandieka E, Abente B, Achieng S, Atieno D, '), run('Were NA', { bold: true }), run(', et al. (2025). Characteristics and mortality risk among esophageal cancer patients with varied HIV status seeking care in western Kenya. '), run('J Clin Oncol', { italics: true }), run(' 43(16_suppl), abstract.')]),
  plain([run('Odeny TA, Adhiambo HF, Mangale DI, '), run('Were NA', { bold: true }), run(', Nyandieka E, Adagi PA, Achieng S, Atieno D (2025). Survival disparities in cervical cancer patients with and without HIV at JOOTRH. '), run('J Clin Oncol', { italics: true }), run(' 43(16_suppl), abstract.')]),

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
  title: 'Nichodemus Amollo CV',
  styles: { default: { document: { run: { font: FONT, size: 19, color: INK }, paragraph: { spacing: { line: 245 } } } } },
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 800, bottom: 760, left: 1000, right: 1000 } } }, children }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(process.argv[2], b); console.log('wrote', process.argv[2]); });
