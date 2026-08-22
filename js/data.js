/* =============================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Everything on the page renders from the object below.

   Content sourced from Saransh_Sharma_Master_Resume_Comprehensive.pdf.
   Every figure here traces back to that document — if you change a
   number, change it there too so the two never disagree.

   Any section left as an empty array [] hides itself.
   ============================================================= */

const DATA = {

  /* ---------- Site-level settings ----------
     url  → your live address. Drives the canonical link, social-preview
            tags and JSON-LD. Keep the trailing slash.
     ogImage → path to the 1200x630 social preview card.                */
  site: {
    url: 'https://saransh373.github.io/',
    ogImage: 'assets/og.png',
  },

  /* ---------- Who you are ---------- */
  profile: {
    name: 'Saransh Sharma',
    shortName: 'Saransh',
    role: 'Data Analyst · Automation & Agentic AI',
    focus: 'BI & agentic automation',    // used in the code card
    location: 'Mohali, Punjab, India',
    availability: 'Open to data & automation roles',
    tagline: 'I build the dashboards people actually make decisions from, and the agentic automation that removes the manual work sitting behind them.',
    email: 'saransh373@gmail.com',
    resumeUrl: '',                       // see MEMORY.md — decide which variant to publish
  },

  /* ---------- Small numbers in the hero card ---------- */
  stats: [
    { value: '2.5+', label: 'Years' },
    { value: '10+',  label: 'Dashboards' },
    { value: '30+',  label: 'KPIs tracked' },
  ],

  /* ---------- About: one string per paragraph ----------
     **double asterisks** render as bold.                   */
  about: [
    'I am a data analyst embedded full-time with a **US-based HELOC FinTech client**, where I own BI reporting, SQL data quality, and the automation layer underneath both. Day to day that means Apache Superset dashboards over Snowflake, complex SQL across four data sources, and catching discrepancies before they reach anyone’s report.',
    'The half I enjoy most is **agentic automation**. I design and deploy n8n workflows wired to Gemini, GPT and Claude APIs that handle compliance monitoring, complaint triage, incident analysis and document processing. I am the sole architect of the company’s n8n CI/CD infrastructure — a PR-gated deployment pipeline with dev and production instances, built to replace direct-to-production editing.',
    'I work with AI coding agents rather than around them: Claude Code, Cursor and Codex are how I write, debug and ship internal tooling. Background is a **B.Tech in Electrical Engineering** (GPA 8.12), and I ranked 1st of 50 in a data analytics internship with a perfect 290/290.',
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: 'Languages & querying', items: ['SQL / T-SQL', 'Python', 'Pandas', 'NumPy'] },
    { group: 'BI & visualisation',   items: ['Apache Superset', 'Tableau', 'Power BI', 'Advanced Excel'] },
    { group: 'Data & cloud',         items: ['Snowflake', 'AWS S3', 'Google Sheets'] },
    { group: 'Automation & CI/CD',   items: ['n8n', 'GitHub Actions', 'Webhooks', 'Retool'] },
    { group: 'AI & LLM',             items: ['Gemini API', 'GPT', 'Claude API', 'RAG', 'Multi-agent', 'OCR'] },
    { group: 'AI-assisted dev',      items: ['Claude Code', 'Cursor', 'Codex'] },
    { group: 'APIs & integrations',  items: ['Zendesk', 'Asana', 'Slack', 'GitHub', 'Gmail', 'Google Drive', 'AWS SNS'] },
    { group: 'Domain',               items: ['HELOC / lending ops', 'AAN compliance'] },
  ],

  /* ---------- Projects ----------
     These are internal client systems, so there are no public repos to
     link — `links: {}` is deliberate, not an oversight. Add links only
     for work that genuinely has a public URL.                          */
  projects: [
    {
      title: 'n8n CI/CD & PR Automation',
      featured: true,
      blurb: 'Sole architect of a PR-gated deployment pipeline for n8n workflows — dev environment, PR review, automated gate checks, then production. Replaced a process with no formal review at all, and included a full server migration to dual dev/prod instances.',
      metrics: [
        { value: '10–20', label: 'Deploys / week' },
        { value: '2', label: 'Environments' },
      ],
      tags: ['n8n', 'GitHub Actions', 'DevOps'],
      links: {},
    },
    {
      title: 'GitHub Debug Bot',
      featured: true,
      blurb: 'Production root-cause diagnostic tool that cross-references live database state against codebase logic to surface discrepancies in real time. Adopted as the team’s default incident triage tool.',
      metrics: [
        { value: '<15 min', label: 'From 4–8 hrs' },
      ],
      tags: ['Python', 'Snowflake', 'SQL', 'LLM', 'n8n'],
      links: {},
    },
    {
      title: 'Procedure RAG Bot',
      featured: true,
      blurb: 'Retrieval-augmented generation pipeline indexing internal procedure documentation from Google Drive, surfaced through a Slack interface so answers arrive where the team already works.',
      metrics: [
        { value: '<3 min', label: 'From 30–40 min' },
      ],
      tags: ['RAG', 'Gemini API', 'Slack', 'Python'],
      links: {},
    },
    {
      title: 'Complaint Analyzer & Prediction Bot',
      blurb: 'Automated complaint intake, LLM-based classification and routing across Zendesk and Gmail channels, with the analysis tooling that showed where the volume was actually coming from.',
      metrics: [
        { value: '~400', label: 'From ~1,000 / wk' },
      ],
      tags: ['Python', 'LLM', 'Gemini API', 'Zendesk'],
      links: {},
    },
    {
      title: 'Operational KPI Dashboards',
      blurb: 'Built and maintain the Superset reporting layer used across operations, compliance and finance, standardising metric definitions so the same KPI means the same thing in every dashboard.',
      metrics: [
        { value: '30+', label: 'KPIs' },
        { value: '20+', label: 'Stakeholders' },
      ],
      tags: ['Apache Superset', 'Snowflake', 'SQL'],
      links: {},
    },
    {
      title: 'ETL & Data Reconciliation',
      blurb: 'Multi-source ETL pipeline consolidating Snowflake, AWS S3 and Google Sheets into a single validated reporting layer, with SQL validation logic that catches discrepancies before they reach downstream reports.',
      metrics: [
        { value: '20–50', label: 'Caught / quarter' },
        { value: '~60%', label: 'Less effort' },
      ],
      tags: ['Python', 'SQL', 'Snowflake', 'AWS S3'],
      links: {},
    },
    {
      title: 'Compliance Monitoring Tracker',
      blurb: 'Automated tracking of regulatory Adverse Action Notices against fixed deadlines, with proactive at-risk alerting rather than after-the-fact reporting.',
      metrics: [
        { value: '500+', label: 'Notices / month' },
        { value: 'Zero', label: 'Missed deadlines' },
      ],
      tags: ['SQL', 'Snowflake', 'n8n'],
      links: {},
    },
    {
      title: 'Intelligent Document Processing',
      blurb: 'OCR and LLM pipeline that extracts and validates structured data from unstructured financial PDFs — income statements, trust deeds — replacing line-by-line manual audit.',
      metrics: [
        { value: '~60%', label: 'Less audit effort' },
      ],
      tags: ['Python', 'Gemini API', 'OCR', 'LLM'],
      links: {},
    },
    {
      title: 'SEV Analysis Bot',
      blurb: 'Multi-agent pipeline pulling live data from Snowflake, Asana and Zendesk to automate severity-incident analysis, producing a risk confidence score per incident.',
      metrics: [
        { value: '0–5', label: 'Risk score' },
      ],
      tags: ['Multi-agent', 'Snowflake', 'Zendesk', 'Asana'],
      links: {},
    },
    {
      title: 'FEMA Address Verification Bot',
      blurb: 'Automated verification of property addresses against FEMA flood-zone reference data, turning a manual lookup into a reviewed exception queue.',
      metrics: [
        { value: '500–1k', label: 'Addresses / month' },
      ],
      tags: ['Python', 'n8n', 'Gemini API'],
      links: {},
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      period: 'Dec 2023 — Present',
      role: 'Data Analyst (AI-Enabled)',
      org: 'LNP Infotech · embedded with a US-based HELOC FinTech client',
      points: [
        'Built and maintain 10+ Apache Superset dashboards tracking 30+ KPIs for 20+ stakeholders across operations, compliance and finance.',
        'Write complex SQL — CTEs, window functions, multi-table joins — across 4 Snowflake sources, catching 20–50 discrepancies per quarter before they reach downstream reporting.',
        'Architected and lead a PR-gated n8n deployment pipeline, and solely owned a full server migration to dual dev/prod infrastructure.',
        'Designed and deployed 10+ agentic AI workflows automating operational reporting, compliance monitoring and queue intelligence.',
        'Reduced manual reporting and audit effort by ~60% through ETL automation across Snowflake, AWS S3 and Google Sheets.',
      ],
    },
    {
      period: 'May 2023 — Sep 2023',
      role: 'Data Analytics Intern',
      org: 'Trainity · Remote',
      points: [
        'Completed 8 end-to-end analytics projects spanning Excel, MySQL, Python and Tableau.',
        'Ranked **1st of 50 participants** with a perfect score of 290/290.',
      ],
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      period: 'Aug 2019 — Jul 2023',
      role: 'B.Tech, Electrical Engineering — GPA 8.12/10',
      org: 'University Institute of Information Technology, Shimla',
      points: [],
    },
  ],

  /* ---------- Writing / talks ----------
     Empty, so the section hides. Shape when you add one:
       { title: 'Post title', date: '2026-05', where: 'Blog', url: 'https://…' }  */
  writing: [],

  /* ---------- Links ---------- */
  socials: [
    { label: 'GitHub', url: 'https://github.com/saransh373' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/saransh-data-analyst' },
  ],

  /* ---------- Contact block ---------- */
  contact: {
    heading: 'Let’s talk data.',
    blurb: 'Open to data analyst and automation engineering roles, and happy to talk through a reporting problem, a messy pipeline, or where agentic workflows genuinely help.',
  },
};
