# Abraham Bogale — Portfolio & Blog

Personal portfolio and technical blog for **Abraham Bogale**, Senior QA Engineer & Full-Stack Web Developer based in Addis Ababa, Ethiopia.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

---

## Features

- **Bento Hero & Editorial Design**: Dark Obsidian / Warm Paper theme with Electric Lime & Forest Emerald accents, dark/light mode toggle (`next-themes`), and architectural grid layout.
- **Quick Navigation (`Ctrl+K` / `Cmd+K`)**: Command palette for instant keyboard navigation across pages, resume, and theme switching.
- **Pages Included**:
  - `/` — Bento Hero, Enterprise QA Track Record, Featured Projects, Services, and Latest Field Notes
  - `/about` — Engineering background, B.Sc. in Electrical & Computer Engineering (Hawassa University), certifications, and languages
  - `/experience` (and `/skills`) — Interactive filterable timeline (Kifiya Financial Technology, Ablaze Labs, EagleLion System Technology / Dashen Bank Super App, Zare Innovations, Safaricom Ethiopia / M-PESA, Freelance) + skill categories
  - `/projects` & `/projects/[slug]` — Filterable project showcase with dedicated case-study pages
  - `/services` — QA Leadership & Automation, Full-Stack Web Development, UI/UX Redesigns, and CMS Solutions
  - `/blog` & `/blog/[slug]` — Tag-filterable technical articles
  - `/admin` — Password-protected Blog Publishing Studio (create, edit, preview, publish/unpublish, and delete posts)
  - `/contact` — EmailJS-powered contact form and direct contact channels

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env.local` file (see `.env.example`):
```env
ADMIN_PASSWORD=your-secure-admin-password
```
*(If omitted, `/admin` defaults to `abod-admin-2026` for local development.)*

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build
```bash
npm run build
npm run start
```

---

## Deploying to Netlify

The repository includes [netlify.toml](netlify.toml) pre-configured for Next.js (`npm run build` / `.next`).

1. Push your repository to GitHub.
2. In Netlify, import the repository from GitHub.
3. Add `ADMIN_PASSWORD` under **Site configuration → Environment variables**.
4. Deploy.

> **Note on `/admin` persistence:** Blog posts are currently stored in `data/blog-posts.json`. On serverless platforms like Netlify where the filesystem is read-only/ephemeral, seeded posts display normally, while live `/admin` publishing requires connecting `src/lib/blog-store.ts` to an external database (such as MongoDB Atlas or Netlify Blobs).

---

## Contact

- **Email:** abreshrandom@gmail.com
- **GitHub:** [github.com/abodaa](https://github.com/abodaa)
- **LinkedIn:** [linkedin.com/in/abraham-bogale](https://www.linkedin.com/in/abraham-bogale)
