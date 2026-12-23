# Personal Website

This is my personal website, built with Vue 3 and a modern frontend tech stack. The site features a modular structure, clean UI, and automated deployment.

## Tech Stack

- **Vue 3**: Modern JavaScript framework for building interactive user interfaces.
- **Vue Router**: Seamless client-side navigation and routing.
- **Vuex**: Centralized state management for better data handling.
- **Naive UI**: Beautiful, customizable Vue components.
- **JavaScript**: The core language driving all functionality.

## Project Structure

```bash
├── public            # Static assets
├── src               # Source code
│   ├── assets        # Images and resources
│   ├── components    # Reusable Vue components
│   ├── router        # Route configuration
│   ├── store         # State management modules
│   ├── views         # Page-level components
│   ├── App.vue       # Root Vue component
│   ├── main.js       # Application entry point
└── index.html        # Main HTML template
```

## Blog workflow

Each in-site blog post lives in `public/blog/<slug>/` with four files:

- `post.md` — Markdown source; first line `# <title>`, optional bold subtitle on line 3.
- `post.en.md` — optional English full translation; when present, `index.html` renders a clean 中文 / EN switch.
- `index.html` — generated from `post.md` (+ `post.en.md`) (do not hand-edit).
- `FACT_CHECK.md` — claim/evidence ledger, starts with `# FACT_CHECK`.
- `sources.md` — source inventory, starts with `# Sources`.

To add a post:

1. Create `public/blog/<slug>/post.md`, `FACT_CHECK.md`, `sources.md`.
2. Run `npm run blog:render -- <slug>` to generate `index.html`.
3. Add a `SCRAPBOOK_ITEMS` entry in `src/site/app.js` with `url: "/blog/<slug>/index.html"`.
4. Run `npm run check:blog` and `npm run build`.

`scripts/check-blog.mjs` verifies the four files, title/meta/main structure, no absolute local paths or secrets, and registration/directory consistency for all posts.

## Automated Deployment

GitHub Actions ensures continuous and automatic deployment. Every push to the main branch will:

1. Install dependencies.
2. Build the production assets.
3. Deploy from the `dist` directory to GitHub Pages.

## Website

Visit my website here: [https://panxinghan.hillcodex.com/#/](https://panxinghan.hillcodex.com/#/)

---

Thanks for stopping by!
