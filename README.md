# Engineering Portfolio — Setup & Maintenance Guide

A clean, professional portfolio site built with React + Vite + TypeScript + Tailwind CSS,
deployed via GitHub Pages.

---

## Table of Contents

1. [One-time Setup](#one-time-setup)
2. [Run Locally](#run-locally)
3. [Deploy to GitHub Pages](#deploy-to-github-pages)
4. [How to Customize](#how-to-customize)
   - [Your Name & Contact Info](#your-name--contact-info)
   - [Add / Edit a Project](#add--edit-a-project)
   - [Add / Edit a Blog Post](#add--edit-a-blog-post)
   - [Replace the Resume PDF](#replace-the-resume-pdf)
   - [Add Images](#add-images)
   - [Change Colors or Theme](#change-colors-or-theme)
5. [File Map](#file-map)
6. [Troubleshooting](#troubleshooting)

---

## One-time Setup

### Prerequisites (install once on the upload computer)

- **Node.js 18+** — https://nodejs.org (use the LTS version)
- **Git** — https://git-scm.com
- A **GitHub account** with a repository named, e.g., `my-portfolio`

### Step 1 — Clone or initialize the repo

If this is a fresh repo:

```bash
git init
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Or if you already have a repo and are adding these files to it, just copy the project files in.

### Step 2 — Set your repo name in two places

**`vite.config.ts`** — change `your-repo-name` to your actual repo name:
```ts
base: '/your-repo-name/',  // e.g., '/my-portfolio/'
```

**`src/App.tsx`** — same change:
```ts
const BASENAME = '/your-repo-name';  // e.g., '/my-portfolio'
```

Also update in `src/pages/Resume.tsx`:
```ts
const RESUME_PATH = '/your-repo-name/resume.pdf';
```

### Step 3 — Install dependencies

```bash
npm install
```

### Step 4 — Enable GitHub Pages with Actions

1. Go to your GitHub repo → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Save

That's it. Every time you push to `main`, the site builds and deploys automatically.

---

## Run Locally

```bash
npm run dev
```

Opens at `http://localhost:5173/your-repo-name/`

To build and preview the production version:

```bash
npm run build
npm run preview
```

---

## Deploy to GitHub Pages

Push to the `main` branch:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

The GitHub Action (`.github/workflows/deploy.yml`) runs automatically and publishes the site.

Your site will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Deployment takes about 1–2 minutes. Check the **Actions** tab in your repo to watch progress.

---

## How to Customize

### Your Name & Contact Info

Search for `✏️ EDIT` comments across these files:

| File | What to change |
|------|---------------|
| `src/components/Navbar.tsx` | Your name in the top-left |
| `src/components/Footer.tsx` | Name, tagline, email, LinkedIn, GitHub |
| `src/pages/Home.tsx` | Name, title, intro paragraph, skills |
| `src/pages/About.tsx` | Full bio, interests, education, location |
| `src/pages/Contact.tsx` | Email, LinkedIn, GitHub |
| `index.html` | Page `<title>` tag |

---

### Add / Edit a Project

Open **`src/data/projects.ts`** and add an entry to the `projects` array:

```ts
{
  slug: 'my-new-project',          // URL: /projects/my-new-project
  title: 'Descriptive Project Title',
  category: 'CAD & Mechanical Design',  // must match one of the defined categories
  summary: 'One or two sentence summary shown on the card.',
  tools: ['Fusion 360', 'Python'],
  featured: false,                 // set true to show on homepage
  thumbnail: '/your-repo-name/images/my-project-thumb.jpg',
  heroImage: '/your-repo-name/images/my-project-hero.jpg',
  overview: 'Full paragraph overview...',
  problem: 'What problem were you solving...',
  goals: ['Goal one', 'Goal two', 'Goal three'],
  role: 'Describe your role on the project...',
  process: ['Step one', 'Step two', 'Step three'],
  results: 'What was the outcome...',
  lessons: ['Lesson one', 'Lesson two'],
  gallery: ['/your-repo-name/images/my-project-1.jpg'],
},
```

**Available categories:**
- `'CAD & Mechanical Design'`
- `'Research Prototypes'`
- `'Medical Device / Biomedical Design'`
- `'3D Printing'`
- `'Software & Data Analysis'`
- `'Class Projects'`

---

### Add / Edit a Blog Post

Open **`src/data/posts.ts`** and add an entry to the `posts` array:

```ts
{
  slug: 'my-post-title',            // URL: /blog/my-post-title
  title: 'Post Title',
  date: '2024-12-01',               // YYYY-MM-DD format
  tags: ['3D Printing', 'PETG'],
  preview: 'One sentence shown in the list.',
  content: `Full post text here.

Separate paragraphs with a blank line.

Lines starting with "- " become a bulleted list:
- Item one
- Item two
- Item three`,
},
```

Posts automatically sort newest-first.

---

### Replace the Resume PDF

1. Place your PDF file at **`public/resume.pdf`**
2. Make sure `RESUME_PATH` in `src/pages/Resume.tsx` is set to `/your-repo-name/resume.pdf`

The Resume page will embed the PDF and provide a download button automatically.

---

### Add Images

1. Place image files in the **`public/images/`** folder (create it if needed)
2. Reference them in project data using the path `/your-repo-name/images/filename.jpg`

Example:
```ts
thumbnail: '/my-portfolio/images/grip-fixture-thumb.jpg',
```

**Image tips:**
- Thumbnail images: aim for ~800×450px (16:9 ratio)
- Hero images: aim for ~1600×900px
- Keep file sizes reasonable — compress JPEGs to 80% quality for web

---

### Change Colors or Theme

Open **`tailwind.config.js`** and edit the `accent` color:

```js
colors: {
  accent: {
    DEFAULT: '#2563eb',   // main blue — change this to your preferred accent
    light: '#3b82f6',
    dim: '#1d4ed8',
  }
},
```

The `bg-accent`, `text-accent`, and `border-accent` classes throughout the site will update automatically.

To change fonts, edit the `fontFamily` section in `tailwind.config.js` and update the Google Fonts `<link>` in `index.html`.

---

## File Map

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions auto-deploy (don't edit)
├── public/
│   ├── 404.html                ← SPA routing fix for GitHub Pages (don't edit)
│   ├── resume.pdf              ← ✏️ Replace with your resume
│   └── images/                 ← ✏️ Add your project photos here
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          ← ✏️ Edit your name
│   │   ├── Footer.tsx          ← ✏️ Edit name, email, links
│   │   ├── ProjectCard.tsx     ← Card layout (no edits needed)
│   │   ├── SectionHeader.tsx   ← Reusable header (no edits needed)
│   │   └── SkillBadge.tsx      ← Reusable badge (no edits needed)
│   ├── data/
│   │   ├── projects.ts         ← ✏️ ADD / EDIT your projects here
│   │   └── posts.ts            ← ✏️ ADD / EDIT blog posts here
│   ├── pages/
│   │   ├── Home.tsx            ← ✏️ Edit intro text and skills
│   │   ├── Projects.tsx        ← Project list (auto-populated from data)
│   │   ├── ProjectDetail.tsx   ← Project detail (auto-populated from data)
│   │   ├── Blog.tsx            ← Post list (auto-populated from data)
│   │   ├── BlogPost.tsx        ← Post detail (auto-populated from data)
│   │   ├── Resume.tsx          ← ✏️ Update resume path + skill list
│   │   ├── About.tsx           ← ✏️ Edit bio, interests, education
│   │   └── Contact.tsx         ← ✏️ Edit email, LinkedIn, GitHub
│   ├── App.tsx                 ← ✏️ Update BASENAME to match repo name
│   ├── main.tsx                ← Entry point (no edits needed)
│   └── index.css               ← Global styles (minor edits OK)
├── index.html                  ← ✏️ Update <title> tag
├── vite.config.ts              ← ✏️ Update base to match repo name
├── tailwind.config.js          ← ✏️ Edit colors/fonts here
├── package.json                ← Dependencies (no edits needed)
└── tsconfig.json               ← TypeScript config (no edits needed)
```

---

## Troubleshooting

### Site shows 404 after deploy

- Check that `vite.config.ts` base and `src/App.tsx` BASENAME both match your exact repo name
- In GitHub repo Settings → Pages → Source must be set to **GitHub Actions**

### Navigating directly to a URL (e.g. `/projects/my-slug`) gives 404

- This is handled by `public/404.html`. Make sure that file exists and has not been deleted.

### Build fails in GitHub Actions

- Check the Actions tab for the error message
- Most common cause: TypeScript type error. Run `npm run build` locally first to catch errors before pushing.

### Fonts look wrong locally

- The fonts load from Google Fonts — you need an internet connection when running `npm run dev`

### Images not showing

- Make sure images are in `public/images/` and the path in `projects.ts` starts with `/your-repo-name/images/`
- Paths are case-sensitive on Linux (GitHub Actions runs Linux)

### Resume PDF not loading

- Confirm `public/resume.pdf` exists
- Confirm `RESUME_PATH` in `Resume.tsx` matches your repo name exactly
