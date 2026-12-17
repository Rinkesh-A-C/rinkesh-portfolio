# 🚀 Rinkesh's Portfolio

Welcome to my personal portfolio!

## 🌐 Visit My Live Portfolio

### 👉 [CLICK HERE TO VIEW MY PORTFOLIO](https://rinkesh-portfolio.vercel.app/)

Explore my skills, projects, achievements and experience.

# Rinkesh A C — Personal Portfolio Desc

A responsive React + Vite portfolio built around the information supplied by Rinkesh.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the folder in VS Code.
3. Open the integrated terminal and run:

```bash
npm install
npm run dev
```

4. Open the localhost URL printed by Vite.

## Add your personal files later

You do not need to upload your photo, certificates or offer letters now. The site is prepared for them.

- **Profile photo:** add your image as `public/assets/profile.jpg`. The hero automatically uses it; until then it displays a designed placeholder.
- **Resume:** add your PDF as `public/resume.pdf`. The Download Resume button points to this file.
- **Certificates:** add images or PDFs under `public/assets/certificates/`, then add their filenames and optional verification URLs to the `credentials` or `achievements` arrays in `src/App.jsx`.
- **Internship offer letters/certificates:** add files under `public/assets/experience/` and link them from the relevant entry in the `internships` array in `src/App.jsx`.
- **Project screenshots:** add images under `public/assets/projects/` and reference them in the matching project entry.

Keep documents intended only for recruiters private until you are comfortable publishing them. Avoid publishing personal IDs, signatures, addresses or sensitive information visible in offer letters/certificates.

## Update content

Most portfolio content is kept in editable arrays near the top of `src/App.jsx`:
- `profile`
- `skillGroups`
- `projects`
- `internships`
- `credentials`
- `achievements`

Your supplied academic details are displayed as:
- Current CGPA: 8.3
- Semester 5 GPA: 8.7

## Contact form

The current form validates required fields and opens the visitor's default email app using `mailto:`. It does not send messages directly from a server. For production email delivery, connect a service such as Formspree or a backend endpoint and add its endpoint/configuration.

## Build and deploy

```bash
npm run build
```

Deploy the generated `dist/` directory to Vercel, or import this project repository into Vercel.
