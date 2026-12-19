# Harisree Clinic: Website

A fast, accessible, mobile-friendly website for **Dr. Ajayakumar R, DCH (Pediatrics)**, built as plain HTML, CSS and JavaScript.
There is **no build step**: what you see in this folder is exactly what GitHub Pages serves.

```
harisree-clinic/
├── index.html               ← page structure + SEO/social tags
├── 404.html                 ← "page not found" page (used automatically by GitHub Pages)
├── .nojekyll                ← tells GitHub Pages to serve files as-is
└── assets/
    ├── css/styles.css       ← all styling (colours are at the top, in :root)
    ├── js/clinic-data.js    ← ⭐ ALL clinic details & text live here
    ├── js/main.js           ← interactivity (menu, accordions, form). No need to edit.
    └── img/
        ├── favicon.svg
        └── og-image.png     ← preview image shown when the link is shared on WhatsApp/Facebook
```

---

## 1. Preview on your computer

Double-click `index.html`. It opens in your browser and works without any server.

(Optional, closer to the real hosting: in this folder run `python3 -m http.server 8000`, then open <http://localhost:8000>.)

---

## 2. Replace the placeholder text

Open **`assets/js/clinic-data.js`** in any text editor (VS Code, Notepad, or GitHub's web editor). Every name, number, timing, service, vaccine, review and FAQ on the site comes from this one file.

| What | Where in `clinic-data.js` |
|---|---|
| Clinic name, hero headline | `clinic` |
| Doctor name, degrees, **registration number**, philosophy, **hospital affiliations** | `doctor` |
| Phone numbers, WhatsApp number, email, address, Google Maps link | `contact` |
| Weekly timings | `hours` (24-hour `"16:30"` format; use `closed: true` for days off) |
| Trust badges ("23 Years of Experience" …) | `trust` |
| Service cards | `services` |
| Vaccination milestones + disclaimer | `vaccinations`, `vaccinationDisclaimer` |
| Parent reviews | `testimonials` (or set `showTestimonials: false`) |
| FAQs | `faqs` |
| Reasons in the appointment form, optional Formspree | `appointments` |

**Must-do before going live:** search the file for `[` and replace every value in `[SQUARE BRACKETS]` (registration number, MBBS details, IAP membership, hospital affiliations).

> ⚠ **Testimonials are placeholders.** Replace them with real reviews that parents have agreed to share, or set `showTestimonials: false`. Do not publish invented reviews.

Rules when editing: keep the `"quotes"` around text and the commas at the end of lines. If the page goes blank after an edit, you probably removed a quote or comma. Undo and retry.

### Also update the SEO tags in `index.html`
Search engines and WhatsApp/Facebook previews read the `<head>` section of `index.html`, not the data file. Update:
- `<title>` and `<meta name="description">`
- the `og:` tags, and **replace `YOUR-USERNAME/harisree-clinic`** with your real site address (social sites need a full URL for the preview image)
- optionally un-comment the `<link rel="canonical">` line and add your URL

### Change colours (optional)
Edit the variables at the top of `assets/css/styles.css` (`--primary`, `--accent`, …).

---

## 3. Add real photos

1. **Doctor photo:** save a portrait photo (about 800×1000 px, under 300 KB, `.jpg` or `.webp`) as `assets/img/doctor.jpg`.
2. In `clinic-data.js` set:
   ```js
   photo: "./assets/img/doctor.jpg",
   photoAlt: "Dr. Ajayakumar R smiling in the clinic consultation room",
   ```
3. **Social preview image (optional):** replace `assets/img/og-image.png` with your own 1200×630 px image (e.g. a clinic-front photo with the name on it).

Always start image paths with `./` (relative). Paths starting with `/` break on `username.github.io/repo-name/`.

---

## 4. Appointment form: how it works

GitHub Pages has no server, so the form **does not store anything**. It offers:

- **Send via WhatsApp:** opens WhatsApp (app or web) with a neatly filled message to `contact.whatsapp`. The parent just presses *Send*.
- **Send via Email:** opens the parent's email app with the request pre-filled to `contact.email`.
- **Send request (optional, Formspree):** submits directly to your inbox without leaving the page:
  1. Create a free account at <https://formspree.io> → *New form* → copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`).
  2. Paste it in `clinic-data.js`: `formspreeEndpoint: "https://formspree.io/f/abcdwxyz",`
  3. A **Send request** button appears automatically. Submit a test request and confirm the email in Formspree.

---

## 5. Publish on GitHub Pages (free)

### Option A: from the GitHub website (no tools needed)
1. Sign in at <https://github.com> → **New repository** (top-right **+**).
2. Name it e.g. `harisree-clinic`, set it **Public**, click **Create repository**.
3. Click **uploading an existing file**, then drag **the contents** of this folder (`index.html`, `404.html`, `.nojekyll`, `README.md` and the `assets` folder) into the page. Then **Commit changes**.
   *If `.nojekyll` is hidden on your computer, skip it. The site works without it.*
4. Go to **Settings → Pages**.
5. Under **Build and deployment** → **Source**: choose **Deploy from a branch**.
   **Branch:** `main`, folder **`/ (root)`** → **Save**.
6. Wait 1–2 minutes and refresh. The address appears at the top:
   `https://YOUR-USERNAME.github.io/harisree-clinic/`

### Option B: with Git on the command line
```bash
cd harisree-clinic
git init
git add .
git commit -m "Clinic website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/harisree-clinic.git
git push -u origin main
```
Then do steps 4–6 above.

### Updating the site later
Edit files on GitHub (open the file → ✏️ pencil icon → **Commit changes**) or push again with Git. The live site updates in about a minute. Hard-refresh (Ctrl+Shift+R) if you still see the old version.

> Tip: name the repository `YOUR-USERNAME.github.io` to get the shorter address `https://YOUR-USERNAME.github.io/`.

---

## 6. Connect a custom domain (optional)

Example: `www.harisreeclinic.in`

1. Buy the domain from any registrar (GoDaddy, Hostinger, BigRock, Namecheap, …).
2. In GitHub: **Settings → Pages → Custom domain** → enter `www.harisreeclinic.in` → **Save**. (GitHub adds a `CNAME` file to the repo automatically. Keep it.)
3. At your registrar's **DNS settings** add:

   | Type | Name / Host | Value |
   |---|---|---|
   | `CNAME` | `www` | `YOUR-USERNAME.github.io` |
   | `A` | `@` | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |

   (The four `A` records make the bare `harisreeclinic.in` work too.)
4. Wait for DNS to update (from 15 minutes up to 24 hours). Then tick **Enforce HTTPS** in **Settings → Pages**.
5. Update the `og:url`, `og:image` and canonical URLs in `index.html` to the new domain.

Because every path in the site is relative (`./assets/...`), nothing else needs to change.

---

## 7. After launch checklist

- [ ] All `[placeholders]` replaced; clinic name spelling confirmed
- [ ] Phone, WhatsApp and email tested from a mobile phone
- [ ] "Open in Google Maps" points to the right place (best: set `contact.mapsUrl` to the clinic's own Google Maps share link)
- [ ] Testimonials are real (or hidden)
- [ ] Social preview checked by pasting the link into WhatsApp
- [ ] Optional: register the clinic on **Google Business Profile** and link to this site

---

*Medical disclaimer: website content is for general information only and is not a substitute for professional medical advice.*
