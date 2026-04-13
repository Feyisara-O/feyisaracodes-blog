# Feyisara Writes — Editorial Blog & Content Site

A production-quality editorial blog built for thought leadership and client attraction. No frameworks. No dependencies. Vanilla HTML, CSS, and JavaScript.

**Live:** [feyisara-o.github.io/feyisara-writes](https://feyisara-o.github.io/feyisaracodes-blog/)

---

## What It Does

A personal editorial platform that supports long-form articles, short notes, tag-based filtering, a single-page article reader with reading progress, and a signature "Live Ink" distraction-free reading mode.

## Features

- **SPA routing** — smooth view transitions between home and article views, no page reloads
- **Tag filtering** — client-side filter by category (Design, Frontend, Case Study)
- **Reading progress bar** — fixed progress indicator while reading articles
- **Live Ink mode** — distraction-free reading with ambient background colour keyed to article category
- **Dark mode** — system preference detected, manual toggle, persisted via localStorage
- **Scroll reveal animations** — IntersectionObserver-based, performant
- **Email capture** — EmailJS-ready subscription form
- **Related posts** — auto-suggested by matching tag
- **Hire me CTA** — contextual conversion prompt inside every article
- **Open Graph meta** — proper link previews on LinkedIn and social

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Markup | Vanilla HTML5 | Zero overhead, deploys anywhere |
| Styles | CSS3 + Custom Properties | Full design control, no framework debt |
| Logic | Vanilla JS ES6+ | No dependencies, complete understanding |
| Fonts | DM Serif Display + Lora | Editorial, distinctive — loaded non-blocking |
| Deploy | GitHub Pages | Free, fast, git-based |

## Design

**Aesthetic:** Warm editorial — cream parchment, ink-black type, burnt sienna accent. High-end print magazine brought digital. The deliberate contrast to the FeyisaraCodes dark luxury brand demonstrates design range.

## Performance

- All scripts loaded with `defer` — zero render-blocking
- Fonts loaded non-blocking via `media="print"` swap technique
- Images use `loading="lazy"` with CSS fallback backgrounds
- Animations use `transform` and `opacity` only — no layout-triggering properties
- IntersectionObserver for scroll reveals — no scroll event listeners

## File Structure

```
feyisara-writes/
├── index.html          ← Shell, nav, footer
├── css/
│   └── style.css       ← All styles, tokens, responsive
├── js/
│   ├── data.js         ← All posts content
│   ├── router.js       ← SPA view switching
│   └── app.js          ← Rendering, filters, features
└── README.md
```

## Adding Content

Open `js/data.js` and add a new object to the `POSTS` array:

```js
{
  id: 10,                          // Unique integer
  type: "article",                 // "article" or "note"
  title: "Your Post Title",
  excerpt: "Short description shown on cards.",
  tag: "Design",                   // Design | Frontend | Case Study
  tagColor: "sienna",              // sienna | sage | gold
  readTime: 6,
  date: "2025-06-01",
  featured: false,                 // true for one post only
  image: "https://images.unsplash.com/photo-[ID]?w=900&q=80",
  content: `<p>Your HTML content here...</p>`
}
```

For notes, use `type: "note"` and omit `image`, `tag`, `tagColor`, `featured`, and `content` — instead provide a `content` string (plain text).

---

Built by [FeyisaraCodes]
[Portfolio](https://feyisara-o.github.io/feyisara-porfolio/) · [LinkedIn](https://www.linkedin.com/in/mofeyisara-okunola-73121b277?utm_source=share_via&utm_content=profile&utm_medium=member_android) · [Upwork](https://upwork.com/your-profile)