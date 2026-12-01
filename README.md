# Mohamed Asif A — Portfolio

Personal portfolio of **Mohamed Asif A**, Full-Stack Software Developer (React.js · Node.js · Express.js · PostgreSQL), Sharjah, UAE.

Built with **React 19 · Vite 7 · Tailwind CSS 4 · Framer Motion · Lucide React · React Icons**.

---

## Run locally

Requirements: **Node.js 20 or newer** (check with `node -v`).

```bash
npm install        # install dependencies (first time only)
npm run dev        # start dev server → http://localhost:5173
npm run build      # production build into /dist
npm run preview    # serve the production build → http://localhost:4173
```

## Project structure

```
├── index.html                  SEO meta tags, Open Graph, JSON-LD, fonts
├── public/
│   ├── Mohamed_Asif_A_Resume.pdf   ← file served by every "Download Resume" button
│   ├── og-image.jpg            link preview image (LinkedIn / WhatsApp)
│   ├── favicon.svg, robots.txt, sitemap.xml
└── src/
    ├── data/portfolio.js       ★ ALL content lives here (text, links, projects)
    ├── App.jsx                 page composition + loader
    ├── index.css               Tailwind theme tokens and utilities
    ├── assets/                 optimised profile photos (WebP + JPG)
    ├── hooks/useActiveSection.js   active nav highlighting
    ├── components/             Navbar, Footer, Loader, BackToTop, ContactForm,
    │                           Reveal, SpotlightCard, TechIcon, TechBackground…
    └── sections/               Hero, About, Skills, Projects, Experience,
                                Education (+ Certifications), Availability, Contact
```

## Updating content

Everything is in **`src/data/portfolio.js`**.

- **MediReach links**: set `githubUrl` and `liveUrl` in `featuredProject`. The "Soon" placeholder buttons turn into live links automatically.
- **MediReach screenshot**: put an image in `public/` (for example `public/medireach-preview.webp`, about 1600×1000) and set `previewImage: '/medireach-preview.webp'`.
- **Resume**: replace `public/Mohamed_Asif_A_Resume.pdf` and keep the same file name.
- **Phone, email, socials**: edit the `profile` object.

## Contact form

The form validates name, email and message, and it works without any setup:

- **Default:** on submit, the visitor's email app opens with the message already written, addressed to you.
- **Recommended (sends directly, free):** create an access key at <https://web3forms.com> using your email address. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your-key`. On Vercel, add the same variable under *Project → Settings → Environment Variables*, then redeploy.

---

## Deploy with GitHub + Vercel

### 1. Push to GitHub

Create an empty repository on GitHub (for example `portfolio`), then:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Mohamedasif2615/portfolio.git
git push -u origin main
```

### 2. Import into Vercel

1. Sign in at <https://vercel.com> with your GitHub account.
2. Click **Add New → Project** and import the `portfolio` repository.
3. Vercel detects **Vite** on its own. The defaults are correct:
   Build command `npm run build` · Output directory `dist`.
4. *(Optional)* add `VITE_WEB3FORMS_KEY` under Environment Variables.
5. Click **Deploy**. Your site will be live at `https://<project-name>.vercel.app` in about a minute.

After that, every `git push` to `main` redeploys the site automatically.

### 3. After the first deploy

Replace `YOUR-DOMAIN.vercel.app` with your real domain in three places:
`index.html` (canonical link), `public/robots.txt` and `public/sitemap.xml`. For full link previews, also change `og:image` in `index.html` to an absolute URL (`https://your-domain/og-image.jpg`).

*Optional:* add a custom domain under *Project → Settings → Domains*.

---

## Quality notes

- WCAG 2.2 AA: skip link, visible focus, keyboard-operable menu with focus trap and Escape, labelled form errors, `prefers-reduced-motion` support. Automated axe-core audit: 0 violations.
- Performance: WebP images with `srcset`, vendor code split into chunks, a canvas background that pauses when off-screen, and long-lived cache headers (`vercel.json`).
- SEO: descriptive title and meta tags, Open Graph and Twitter cards, `Person` JSON-LD structured data, sitemap and robots.txt.
