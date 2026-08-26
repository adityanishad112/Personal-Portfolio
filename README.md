# Aditya Nishad — Portfolio

A modern, dark-themed developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**.

Sections: Hero · About · Projects · Skills · Education · Achievements · Contact.

---

## 🚀 Run it locally

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

> On this machine, if `npm run dev` fails with an `npm-prefix.js` error, run Next directly instead:
> ```bash
> node node_modules/next/dist/bin/next dev
> ```

Build for production:

```bash
npm run build
npm run start
```

---

## ✏️ How to customise

**Almost all content lives in one file: [`lib/data.ts`](lib/data.ts).**
Edit it to change your bio, projects, skills, education, achievements and links — no need to touch the components.

Things to do after your first run (search for these markers in `lib/data.ts`):

| Marker | What to do |
|---|---|
| `TODO-LINKEDIN` | Confirm / replace your LinkedIn profile URL. |
| `photo: ""` | Add a real photo: drop `avatar.jpg` into `public/` and set `photo: "/avatar.jpg"`. Until then a clean **"AN"** monogram is shown. |

> ✅ The live **Render** links for TechMart & Manshik-Santulan-Score are already wired up — the "Live Demo" buttons appear automatically.

**Résumé:** replace `public/resume.pdf` with your latest resume export (keep the same filename).

**Colours:** the violet → cyan accent is defined in [`tailwind.config.ts`](tailwind.config.ts) under `colors.accent`.

**Contact form:** it opens the visitor's email client (`mailto:`) pre-addressed to you — works with zero setup. To collect submissions without email, swap the `onSubmit` handler in [`components/Contact.tsx`](components/Contact.tsx) for a [Formspree](https://formspree.io) endpoint.

---

## ☁️ Deploy

### Option A — Vercel (recommended, easiest)

1. Push this folder to a GitHub repo (see below).
2. Go to **[vercel.com](https://vercel.com)** → **Add New → Project** → import the repo.
3. Vercel auto-detects Next.js. Click **Deploy**. Done — you get a live URL.

### Option B — GitHub Pages (static export)

This project is configured for static export (images are `unoptimized`). To publish at
`https://adityanishad112.github.io`:

1. Add `output: "export"` to `next.config.mjs`.
2. Run `npm run build` → outputs a static site to `out/`.
3. Push `out/` to a `adityanishad112.github.io` repo (or use a GitHub Actions workflow).

> The contact form and all animations work fine as a static export because there's no server-side code.

---

## 📦 Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/adityanishad112/portfolio.git
git push -u origin main
```

---

## 🗂️ Project structure

```
app/
  layout.tsx        # fonts, <html>, metadata
  page.tsx          # assembles all sections
  globals.css       # Tailwind + design tokens
  icon.svg          # favicon (AN monogram)
components/
  Navbar, Hero, About, Projects, Skills,
  Education, Achievements, Contact, Footer
  ui/               # Reveal (animations), SectionHeading, Avatar
lib/
  data.ts           # ← ALL your content lives here
public/
  resume.pdf        # ← replace with your latest resume
```

Built by Aditya Nishad · Inspired by modern developer portfolios.
