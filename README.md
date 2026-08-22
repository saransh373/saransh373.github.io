# Portfolio

A static, dependency-free portfolio site for a data / ML profile. No build step, no npm —
GitHub Pages serves the files exactly as they are in the repo.

```
portfolio/
├── index.html        structure only (you rarely touch this)
├── 404.html          styled not-found page
├── .nojekyll         tells GitHub Pages to skip Jekyll processing
├── css/style.css     all styling, light + dark themes via CSS variables
├── js/data.js        ← ALL YOUR CONTENT LIVES HERE
├── js/main.js        renders the page from data.js
└── assets/           put resume.pdf, images, favicon here
```

## 1. Fill in your content

Open [js/data.js](js/data.js) and replace the placeholders. That single file drives the whole
page: name, role, about text, skills, projects, experience, education, writing and links.

Notes:

- **Any section with an empty array hides itself.** Set `writing: []` and the Writing section
  disappears; the same holds for `education`, `stats`, `socials` and `experience`.
- **Project `metrics` are what make an ML portfolio credible.** Prefer `0.87 ROC AUC` and
  `41ms p95 latency` over adjectives. Keep it to three per project.
- **`featured: true`** gives a project an accent border and a "Featured" badge, and floats it
  to the top of the grid.
- **`tags` double as the filter buttons** above the project grid — they are collected
  automatically, so keep the spelling consistent across projects.
- **`links`** accepts any subset of `repo`, `demo`, `notebook`, `paper`, `post`.
  For notebooks, an `nbviewer.org` URL renders far better than a raw GitHub link.
- In `about` and job `points`, `**double asterisks**` render as bold.
- Drop your résumé at `assets/resume.pdf`, or point `profile.resumeUrl` anywhere else.
  Set it to `''` to remove the button.

## 2. Preview locally

Just open `index.html` in a browser — everything works from the filesystem, since the data is a
plain script rather than a `fetch()`. If you have Python installed and prefer a real server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## 3. Publish to GitHub Pages

Pick one of the two URL shapes:

| Repo name              | Live URL                              |
| ---------------------- | ------------------------------------- |
| `saransshh.github.io` | `https://saransshh.github.io/`    |
| `portfolio`            | `https://saransshh.github.io/portfolio/` |

The first is the "user site" and is the better choice for a personal portfolio.

Create an **empty** repo on GitHub with that name (no README, no .gitignore), then:

```bash
git init
git add -A
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/saransshh/saransshh.github.io.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Build and deployment**, set *Source* to
**Deploy from a branch**, branch `main`, folder `/ (root)`, and Save. The site is live in
about a minute, and every later `git push` redeploys it.

> If you used the `portfolio` repo name instead, change the `href="/"` in
> [404.html](404.html) to `href="/portfolio/"` so the fallback link stays inside your site.

## 4. Optional polish

- **Custom domain** — add a `CNAME` file containing just `yourdomain.com`, then point a DNS
  `CNAME` record at `saransshh.github.io`. Enable *Enforce HTTPS* in Settings → Pages.
- **Social preview image** — save a 1200×630 PNG as `assets/og.png` and add
  `<meta property="og:image" content="https://saransshh.github.io/assets/og.png">`
  to the `<head>` of `index.html`.
- **Colors** — every color is a CSS variable at the top of [css/style.css](css/style.css).
  Change `--accent` in both the `:root` and `:root[data-theme='dark']` blocks and the whole
  site follows.
- **Analytics** — GitHub Pages gives you no stats. A privacy-friendly option like Plausible or
  GoatCounter is one `<script>` tag in the `<head>`.

## One tradeoff worth knowing

Page content is rendered client-side from `data.js`, which is what lets you edit one file
instead of hand-editing markup. The cost: with JavaScript disabled the page body is empty.
This does not affect Google (it executes JS) or link previews on LinkedIn/Twitter/Slack (the
`og:` tags are static HTML in the `<head>`). If you want the content in the HTML source
anyway, open the finished site, copy the rendered `<main>` out of devtools, and paste it into
`index.html` in place of the empty containers — the JS will simply overwrite it on load.

## Accessibility & performance notes

The page ships with a skip link, focus-visible outlines, semantic landmarks, `aria-pressed`
filter buttons, and honors `prefers-reduced-motion` and `prefers-color-scheme`. Total payload
is roughly 40 KB excluding fonts; the two Google Fonts are the only external requests, and the
CSS falls back to system fonts if they are blocked.
