# cytsang-redesign

Redesign of the website for **C.Y. Tsang & Co., Solicitors** (曾重瑜律師事務所), a Hong Kong law firm founded in 2007.

- **Staging demo (GitHub Pages):** <https://darrenct.github.io/cytsang-redesign/>
- **CMS backend:** [Pages CMS](https://app.pagescms.org) configured via `.pages.yml` (email login for non-technical editors, no GitHub account required)
- **Languages:** Trilingual — English (`/`), 繁體中文 (`/tc/`), 简体中文 (`/sc/`)

> **Note:** On the GitHub Pages staging build (`PUBLIC_IS_DEMO=true`), the site displays a review ribbon and sets `noindex, nofollow` so it never competes with the live site. Practice-area copy beyond Civil Litigation and the draft Disclaimer / Privacy Policy pages should be reviewed and approved by the firm before production launch.

## Project status

- [x] Audit current site + full content inventory (`docs/audit.md`, `docs/content-inventory.md`)
- [x] High-fidelity mockups of three directions (`mockups/`)
- [x] Approved Western-style Astro site — complete trilingual pages (EN / 繁 / 简)
- [x] Pages CMS backend (`.pages.yml`) for People, Practice Areas, Office Info/Notices, and Profile/Legal Pages
- [x] Self-hosted fonts (zero external Google Fonts dependency for Mainland China reliability)
- [x] Draft Legal Disclaimer & Hong Kong PDPO Privacy Policy pages (EN / 繁 / 简)
- [x] Legacy `.php` 301 redirect rules (`public/_redirects`) ready for Cloudflare Pages / Netlify cutover
- [ ] Firm review & approval of practice-area copy, bios/photos, and legal pages
- [ ] Connect production host (Cloudflare Pages / Netlify) and cut over `cytsang.com` DNS

## Repository layout

| Path | Contents |
| :--- | :--- |
| `.pages.yml` | Pages CMS schema (4 editor sections: People, Practice Areas, Office Info & Notices, Firm Profile & Legal Pages) |
| `src/content/people/` | One JSON file per team member (trilingual, optional headshot in `public/uploads/`) |
| `src/content/practice/` | One JSON file per practice area (all 15 areas in EN / 繁 / 简) |
| `src/content/settings/` | `firm.json` (contact info, office hours, useful links, notice banner) and `pages.json` (About, Disclaimer, Privacy Policy) |
| `src/i18n/` | Trilingual UI strings and URL/localization helpers |
| `src/views/` | Shared locale-aware page views used by `/`, `/tc/`, and `/sc/` routes |
| `src/pages/` | English (`/`), Traditional Chinese (`/tc/`), and Simplified Chinese (`/sc/`) routes |
| `public/_redirects` | 301 redirects for legacy `.php` URLs on Cloudflare Pages / Netlify |
| `docs/cms-guide.md` | Step-by-step Pages CMS setup, editor guide for Mr. Tsang, and production cutover checklist |
| `docs/audit.md` | Audit of the legacy `cytsang.com` site |
| `docs/content-inventory.md` | Source-of-truth inventory from the legacy site |

## Running locally

Requires Node.js 22.23.4 or newer (`.nvmrc` pins 26).

```bash
npm install
npm run dev
```

- Local dev URL: <http://localhost:4321/cytsang-redesign/>
- Production build preview (simulating `cytsang.com` at root `/`):

```bash
SITE_URL=https://cytsang.com BASE_PATH="" PUBLIC_IS_DEMO=false npm run build
```

Remember to run `git pull` before editing code locally so you pull in any content updates saved via Pages CMS.
