const App = {
  activeFilter: 'All',
  inkMode: false,

  init() {
    this.setupTheme();
    this.setupNav();
    Router.navigateTo('home');
    this.setupScrollObserver();
  },

  // ─── THEME ──────────────────────────────────────────────────────────────────

  setupTheme() {
    const toggle = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    toggle.textContent = saved === 'dark' ? '☀︎' : '◑';

    toggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      toggle.textContent = next === 'dark' ? '☀︎' : '◑';
    });
  },

  // ─── NAV ────────────────────────────────────────────────────────────────────

  setupNav() {
    document.getElementById('nav-articles').addEventListener('click', (e) => {
      e.preventDefault();
      if (Router.currentView !== 'home') Router.navigateTo('home');
      setTimeout(() => document.getElementById('section-articles')?.scrollIntoView({ behavior: 'smooth' }), 300);
    });

    document.getElementById('nav-notes').addEventListener('click', (e) => {
      e.preventDefault();
      if (Router.currentView !== 'home') Router.navigateTo('home');
      setTimeout(() => document.getElementById('section-notes')?.scrollIntoView({ behavior: 'smooth' }), 300);
    });

    document.getElementById('nav-about').addEventListener('click', (e) => {
      e.preventDefault();
      if (Router.currentView !== 'home') Router.navigateTo('home');
      setTimeout(() => document.getElementById('section-cta')?.scrollIntoView({ behavior: 'smooth' }), 300);
    });

    document.getElementById('nav-logo').addEventListener('click', (e) => {
      e.preventDefault();
      Router.navigateTo('home');
    });

    // Sticky nav shadow
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.nav');
      nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    });
  },

  // ─── HOME ───────────────────────────────────────────────────────────────────

  renderHome() {
    const featured = POSTS.find(p => p.featured);
    const articles = POSTS.filter(p => p.type === 'article' && !p.featured);
    const notes = POSTS.filter(p => p.type === 'note');
    const tags = ['All', ...new Set(POSTS.filter(p => p.type === 'article').map(p => p.tag))];

    document.getElementById('main-content').innerHTML = `
      <!-- HERO -->
      <section class="hero">
        <div class="hero__label">Est. 2025 · Frontend · Design</div>
        <h1 class="hero__heading">Frontend craft,<br>design & the<br><em>work between.</em></h1>
        <p class="hero__sub">By Feyisara — frontend engineer & designer writing about luxury UI,<br>vanilla JavaScript, and client work that commands premium rates.</p>
        <div class="hero__line"></div>
      </section>

      <!-- FEATURED -->
      <section class="featured">
        <div class="section-label">Featured</div>
        <div class="featured__card reveal" onclick="App.openPost(${featured.id})">
          <div class="featured__img-wrap">
            <img src="${featured.image}" alt="${featured.title}" loading="lazy" onerror="this.parentElement.style.background='var(--cream-deep)'">
          </div>
          <div class="featured__body">
            <span class="tag tag--${featured.tagColor}">${featured.tag}</span>
            <h2 class="featured__title">${featured.title}</h2>
            <p class="featured__excerpt">${featured.excerpt}</p>
            <div class="featured__meta">${featured.readTime} min read · ${this.formatDate(featured.date)}</div>
            <span class="read-link">Read article →</span>
          </div>
        </div>
      </section>

      <!-- ARTICLES -->
      <section class="articles" id="section-articles">
        <div class="section-header">
          <div class="section-label">Articles</div>
          <div class="filter-bar">
            ${tags.map(t => `
              <button class="filter-btn ${t === this.activeFilter ? 'active' : ''}" data-tag="${t}">${t}</button>
            `).join('')}
          </div>
        </div>
        <div class="article-grid" id="article-grid">
          ${articles.map(p => this.renderArticleCard(p)).join('')}
        </div>
      </section>

      <!-- NOTES -->
      <section class="notes-section" id="section-notes">
        <div class="section-label">Notes <span class="label-sub">— quick takes</span></div>
        <div class="notes-list">
          ${notes.map(n => `
            <div class="note-item reveal">
              <div class="note-bullet">▸</div>
              <div class="note-body">
                <p class="note-title">${n.title}</p>
                <p class="note-content">${n.content}</p>
                <span class="note-meta">${n.readTime} min · ${this.formatDate(n.date)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- EMAIL CTA -->
      <section class="cta-section" id="section-cta">
        <div class="cta-inner">
          <p class="cta-label">The Newsletter</p>
          <h3 class="cta-heading">Thoughts on frontend craft,<br>twice a month.</h3>
          <p class="cta-sub">No filler. Just real observations on UI, code, and client work.</p>
          <div class="cta-form">
            <input type="email" id="email-input" placeholder="your@email.com" autocomplete="email">
            <button onclick="App.handleSubscribe()">Subscribe</button>
          </div>
          <p class="cta-note" id="subscribe-msg"></p>
        </div>
      </section>

      <!-- PORTFOLIO STRIP -->
      <section class="portfolio-strip">
        <span>Building with FeyisaraCodes →</span>
        <a href="https://feyisara-o.github.io/feyisara-porfolio/" target="_blank" rel="noopener">View portfolio</a>
      </section>
    `;

    this.setupFilters();
    this.setupScrollObserver();
  },

  renderArticleCard(post) {
    return `
      <div class="article-card reveal" data-tag="${post.tag}" onclick="App.openPost(${post.id})">
        <div class="article-card__img-wrap">
          <img src="${post.image}" alt="${post.title}" loading="lazy" onerror="this.parentElement.style.background='var(--cream-deep)'">
        </div>
        <div class="article-card__body">
          <span class="tag tag--${post.tagColor}">${post.tag}</span>
          <h3 class="article-card__title">${post.title}</h3>
          <p class="article-card__excerpt">${post.excerpt}</p>
          <div class="article-card__meta">${post.readTime} min read · ${this.formatDate(post.date)}</div>
        </div>
      </div>
    `;
  },

  // ─── FILTERS ────────────────────────────────────────────────────────────────

  setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeFilter = btn.dataset.tag;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const grid = document.getElementById('article-grid');
        const cards = grid.querySelectorAll('.article-card');
        cards.forEach(card => {
          const show = this.activeFilter === 'All' || card.dataset.tag === this.activeFilter;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  },

  // ─── ARTICLE VIEW ───────────────────────────────────────────────────────────

  openPost(id) {
    const post = POSTS.find(p => p.id === id);
    if (post) Router.navigateTo('article', post);
  },

  renderArticle(post) {
    const related = POSTS.filter(p => p.type === 'article' && p.id !== post.id && p.tag === post.tag).slice(0, 2);

    document.getElementById('main-content').innerHTML = `
      <div class="progress-bar" id="progress-bar"></div>

      <div class="article-view ${this.inkMode ? 'ink-mode' : ''}" id="article-view">
        <div class="article-nav">
          <button class="back-btn" onclick="Router.navigateTo('home')">← Back</button>
          <button class="ink-btn ${this.inkMode ? 'active' : ''}" id="ink-toggle" title="Live Ink reading mode">
            <span class="ink-icon">✦</span> Ink Mode
          </button>
        </div>

        <header class="article-header">
          <div class="article-meta-top">
            <span class="tag tag--${post.tagColor}">${post.tag}</span>
            <span class="article-readtime">${post.readTime} min read · ${this.formatDate(post.date)}</span>
          </div>
          <h1 class="article-title">${post.title}</h1>
          <p class="article-deck">${post.excerpt}</p>
        </header>

        <div class="article-hero-img">
          <img src="${post.image}" alt="${post.title}" onerror="this.parentElement.style.display='none'">
        </div>

        <div class="article-body" id="article-body">
          ${post.content}
        </div>

        ${related.length ? `
          <div class="related-posts">
            <div class="section-label">Related</div>
            <div class="related-grid">
              ${related.map(r => `
                <div class="related-card" onclick="App.openPost(${r.id})">
                  <span class="tag tag--${r.tagColor}">${r.tag}</span>
                  <p class="related-title">${r.title}</p>
                  <span class="related-meta">${r.readTime} min read</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="hire-cta">
          <p>Building something that needs to feel premium?</p>
          <a href="https://feyisara-o.github.io" target="_blank" rel="noopener">Let's work together →</a>
        </div>
      </div>
    `;

    this.setupProgressBar();
    this.setupInkMode();
    this.setupShareButton();
  },

  // ─── READING PROGRESS ───────────────────────────────────────────────────────

  setupProgressBar() {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;

    const handler = () => {
      const doc = document.documentElement;
      const scrolled = doc.scrollTop || document.body.scrollTop;
      const total = doc.scrollHeight - doc.clientHeight;
      bar.style.width = `${(scrolled / total) * 100}%`;
    };

    window.addEventListener('scroll', handler);
  },

  // ─── INK MODE (wow factor) ──────────────────────────────────────────────────

  setupInkMode() {
    const btn = document.getElementById('ink-toggle');
    if (!btn) return;

    const tagColorMap = {
      sienna: '#3a1a0a',
      sage: '#0a1a12',
      gold: '#1a1200',
      default: '#0f0f0f'
    };

    btn.addEventListener('click', () => {
      this.inkMode = !this.inkMode;
      const view = document.getElementById('article-view');
      const post = Router.currentPost;
      const ambientColor = tagColorMap[post?.tagColor] || tagColorMap.default;

      if (this.inkMode) {
        view.classList.add('ink-mode');
        btn.classList.add('active');
        document.documentElement.style.setProperty('--ink-ambient', ambientColor);
      } else {
        view.classList.remove('ink-mode');
        btn.classList.remove('active');
        document.documentElement.style.removeProperty('--ink-ambient');
      }
    });
  },

  // ─── SHARE ──────────────────────────────────────────────────────────────────

  setupShareButton() {
    // Native share on mobile, copy link fallback
  },

  // ─── EMAIL SUBSCRIBE ────────────────────────────────────────────────────────

  handleSubscribe() {
    const input = document.getElementById('email-input');
    const msg = document.getElementById('subscribe-msg');
    const val = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    if (!valid) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = 'var(--sienna)';
      return;
    }

    // EmailJS integration point — replace with your service/template IDs
    msg.textContent = '✓ You\'re on the list. Talk soon.';
    msg.style.color = 'var(--ink)';
    input.value = '';
  },

  // ─── SCROLL REVEAL ──────────────────────────────────────────────────────────

  setupScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  },

  // ─── UTILS ──────────────────────────────────────────────────────────────────

  formatDate(str) {
    return new Date(str).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());