const POSTS = [
  {
    id: 1,
    type: "article",
    title: "How I Build Luxury UI Without a Design System",
    excerpt: "Most developers reach for a component library the moment a project starts. Here's why I don't — and what I use instead to ship consistently beautiful interfaces.",
    tag: "Design",
    tagColor: "sienna",
    readTime: 8,
    date: "2025-05-14",
    featured: true,
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=900&q=80",
    content: `
      <p>The first thing a client notices isn't your component architecture. It's whether the interface feels considered. Whether the spacing breathes. Whether the type has weight and intention. These are decisions that live entirely outside any design system.</p>

      <p>I've shipped five portfolio projects without touching Tailwind, Bootstrap, or Material UI. Every pixel is intentional, every spacing token is mine. And counter-intuitively, this has made me <em>faster</em> at producing premium-feeling work.</p>

      <h2>The Problem With Reaching for a System</h2>

      <p>Design systems solve consistency problems at scale — for teams of ten, twenty, fifty people working across dozens of surfaces. For a solo developer building client websites? They introduce aesthetic debt. You start with someone else's opinions baked in. The border-radii, the color ramps, the shadow scales — all pre-decided. All generic.</p>

      <p>Luxury UI doesn't come from a library. It comes from restraint, intentionality, and knowing which rules to break.</p>

      <h2>What I Use Instead</h2>

      <p>My approach is a minimal personal token system — CSS custom properties defined at the root, built fresh for each project. Typically around 12–16 variables: a type scale, a spacing scale, four or five colours, two font families. That's it. Small enough to hold in your head. Specific enough to enforce visual consistency.</p>

      <pre><code>:root {
  --cream: #F5F0E8;
  --ink: #1A1410;
  --sienna: #B85C38;
  --serif: 'DM Serif Display', serif;
  --sans: 'Lora', serif;
  --space-md: 2rem;
  --space-lg: 4rem;
}</code></pre>

      <p>From these twelve lines, every component on this site is derived. Every margin, every hover state, every typographic decision traces back here.</p>

      <h2>The Real Differentiator: Micro-decisions</h2>

      <p>The gap between a £50/hr site and a £150/hr site isn't the tech stack. It's whether someone spent ten minutes getting the line-height right on a heading. Whether the hover transition uses <code>ease-out</code> instead of <code>linear</code>. Whether the card shadow lifts on hover rather than just deepening.</p>

      <p>These are the decisions that make a client say "this feels premium" without being able to articulate why. Your job is to make those micro-decisions by default, not as an afterthought.</p>

      <h2>A Note on Constraints</h2>

      <p>The best thing that ever happened to my design quality was deciding to build without frameworks. Constraints force creativity. When you can't reach for a pre-built modal component, you build one that fits the project perfectly. When you can't rely on a grid system, you understand CSS Grid deeply enough to do things no library anticipated.</p>

      <p>That understanding is what you're actually selling to clients. Not the output. The capability.</p>
    `
  },
  {
    id: 2,
    type: "article",
    title: "The Lerp Cursor Problem: When Animation Becomes Noise",
    excerpt: "Lerp cursors are on every luxury portfolio site right now. Which means they've stopped signalling luxury. Here's when they work, when they don't, and what to use instead.",
    tag: "Frontend",
    tagColor: "sage",
    readTime: 6,
    date: "2025-04-28",
    featured: false,
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=900&q=80",
    content: `
      <p>In 2023, a lerp cursor on your portfolio meant you understood animation physics. In 2025, it means you copied a tutorial. The technique has become so ubiquitous in developer portfolios that it's effectively invisible — worse than invisible, it's a cliché.</p>

      <p>That doesn't mean custom cursors are dead. It means they need a reason to exist.</p>

      <h2>When Lerp Cursors Actually Work</h2>

      <p>The original purpose of a lerp (linear interpolation) cursor was to give a sense of physical weight to the pointer — as if the cursor is an object with inertia, following your hand with a slight delay. This works beautifully in two specific contexts:</p>

      <p><strong>1. When the site has slow, deliberate pacing.</strong> A fashion editorial with full-bleed imagery and slow scroll behaviour. A photography portfolio with long transitions between pieces. The cursor delay matches the site's rhythm.</p>

      <p><strong>2. When the cursor itself is a design element.</strong> Not just a dot that follows with lag, but a shape that transforms on hover — expanding into a label, morphing into a play button, inverting colour over certain sections.</p>

      <h2>When It Becomes Noise</h2>

      <p>Lerp cursors fail when the rest of the site is fast and interactive. Dashboard interfaces, filtered lists, form-heavy pages — anywhere the user needs to feel in precise control. A lagging cursor in these contexts creates a subtle but real sense of latency. It makes the site feel slow even when it isn't.</p>

      <p>The other failure mode: a lerp cursor with no hover states. A blob that just… follows you. What does it add? Nothing. Remove it.</p>

      <h2>What to Use Instead</h2>

      <p>If you want to signal frontend craft without the cliché, consider a <strong>context-aware cursor</strong> — one that stays native 95% of the time but transforms meaningfully on specific elements. A thin crosshair over images. A text cursor styled as your brand accent colour. An expand icon over cards that open to full articles.</p>

      <p>Precision over theatrics. That's the differentiator in 2025.</p>
    `
  },
  {
    id: 3,
    type: "article",
    title: "Case Study: Building Lumière — A Luxury E-commerce Page",
    excerpt: "How I designed and shipped a dependency-free product page with cart drawer, wishlist, image zoom, and lerp cursor — and what I'd do differently.",
    tag: "Case Study",
    tagColor: "gold",
    readTime: 10,
    date: "2025-03-15",
    featured: false,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80",
    content: `
      <p>Lumière was the fourth project in my portfolio build sequence, and the one that pushed my vanilla JS the furthest. The brief I set myself: build a luxury skincare product page indistinguishable from a Shopify theme — but with zero dependencies.</p>

      <h2>The Design Brief</h2>

      <p>Luxury skincare clients operate in a specific visual register. Creamy whites. Gold accents. Abundant whitespace. Type that whispers rather than shouts. I built the palette around four variables: an off-white, a deep charcoal, a warm gold, and a near-black. Everything else is derived.</p>

      <h2>The Technical Challenge: Cart State</h2>

      <p>The hardest part of a product page without a backend is persistent cart state. My solution was localStorage — simple, no-dependency, survives page refresh. The cart drawer itself is a fixed-position panel with a CSS transform that slides in on state change. No libraries. Just <code>translateX(0)</code> vs <code>translateX(100%)</code> toggled by a class.</p>

      <h2>Image Zoom Without a Library</h2>

      <p>Most developers reach for a lightbox library for product image zoom. I wrote 40 lines of vanilla JS instead. On mousemove over the product image, I calculate the cursor position as a percentage of the container, then apply that as a <code>transform-origin</code> with <code>scale(2)</code>. Smooth, precise, zero overhead.</p>

      <h2>What I'd Do Differently</h2>

      <p>The grain texture animation hit performance harder than expected on low-end mobile. I've since learned to run grain as a static PNG with <code>opacity</code> rather than an animated pseudo-element. The visual result is 95% identical. The performance cost is near zero.</p>

      <p>Unsplash URLs also broke twice during the project. I now hotlink from specific stable IDs rather than search queries, and always have a CSS fallback background-color that matches the expected image tone.</p>
    `
  },
  {
    id: 4,
    type: "article",
    title: "Writing CSS You Can Actually Read Six Months Later",
    excerpt: "The naming conventions, comment patterns, and file structures I use to keep stylesheets maintainable — without adopting BEM, SMACSS, or any other methodology wholesale.",
    tag: "Frontend",
    tagColor: "sage",
    readTime: 5,
    date: "2025-02-20",
    featured: false,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80",
    content: `
      <p>Six months after shipping a project, you will have forgotten why you wrote <code>.card--variant-b</code>. You will not remember what <code>.u-mt-4</code> was offsetting. And if a client asks for a change to the component that uses both, you are in trouble.</p>

      <p>Readable CSS is not about following a methodology. It's about leaving a trail of breadcrumbs for your future self.</p>

      <h2>My File Structure</h2>

      <p>Every project gets the same top-level CSS structure: tokens first, then reset, then layout, then components, then utilities. The order matters — specificity increases as you go down. Tokens never override components. Utilities always win.</p>

      <h2>The One Comment Rule</h2>

      <p>Every logical section gets a single line comment in all-caps. Not an explanation of what the CSS does — the CSS should speak for itself. A label for where you are in the file. <code>/* HERO */</code>. <code>/* CARD GRID */</code>. <code>/* ARTICLE VIEW */</code>. These are navigational anchors, not documentation.</p>

      <h2>Naming That Survives Context</h2>

      <p>I name classes after what a thing <em>is</em>, not what it looks like. <code>.post-card</code> not <code>.white-rounded-box</code>. <code>.nav-link</code> not <code>.small-dark-text</code>. When the design changes — and it always does — semantic names survive. Descriptive names become lies.</p>

      <p>For variants, I use data attributes over modifier classes. <code>data-type="article"</code> is self-documenting in a way that <code>.card--type-article</code> never quite is.</p>
    `
  },
  {
    id: 5,
    type: "note",
    title: "Unsplash URLs break. Always have a fallback background-color.",
    content: "Spent 2 hours debugging what I thought was a layout issue. It was a broken image URL. Set background-color on every img container that matches the expected image tone. Silence the visual gap before the CDN recovers.",
    date: "2025-05-20",
    readTime: 1
  },
  {
    id: 6,
    type: "note",
    title: "Use `defer` on every script tag. No exceptions.",
    content: "There is no scenario where a vanilla JS script needs to block HTML parsing. Render-blocking scripts are the single easiest performance fix. Add defer. Ship faster pages. Clients notice load speed even when they don't notice code quality.",
    date: "2025-05-10",
    readTime: 1
  },
  {
    id: 7,
    type: "note",
    title: "The font loading trick that removes layout shift",
    content: "Load Google Fonts with media='print' then swap to 'all' via onload. Zero render-blocking, zero FOIT flash on most connections. Pair with a system font fallback that matches the x-height of your chosen font. The transition becomes nearly invisible.",
    date: "2025-04-18",
    readTime: 1
  },
  {
    id: 8,
    type: "note",
    title: "ease-out for entrances, ease-in for exits. Always.",
    content: "Objects entering a scene decelerate as they arrive — ease-out. Objects leaving accelerate as they go — ease-in. This matches physical intuition so precisely that getting it wrong reads as 'off' to users who can't articulate why. They just feel it.",
    date: "2025-04-05",
    readTime: 1
  },
  {
    id: 9,
    type: "note",
    title: "Stop centering things with margin: auto on everything.",
    content: "CSS Grid with place-items: center is more predictable, handles unknown heights better, and composes more cleanly with other layout properties. margin: auto has its place (horizontal centering in flow). It's not a universal solution.",
    date: "2025-03-30",
    readTime: 1
  }
];