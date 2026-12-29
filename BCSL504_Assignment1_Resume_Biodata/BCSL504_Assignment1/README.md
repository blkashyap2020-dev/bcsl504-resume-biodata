# BCSL504 Web Technology Lab — Assignment 1
## Multi-Page Resume & Bio-data Website

**Student:** B L Kashyapananda  
**USN:** 4PM24CS021  
**College:** PES Institute of Technology and Management (PESITM), Shivamogga  
**Tech Stack:** HTML5, CSS3, JavaScript, jQuery 3.7.1

---

### Pages Included
1. **`index.html`** — Home / Overview with hero card, highlights, navigation cards, and featured projects.
2. **`resume.html`** — Structured Resume with jQuery skill-category filters (`All`, `Languages`, `Web & Backend`, `Database, Cloud & Tools`) and A4 Print/PDF support.
3. **`biodata.html`** — Formal Bio-data table with Personal Details, Academic Qualification, Technical Strengths, Contact & Address Details, Declaration block, and Print support.
4. **`contact.html`** — Contact information and client-side jQuery validated message form.
5. **`css/style.css`** — Responsive shared stylesheet with light/dark theme variables and `@media print` rules.
6. **`js/script.js`** — Interactive jQuery/JavaScript logic (dark mode persisted in `localStorage`, mobile nav drawer, active link highlight, scroll reveal, back-to-top button, skill filter, print trigger, form validation).

---

### How to Host (Static Cloud Platform)
- **Cloudflare Pages (fastest):** Sign in to Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload Assets → drop this folder → Deploy.
- **Netlify Drop:** Go to `app.netlify.com/drop` → drag and drop this folder → copy the live `https://*.netlify.app` URL.
- **GitHub Pages:** Push these files to a public repository → Settings → Pages → Deploy from branch `main` (`/` root).
