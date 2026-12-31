# Akhil Systems website (Next.js, App Router)

    npm install
    npm run dev      # http://localhost:3000

- `app/layout.jsx`: common topbar, header and footer for every page
- `components/layout/`: Topbar, Header, Footer, Ask AI panel, back-to-top, icons
- `components/pages/<page>/`: one component per page section
- `app/<route>/page.jsx`: page title, description, styles and sections
- `public/css`, `public/js`, `public/media`: styles, original interaction scripts, extracted images, videos and fonts

Menu links are plain `<a>` tags on purpose: the original scripts expect a full page load.
If you switch to `next/link`, move those scripts into React effects with cleanup first.
