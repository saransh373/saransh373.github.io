/* =============================================================
   Renders the page from DATA (js/data.js). No dependencies.
   You shouldn't need to edit this file to change content.
   ============================================================= */
(function () {
  'use strict';

  if (typeof DATA === 'undefined') {
    console.error('data.js did not load — check the <script> order in index.html.');
    return;
  }

  /* ---------------- helpers ---------------- */

  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const escapeHtml = (value) =>
    String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // **bold** → <strong>bold</strong>, applied after escaping.
  const withBold = (text) =>
    escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const get = (path) =>
    path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), DATA);

  const list = (value) => (Array.isArray(value) ? value : []);

  /* ---------------- simple text bindings ---------------- */

  function applyBindings() {
    $$('[data-bind]').forEach((el) => {
      const value = get(el.dataset.bind);
      if (value != null && value !== '') el.textContent = value;
    });

    const { profile, contact } = DATA;

    document.title = `${profile.name} — ${profile.role}`;

    const resume = $('#resume-link');
    if (profile.resumeUrl) {
      resume.href = profile.resumeUrl;
    } else {
      resume.remove();
    }

    const mail = $('#contact-mail');
    if (profile.email) mail.href = `mailto:${profile.email}`;
    else mail.remove();

    // "stack=[...]" line in the hero code card: first skill from the first two groups.
    const stack = list(DATA.skills).slice(0, 2).map((g) => list(g.items)[0]).filter(Boolean);
    const codeStack = $('#code-stack');
    if (codeStack && stack.length) {
      codeStack.textContent = '[' + stack.map((s) => `"${s}"`).join(', ') + ']';
    }

    $('#year').textContent = String(new Date().getFullYear());

    if (contact && !contact.heading) $('.contact__title').remove();
  }

  /* ---------------- head: canonical, social tags, structured data ---------------- */

  function applyMeta() {
    const { profile, site } = DATA;
    const base = (site && site.url) || '';
    const absolute = (path) =>
      !path ? '' : /^https?:/i.test(path) ? path : base.replace(/\/+$/, '/') + path.replace(/^\/+/, '');

    const title = `${profile.name} — ${profile.role}`;
    const description = profile.tagline || '';

    const setMeta = (selector, value) => {
      const el = $(selector);
      if (el && value) el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="author"]', profile.name);

    if (base) {
      const canonical = $('link[rel="canonical"]');
      if (canonical) canonical.href = base;
      setMeta('meta[property="og:url"]', base);
      setMeta('meta[property="og:image"]', absolute(site.ogImage));
    }

    // Person schema — helps search engines connect the site to your profiles.
    const ld = $('#ld-person');
    if (!ld) return;

    ld.textContent = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role,
        description: description,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        url: base || undefined,
        image: base ? absolute(DATA.site.ogImage) : undefined,
        address: profile.location ? { '@type': 'PostalAddress', name: profile.location } : undefined,
        knowsAbout: list(DATA.skills).flatMap((g) => list(g.items)),
        sameAs: list(DATA.socials).map((s) => s.url).filter(Boolean),
      },
      null,
      2
    );
  }

  /* ---------------- sections ---------------- */

  function renderSocials() {
    const html = list(DATA.socials)
      .map((s) => {
        const external = /^https?:/i.test(s.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<li><a href="${escapeHtml(s.url)}"${external}>${escapeHtml(s.label)}</a></li>`;
      })
      .join('');

    ['#socials', '#socials-footer'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      if (html) el.innerHTML = html;
      else el.remove();
    });
  }

  function renderStats() {
    const el = $('#stats');
    const stats = list(DATA.stats);
    if (!stats.length) return el.remove();

    el.innerHTML = stats
      .map((s) => `<li><b>${escapeHtml(s.value)}</b><span>${escapeHtml(s.label)}</span></li>`)
      .join('');
  }

  function renderAbout() {
    const el = $('#about-body');
    const paras = list(DATA.about);
    if (!paras.length) return $('#about').remove();

    el.innerHTML = paras.map((p) => `<p>${withBold(p)}</p>`).join('');
  }

  function renderSkills() {
    const el = $('#skills-grid');
    const groups = list(DATA.skills);
    if (!groups.length) return $('#skills').remove();

    el.innerHTML = groups
      .map(
        (g) => `
      <div class="skill-group reveal">
        <h3>${escapeHtml(g.group)}</h3>
        <ul class="chips">
          ${list(g.items).map((i) => `<li class="chip">${escapeHtml(i)}</li>`).join('')}
        </ul>
      </div>`
      )
      .join('');
  }

  const LINK_LABELS = {
    repo: 'Code',
    demo: 'Live demo',
    notebook: 'Notebook',
    paper: 'Paper',
    post: 'Write-up',
  };

  function projectCard(project) {
    const metrics = list(project.metrics)
      .map((m) => `<li class="metric"><b>${escapeHtml(m.value)}</b><span>${escapeHtml(m.label)}</span></li>`)
      .join('');

    const tags = list(project.tags)
      .map((t) => `<li class="tag">${escapeHtml(t)}</li>`)
      .join('');

    const links = Object.entries(project.links || {})
      .filter(([, url]) => url)
      .map(
        ([kind, url]) =>
          `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(LINK_LABELS[kind] || kind)}</a>`
      )
      .join('');

    const thumb = project.image
      ? `<img class="card__thumb" src="${escapeHtml(project.image)}" alt="" loading="lazy" decoding="async">`
      : '';

    return `
      <article class="card reveal${project.featured ? ' is-featured' : ''}"
               data-tags="${escapeHtml(list(project.tags).join('|'))}">
        ${thumb}
        <div class="card__top">
          <h3 class="card__title">${escapeHtml(project.title)}</h3>
          ${project.featured ? '<span class="card__badge">Featured</span>' : ''}
        </div>
        <p class="card__blurb">${escapeHtml(project.blurb)}</p>
        ${metrics ? `<ul class="metrics">${metrics}</ul>` : ''}
        ${tags ? `<ul class="card__tags">${tags}</ul>` : ''}
        ${links ? `<div class="card__links">${links}</div>` : ''}
      </article>`;
  }

  function renderProjects() {
    const projects = list(DATA.projects);
    if (!projects.length) return $('#projects').remove();

    // Featured first, original order preserved within each bucket.
    const ordered = projects
      .map((p, i) => ({ p, i }))
      .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || a.i - b.i)
      .map((x) => x.p);

    $('#project-grid').innerHTML = ordered.map(projectCard).join('');

    // A filter is only useful if it narrows to more than one project, so tags used
    // once are left off the row. If that leaves almost nothing, show them all.
    const counts = new Map();
    projects.forEach((p) => list(p.tags).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));

    const byName = (a, b) => a.localeCompare(b);
    const shared = Array.from(counts.keys()).filter((t) => counts.get(t) > 1).sort(byName);
    const tags = shared.length >= 3 ? shared : Array.from(counts.keys()).sort(byName);

    $('#filters').innerHTML = ['All', ...tags]
      .map(
        (tag, index) =>
          `<button class="filter" type="button" data-tag="${escapeHtml(tag)}" aria-pressed="${index === 0}">${escapeHtml(tag)}</button>`
      )
      .join('');

    $('#filters').addEventListener('click', (event) => {
      const button = event.target.closest('.filter');
      if (!button) return;

      $$('#filters .filter').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

      const tag = button.dataset.tag;
      let shown = 0;

      $$('#project-grid .card').forEach((card) => {
        const match = tag === 'All' || card.dataset.tags.split('|').includes(tag);
        card.hidden = !match;
        if (match) shown++;
      });

      $('#projects-empty').hidden = shown > 0;
    });
  }

  function jobItem(job, isEducation) {
    const points = list(job.points)
      .map((p) => `<li>${withBold(p)}</li>`)
      .join('');

    return `
      <li class="reveal">
        <p class="job__period">${escapeHtml(job.period)}${isEducation ? ' · Education' : ''}</p>
        <h3 class="job__role">${escapeHtml(job.role)}</h3>
        <p class="job__org">${escapeHtml(job.org)}</p>
        ${points ? `<ul class="job__points">${points}</ul>` : ''}
      </li>`;
  }

  function renderTimeline() {
    const jobs = list(DATA.experience);
    const education = list(DATA.education);
    if (!jobs.length && !education.length) return $('#experience').remove();

    $('#timeline').innerHTML =
      jobs.map((j) => jobItem(j, false)).join('') +
      education.map((e) => jobItem(e, true)).join('');
  }

  function renderWriting() {
    const items = list(DATA.writing);
    if (!items.length) return; // section stays hidden

    $('#writing-list').innerHTML = items
      .map(
        (w) => `
      <li class="reveal">
        <a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">
          <time datetime="${escapeHtml(w.date)}">${escapeHtml(w.date)}</time>
          <span>${escapeHtml(w.title)}</span>
          ${w.where ? `<span class="writing__where">${escapeHtml(w.where)}</span>` : ''}
        </a>
      </li>`
      )
      .join('');

    $('#writing').hidden = false;
  }

  /* ---------------- behaviour ---------------- */

  function initTheme() {
    const meta = $('meta[name="theme-color"]');

    // Keeps the mobile browser chrome matching the page.
    const syncThemeColor = () => {
      if (!meta) return;
      meta.setAttribute('content', document.documentElement.dataset.theme === 'dark' ? '#0b0e14' : '#ffffff');
    };

    syncThemeColor();

    $('#theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      syncThemeColor();
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* private mode — the choice just won't persist */
      }
    });
  }

  function initMobileNav() {
    const burger = $('#nav-burger');
    const menu = $('#nav-menu');
    if (!burger || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    burger.addEventListener('click', () => {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    // Tapping a link navigates, so close behind it.
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (burger.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false);
      burger.focus();
    });

    document.addEventListener('click', (event) => {
      if (burger.getAttribute('aria-expanded') !== 'true') return;
      if (event.target.closest('#nav-menu') || event.target.closest('#nav-burger')) return;
      setOpen(false);
    });

    // Widening past the breakpoint shows the links inline again — drop the panel state.
    const wide = window.matchMedia('(min-width: 901px)');
    const onChange = (event) => { if (event.matches) setOpen(false); };
    if (typeof wide.addEventListener === 'function') wide.addEventListener('change', onChange);
    else if (typeof wide.addListener === 'function') wide.addListener(onChange); // older Safari
  }

  function initCopyEmail() {
    const button = $('#copy-email');
    const email = DATA.profile.email;
    if (!button) return;
    if (!email || !navigator.clipboard) return button.remove();

    const label = $('.copy-label', button);
    let timer = null;

    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        button.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 2000);
      } catch (e) {
        if (label) label.textContent = 'Press Ctrl+C';
      }
    });
  }

  function initNav() {
    const nav = $('#nav');
    const links = $$('.nav__links a');
    const targets = links
      .map((link) => ({ link, section: document.querySelector(link.hash) }))
      .filter((t) => t.section);

    const onScroll = () => {
      nav.classList.toggle('is-stuck', window.scrollY > 8);

      let current = null;
      targets.forEach((t) => {
        if (t.section.getBoundingClientRect().top <= 140) current = t.link;
      });

      links.forEach((l) => l.classList.toggle('is-active', l === current));
    };

    let queued = false;
    window.addEventListener(
      'scroll',
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          onScroll();
        });
      },
      { passive: true }
    );

    onScroll();
  }

  function initReveal() {
    const items = $$('.reveal');

    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------------- go ---------------- */

  applyBindings();
  applyMeta();
  renderSocials();
  renderStats();
  renderAbout();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderWriting();
  initTheme();
  initNav();
  initMobileNav();
  initCopyEmail();
  initReveal();
})();
