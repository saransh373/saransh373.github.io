# Portfolio

A static, dependency-free portfolio site for a data / ML profile. No build step, no npm —
GitHub Pages serves the files exactly as they are in the repo.

```
portfolio/
├── index.html        structure only (you rarely touch this)
├── 404.html          styled not-found page
├── .nojekyll         tells GitHub Pages to skip Jekyll processing
├── robots.txt        allows crawling, points at the sitemap
├── sitemap.xml       one entry; update the URL if you rename the repo
├── css/style.css     all styling, light + dark themes via CSS variables
├── js/data.js        ← ALL YOUR CONTENT LIVES HERE
├── js/main.js        renders the page from data.js
└── assets/
    ├── og.html       editable template for the social preview card
    ├── og.png        generated 1200x630 preview image
    └── resume.pdf    ← add this yourself
```

What the site does out of the box: light/dark theme with a toggle that remembers the choice,
a collapsing mobile menu, tag filtering on the project grid, scroll-spy nav highlighting,
scroll-reveal animations, copy-to-clipboard on the contact email, `Person` structured data for
search engines, and a print stylesheet.

## 1. Fill in your content

Open [js/data.js](js/data.js) and replace the placeholders. That single file drives the whole
page: name, role, about text, skills, projects, experience, education, writing and links.

Notes:

- **Set `site.url` first.** It drives the canonical link, the social-preview tags and the
  `Person` structured data. Use `https://saransh373.github.io/` for a user site, or
  `https://saransh373.github.io/portfolio/` for a project site. Keep the trailing slash.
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
- **`image`** is optional per project — add `image: 'assets/projects/churn.png'` and the card
  grows a 16:9 screenshot at the top. Cards without it simply have no image, so you can mix.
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
| `saransh373.github.io` | `https://saransh373.github.io/`    |
| `portfolio`            | `https://saransh373.github.io/portfolio/` |

The first is the "user site" and is the better choice for a personal portfolio.

Create an **empty** repo on GitHub with that name (no README, no .gitignore), then:

```bash
git init
git add -A
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/saransh373/saransh373.github.io.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Build and deployment**, set *Source* to
**Deploy from a branch**, branch `main`, folder `/ (root)`, and Save. The site is live in
about a minute, and every later `git push` redeploys it.

> If you used the `portfolio` repo name instead, change the `href="/"` in
> [404.html](404.html) to `href="/portfolio/"` so the fallback link stays inside your site.

## 4. Optional polish

- **Custom domain** — add a `CNAME` file containing just `yourdomain.com`, then point a DNS
  `CNAME` record at `saransh373.github.io`. Enable *Enforce HTTPS* in Settings → Pages.
- **Social preview image** — `assets/og.png` already exists and is wired up. To refresh it
  after changing your name or role, edit the text in [assets/og.html](assets/og.html) and
  re-render it with the Chrome you already have:

  ```bash
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu \
    --hide-scrollbars --virtual-time-budget=8000 --window-size=1200,630 \
    --screenshot="D:/GH/portfolio/assets/og.png" \
    "file:///D:/GH/portfolio/assets/og.html"
  ```

  Previews are cached hard by LinkedIn and X — use their post-inspector / card-validator tools
  to force a refresh after you change it.
- **Rename check** — if you use a repo name other than `saransh373.github.io`, update the URL in
  `sitemap.xml`, `robots.txt`, `site.url` in `data.js`, and the `href="/"` in `404.html`.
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
