/* =============================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Everything on the page is rendered from the object below.

   Right now this holds PLACEHOLDERS ONLY — no invented job history,
   no made-up metrics — so the live site claims nothing untrue while
   you fill it in. Every field shows the shape it expects.

   Any section left as an empty array [] hides itself.
   ============================================================= */

const DATA = {

  /* ---------- Site-level settings ----------
     url  → your live address. Used for the canonical link, the social-preview
            tags and sitemap.xml. Keep the trailing slash.
            User site:    https://saransh373.github.io/
            Project site: https://saransh373.github.io/portfolio/
     ogImage → path to the 1200x630 social preview card.                      */
  site: {
    url: 'https://saransh373.github.io/',
    ogImage: 'assets/og.png',
  },

  /* ---------- Who you are ---------- */
  profile: {
    name: 'Your Name',                  // ← start here
    shortName: 'Your Name',             // shown in the sticky nav
    role: 'Machine Learning Engineer',
    focus: 'applied ML',                // used in the code card
    location: 'City, Country',
    availability: 'Site under construction',
    tagline: 'One or two sentences on the kind of problems you work on and what you bring to them.',
    email: '',                          // e.g. 'you@example.com' — empty hides the contact button
    resumeUrl: '',                      // e.g. 'assets/resume.pdf' — empty hides the Résumé button
  },

  /* ---------- Small numbers in the hero card ----------
     Keep to 3, and only use figures you can defend in an interview.
     Em-dashes are placeholders — replace or set stats: [] to hide.   */
  stats: [
    { value: '—', label: 'Years' },
    { value: '—', label: 'Projects' },
    { value: '—', label: 'Rows processed' },
  ],

  /* ---------- About: one string per paragraph ----------
     **double asterisks** render as bold.                   */
  about: [
    'This is placeholder copy. Two or three short paragraphs work best here: what you actually do, the kind of data or modelling problems you like, and how you think about getting a model from a notebook to something people rely on.',
    'A second paragraph is a good place for the specifics — the domains you have worked in, the tools you reach for first, and what you are looking for next. Use **bold** for the couple of phrases you want a skimming reader to catch.',
  ],

  /* ---------- Skills ----------
     Trim these to what you would be comfortable being questioned on.  */
  skills: [
    { group: 'Languages',       items: ['Python', 'SQL'] },
    { group: 'ML & DL',         items: ['scikit-learn', 'PyTorch'] },
    { group: 'Data',            items: ['pandas', 'NumPy'] },
    { group: 'Tools',           items: ['Git', 'Jupyter'] },
  ],

  /* ---------- Projects ----------
     featured: true  → accent border, "Featured" badge, floats to the top
     metrics: 0–3 short results. Numbers are what make a data/ML
              portfolio credible — swap the em-dashes for real ones.
     links:   any subset of repo / demo / notebook / paper / post
     image:   optional 16:9 screenshot, e.g. 'assets/projects/one.png'
     tags:    also become the filter buttons (tags used by 2+ projects) */
  projects: [
    {
      title: 'First project',
      featured: true,
      blurb: 'Replace this with a short description: the problem, the data, your approach, and the outcome. Two or three sentences is plenty — link out for the detail.',
      metrics: [
        { value: '—', label: 'Your metric' },
        { value: '—', label: 'Dataset size' },
      ],
      tags: ['Python', 'scikit-learn'],
      links: {},
    },
    {
      title: 'Second project',
      blurb: 'Another placeholder. Lead with what the model or pipeline actually did rather than the tech stack — the tags below already carry the stack.',
      metrics: [{ value: '—', label: 'Your metric' }],
      tags: ['Python', 'PyTorch'],
      links: {},
    },
    {
      title: 'Third project',
      blurb: 'Add or remove cards freely — the grid reflows, and the filter row is built from whichever tags you use on two or more projects.',
      tags: ['SQL', 'pandas'],
      links: {},
    },
  ],

  /* ---------- Experience ----------
     Placeholder entries. Replace with real roles, or set experience: []
     to hide the section until you are ready.                            */
  experience: [
    {
      period: 'Year — Present',
      role: 'Your role',
      org: 'Organisation',
      points: [
        'What you owned, in one line — the system, model, or dataset you were responsible for.',
        'A result, ideally with a number attached to it.',
      ],
    },
    {
      period: 'Year — Year',
      role: 'Earlier role',
      org: 'Organisation',
      points: ['Add two or three bullets per role at most; this is not a résumé dump.'],
    },
  ],

  /* ---------- Education (rendered at the end of the timeline) ---------- */
  education: [
    {
      period: 'Year — Year',
      role: 'Your degree',
      org: 'Institution',
      points: [],
    },
  ],

  /* ---------- Writing / talks ----------
     Empty, so the Writing section is hidden. Add entries in this shape
     and it appears automatically:
       { title: 'Post title', date: '2026-05', where: 'Blog', url: 'https://…' }  */
  writing: [],

  /* ---------- Links ----------
     Only real, working links here — a dead profile link is worse than
     no link. Add LinkedIn / Kaggle / Scholar once you have the URLs.    */
  socials: [
    { label: 'GitHub', url: 'https://github.com/saransh373' },
  ],

  /* ---------- Contact block ---------- */
  contact: {
    heading: 'Get in touch',
    blurb: 'Add a line here about what you would like to hear about, then put your email in profile.email above to switch the button on.',
  },
};
