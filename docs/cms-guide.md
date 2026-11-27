# CMS & Deployment Guide — C.Y. Tsang & Co., Solicitors

This site uses **Pages CMS** (`https://app.pagescms.org`) backed by `.pages.yml` at the root of this repository. Every edit made in Pages CMS commits directly to GitHub and triggers an automatic rebuild (~60 seconds).

---

## Part 1: Connect Pages CMS (One-Time Setup for Darren — ~2 Minutes)

1. Push the latest `master` branch to GitHub (`DarrenCT/cytsang-redesign`).
2. Go to **<https://app.pagescms.org>** and click **Sign in with GitHub**.
3. Authorize the Pages CMS GitHub App and grant it access **only** to `DarrenCT/cytsang-redesign`.
4. Open `DarrenCT/cytsang-redesign` (`master` branch) in Pages CMS — it automatically reads `.pages.yml` and shows 4 sections:
   - **Our People (團隊成員)**
   - **Practice Areas (業務範圍)**
   - **Office Info & Notices (事務所資訊及公告)**
   - **Firm Profile & Legal Pages (本所介紹及法律聲明)**
5. **Invite your dad (or your own test email) — no GitHub account needed:**
   - Open **Collaborators** in Pages CMS for this repo.
   - Enter the email address (e.g., your test email first, then your dad's email) and send the invite.
   - The invited editor goes to **<https://app.pagescms.org>**, clicks **Continue with email**, enters the one-time login link sent to their inbox, and can immediately edit content and upload photos — without seeing code or `.pages.yml`.

---

## Part 2: Quick Editing Guide for Mr. Tsang (如何更新網站內容)

### How to Sign In (登入方法)
1. Open **<https://app.pagescms.org>** in your browser.
2. Click **Continue with email** and enter your invited email address.
3. Click the login link sent to your email.

### Updating Staff / Adding a New Lawyer (新增或更改成員)
1. Click **Our People (團隊成員)** in the left sidebar.
2. **To add a new lawyer:** Click **Add an entry**, enter their English name and role, upload an optional portrait photo under **Portrait Photo** (if left blank, a monogram avatar is shown automatically), and fill in the English, Traditional Chinese (`繁體中文`), and Simplified Chinese (`简体中文`) sections.
   - *Tip for drafting:* Uncheck **Visible on Website** while preparing a bio for an upcoming hire; check it and click **Save** when ready to go live.
3. **To remove a departed lawyer:** Open their entry and uncheck **Visible on Website** (or delete the entry), then click **Save**. *(This safely hides them from both Our People and any Practice Area Key Contacts automatically.)*
4. **To reorder staff:** Change the **Display Order** number (`1`, `2`, `3`...) and click **Save**.
5. Wait ~60 seconds and refresh the website to see your update live.

### Posting a Holiday or Typhoon Notice (發佈假期或特別公告)
1. Click **Office Info & Notices (事務所資訊及公告)**.
2. Under **Site-Wide Notice Banner**, switch **Show Notice Banner** ON, enter the notice text (EN / 繁 / 简), and click **Save**.
3. When the notice is no longer needed, switch **Show Notice Banner** OFF and click **Save**.

### Reviewing or Editing Practice Areas & Legal Pages
- Click **Practice Areas (業務範圍)** to update descriptions, "Matters we handle", FAQs, or Key Contacts for any of the 15 practice areas.
- Click **Firm Profile & Legal Pages (本所介紹及法律聲明)** to review or update the About narrative, Legal Disclaimer, or PDPO Privacy Policy.

---

## Part 3: Moving to Production (`cytsang.com`) Later

When you and your dad are ready to replace the old `cytsang.com` site:

1. **Choose your production host (Cloudflare Pages or Netlify — both \$0/mo free tier):**
   - Connect `DarrenCT/cytsang-redesign` (`master` branch).
   - Build command: `npm run build` · Output directory: `dist` · Node version: `26` (or `22.23.4+`).
   - Set production environment variables:
     - `SITE_URL=https://cytsang.com`
     - `BASE_PATH=` *(leave empty)*
     - `PUBLIC_IS_DEMO=false` *(removes the staging demo banner and enables Google indexing)*
2. **Make the GitHub repo Private (optional):**
   - Once you no longer host on GitHub Pages, flip `DarrenCT/cytsang-redesign` to **Private** in GitHub Settings. Both Pages CMS and Cloudflare Pages / Netlify continue working for free with private repos.
3. **DNS Cutover (Protect Microsoft 365 Email!):**
   - First download a full backup of the old PHP files from Network Solutions.
   - Copy **every** Microsoft 365 DNS record from Network Solutions (`MX: cytsang-com.mail.protection.outlook.com`, `TXT: v=spf1 include:spf.protection.outlook.com -all`, `TXT: MS=ms44688968`, `CNAME: autodiscover → autodiscover.outlook.com`, plus any other `TXT`/`CNAME`/`SRV` records) verbatim before switching DNS.
   - Bind `cytsang.com` and `www.cytsang.com` on your new host (automatic HTTPS + `public/_redirects` handles all legacy `.php` 301 redirects).
   - Send and receive test emails to `info@cytsang.com` immediately after cutover.
   - Cancel **only** the legacy Network Solutions web hosting plan 1–2 weeks after verified launch (never cancel the `cytsang.com` domain registration).
