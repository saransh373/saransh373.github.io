/* =============================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Everything on the page is rendered from the object below.
   Replace the placeholder values, delete what you don't want.
   Any section left as an empty array [] hides itself.
   ============================================================= */

const DATA = {

  /* ---------- Site-level settings ----------
     url  → your live address. Used for the canonical link, the social-preview
            tags and sitemap.xml. Keep the trailing slash.
            User site:    https://saransshh.github.io/
            Project site: https://saransshh.github.io/portfolio/
     ogImage → path to the 1200x630 social preview card.                      */
  site: {
    url: 'https://saransshh.github.io/',
    ogImage: 'assets/og.png',
  },

  /* ---------- Who you are ---------- */
  profile: {
    name: 'Your Name',
    shortName: 'Your Name',            // shown in the sticky nav
    role: 'Machine Learning Engineer',
    focus: 'applied ML',               // used in the code card
    location: 'City, Country',
    availability: 'Open to ML / Data roles',
    tagline: 'I build models that survive contact with production data — from messy ingestion to a monitored endpoint.',
    email: 'you@example.com',
    resumeUrl: 'assets/resume.pdf',    // drop your PDF in assets/ (or link elsewhere)
  },

  /* ---------- Small numbers in the hero card ----------
     Keep to 3. Use whatever you can honestly claim.        */
  stats: [
    { value: '4+',  label: 'Years' },
    { value: '12',  label: 'Models shipped' },
    { value: '1.2B', label: 'Rows processed' },
  ],

  /* ---------- About: one string per paragraph ----------
     **double asterisks** render as bold.                   */
  about: [
    'I work on the unglamorous half of machine learning: the part where a notebook that scored 0.94 offline has to keep scoring well on Tuesday, on live traffic, with a feature that silently went null. My background is **statistics and software engineering**, and I like problems where the data is the hard part.',
    'Most recently I have been working on tabular and NLP models — gradient boosting where it wins, transformers where it earns its cost — with a strong bias toward reproducible pipelines, tracked experiments, and evaluation that reflects the actual decision being made.',
    'Outside of work I write about evaluation design and read more papers than I implement.',
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: 'Languages',      items: ['Python', 'SQL', 'R', 'Bash'] },
    { group: 'ML & DL',        items: ['PyTorch', 'scikit-learn', 'XGBoost', 'LightGBM', 'Hugging Face', 'statsmodels'] },
    { group: 'Data',           items: ['pandas', 'Polars', 'Spark', 'dbt', 'Airflow', 'DuckDB'] },
    { group: 'MLOps & deploy', items: ['MLflow', 'Docker', 'FastAPI', 'AWS SageMaker', 'GitHub Actions'] },
    { group: 'Viz & reporting',items: ['Matplotlib', 'Plotly', 'Streamlit', 'Tableau'] },
  ],

  /* ---------- Projects ----------
     featured: true  → highlighted border + "Featured" badge
     metrics: 0–3 short results. This is what makes a
              data/ML portfolio credible — prefer numbers.
     links:   any subset of repo / demo / notebook / paper / post
     tags:    also become the filter buttons                */
  projects: [
    {
      title: 'Churn Early-Warning Model',
      featured: true,
      blurb: 'Gradient-boosted survival model that flags at-risk subscription accounts 30 days out, with SHAP-based reason codes the retention team actually reads.',
      metrics: [
        { value: '0.87', label: 'ROC AUC' },
        { value: '-18%', label: 'Churn' },
        { value: '2.4M', label: 'Accounts' },
      ],
      tags: ['XGBoost', 'Python', 'SHAP', 'Tabular'],
      links: {
        repo: 'https://github.com/saransshh/churn-early-warning',
        notebook: 'https://nbviewer.org/github/saransshh/churn-early-warning/blob/main/notebooks/eda.ipynb',
      },
    },
    {
      title: 'Support Ticket Router',
      featured: true,
      blurb: 'Fine-tuned transformer that routes inbound tickets to the right queue, served behind FastAPI with a confidence threshold that hands ambiguous cases to a human.',
      metrics: [
        { value: '94.1%', label: 'Top-1 acc' },
        { value: '41ms', label: 'p95 latency' },
      ],
      tags: ['PyTorch', 'NLP', 'Hugging Face', 'FastAPI', 'Docker'],
      links: {
        repo: 'https://github.com/saransshh/ticket-router',
        demo: 'https://saransshh.github.io/ticket-router-demo/',
      },
    },
    {
      title: 'Retail Demand Forecasting',
      blurb: 'Hierarchical forecasting across 800 SKUs and 40 stores, reconciled bottom-up, benchmarked honestly against a seasonal-naive baseline.',
      metrics: [
        { value: '11.3%', label: 'MAPE' },
        { value: '-23%', label: 'vs baseline' },
      ],
      tags: ['Time series', 'LightGBM', 'Polars', 'Airflow'],
      links: { repo: 'https://github.com/saransshh/demand-forecast' },
    },
    {
      title: 'Feature Store Pipeline',
      blurb: 'dbt + Airflow pipeline producing point-in-time-correct training tables, with backfills that do not leak the future into the past.',
      metrics: [
        { value: '1.2B', label: 'Rows / day' },
        { value: '99.7%', label: 'SLA met' },
      ],
      tags: ['dbt', 'Airflow', 'SQL', 'Spark'],
      links: { repo: 'https://github.com/saransshh/feature-pipeline' },
    },
    {
      title: 'Image QC Classifier',
      blurb: 'CNN that catches defective parts on an assembly line, trained on a deliberately small labelled set with heavy augmentation and active learning.',
      metrics: [
        { value: '0.96', label: 'Recall' },
        { value: '1.8k', label: 'Labels used' },
      ],
      tags: ['PyTorch', 'Computer vision', 'Active learning'],
      links: {
        repo: 'https://github.com/saransshh/image-qc',
        paper: 'https://arxiv.org/abs/0000.00000',
      },
    },
    {
      title: 'Experiment Analysis Toolkit',
      blurb: 'Small Python library for A/B test readouts: sequential testing, CUPED variance reduction, and plots that make the uncertainty impossible to ignore.',
      metrics: [{ value: '340', label: 'GitHub stars' }],
      tags: ['Python', 'Statistics', 'Causal inference'],
      links: {
        repo: 'https://github.com/saransshh/experiment-toolkit',
        post: 'https://your-blog.example.com/cuped-explained',
      },
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      period: '2024 — Present',
      role: 'Machine Learning Engineer',
      org: 'Company Name',
      points: [
        'Own the churn and lifetime-value models end to end, from feature pipeline to monitored endpoint.',
        'Cut retraining time from 9 hours to 40 minutes by moving feature generation to Polars and caching intermediates.',
        'Set up the model monitoring that now catches feature drift before the business notices it.',
      ],
    },
    {
      period: '2022 — 2024',
      role: 'Data Scientist',
      org: 'Previous Company',
      points: [
        'Built the demand forecasting system used for weekly purchasing decisions across 40 stores.',
        'Introduced experiment review standards that stopped three underpowered launches.',
      ],
    },
    {
      period: '2021 — 2022',
      role: 'Data Analyst',
      org: 'First Company',
      points: [
        'Replaced a fragile spreadsheet reporting process with a dbt model and a Tableau layer.',
      ],
    },
  ],

  /* ---------- Education (rendered at the end of the timeline) ---------- */
  education: [
    {
      period: '2017 — 2021',
      role: 'BSc Statistics & Computer Science',
      org: 'University Name',
      points: ['Thesis on calibration of probabilistic classifiers under class imbalance.'],
    },
  ],

  /* ---------- Writing / talks. Empty array hides the section. ---------- */
  writing: [
    { title: 'Your offline metric is lying to you', date: '2026-05', where: 'Blog', url: 'https://your-blog.example.com/offline-metrics' },
    { title: 'Point-in-time correctness, explained with a spreadsheet', date: '2026-02', where: 'Blog', url: 'https://your-blog.example.com/point-in-time' },
  ],

  /* ---------- Links. Delete any line you don't use. ---------- */
  socials: [
    { label: 'GitHub',          url: 'https://github.com/saransshh' },
    { label: 'LinkedIn',        url: 'https://linkedin.com/in/your-handle' },
    { label: 'Kaggle',          url: 'https://kaggle.com/your-handle' },
    { label: 'Google Scholar',  url: 'https://scholar.google.com/citations?user=XXXX' },
  ],

  /* ---------- Contact block ---------- */
  contact: {
    heading: 'Let’s talk about data.',
    blurb: 'Happy to talk through a modelling problem, a messy dataset, or an open role. I reply to everything that is not a recruiter template.',
  },
};
