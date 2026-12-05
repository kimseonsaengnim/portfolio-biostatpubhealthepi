# Public Health, Epidemiology, Biostatistics & Clinical SAS Portfolio

A static, accessible (WCAG 2.1 AA focused), multi-page portfolio built with **Astro**, **TypeScript (`strict`)**, and **Tailwind CSS** for a Public Health & Clinical Data Analyst.

All personal identity copy, case studies, credentials, advocacy entries, and external links live in strictly typed data files under `src/data/` using `[PLACEHOLDER: ...]` markers so you can populate real content without editing layout or component code.

---

## Quick Start (Windows 10 / PowerShell & macOS/Linux)

Requires **Node.js 18.20+** (Node 20 LTS recommended).

```powershell
# 1. Navigate into the project folder
cd portfolio-site

# 2. Install dependencies
npm install

# 3. Start local development server (http://localhost:4321)
npm run dev
```

### Verification & Production Build Commands

```powershell
# Run strict TypeScript and Astro diagnostics
npx astro check

# Build the static site into dist/
npm run build

# Preview the production static build locally
npm run preview
```

After `npm run build`, verify that `dist/` contains:
- `index.html`
- `projects/index.html`
- All 8 `projects/<slug>/index.html` case study routes
- `credentials/index.html`
- `advocacy/index.html`
- `about/index.html`
- `contact/index.html`

---

## Content Replacement Map

Update only the files below to personalize the entire website. External URLs that begin with `[PLACEHOLDER:` automatically render as safe non-broken indicators until you replace them with live `https://...` URLs.

| File Path | What to Update |
| --- | --- |
| `src/data/siteConfig.ts` | `fullName`, `shortName`, `subheadline`, `locationLabel`, `email`, `contactFormAction` (Formspree or Web3Forms URL), `copyrightName`, `profiles` (GitHub, LinkedIn, ORCID, Google Scholar, ResearchGate, Figshare), and `aboutNarrative`. |
| `src/data/projects.ts` | The 8 pre-populated case studies (`question`, `dataAndEthics`, `methodsAndStack`, `visualAndCode`, `impact`, `links`, and `thumbnail` paths if replacing SVGs with real figures/screenshots). |
| `src/data/credentials.ts` | 4-tier credentials: Tier 1 (UP Biology, ACE & ECTS/FIBAA prior learning, MScFE coursework), Tier 2 (ICD/Medical Coding, HIPAA, RA 10173 / GCP), Tier 3 (University Extension Courses), and Tier 4 (`cpeCpdEntries` table with credit hours & verification URLs). |
| `src/data/advocacy.ts` | All 6 public health advocacy entries (PWD Council disability inclusion, UNESCO Clubs mental health, HIV, AMR, IPC, and health education) plus policy brief/infographic URLs. |
| `src/data/skills.ts` | Workflow-grouped technical stack items and the Workflow Utilities footnote. |
| `public/cv/CV.pdf` | Drop your exported resume/CV PDF here named `CV.pdf` (see `public/cv/README_CV.txt`). |
| `public/images/placeholders/` | Replace or add your own `.svg`, `.png`, or `.webp` charts, maps, or dashboard screenshots and point `thumbnail` / `visualPlaceholder` fields to `/images/...`. |

---

## Static Deployment Guides (Zero-Cost Hosting)

### Option 1: GitHub Pages

1. Push the `portfolio-site/` folder to a GitHub repository.
2. If deploying to a **project URL** (`https://<username>.github.io/<repo-name>/`), open `astro.config.mjs` and uncomment/set:
   ```js
   site: 'https://<username>.github.io',
   base: '/<repo-name>',
   ```
   *(If deploying to a root user site `https://<username>.github.io/`, leave `base` commented out and set only `site`.)*
3. In your GitHub repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Add `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy Astro site to GitHub Pages
   on:
     push:
       branches: [main]
     workflow_dispatch:
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

### Option 2: Netlify

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, select **Add new site → Import an existing project**.
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**. Every push to `main` rebuilds and publishes automatically.

### Option 3: Cloudflare Pages

1. Push the repository to GitHub or GitLab.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the **Astro** framework preset (or enter manually):
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

---

## Accessibility & Data Privacy Checklist

- **WCAG 2.1 AA**: Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), keyboard-visible focus rings, "Skip to main content" link, `aria-expanded` / `aria-controls` on accordions and mobile menu, `aria-pressed` and `aria-live="polite"` on project filters, and accessible light/dark mode toggle.
- **Privacy by Design**: Every case study displays a `ComplianceBanner` clarifying whether data is **Synthetic**, **Public**, or **Anonymized/Aggregated** under HIPAA and Philippine Data Privacy Act (RA 10173) standards.
