# Final GitHub Submission Guide

## 1. Extract and verify

1. Extract the downloaded archive.
2. Open the `frontend-internship-submission` folder in VS Code.
3. Install and run FE-01 and FE-02 separately using the root README instructions.
4. Run each project's typecheck, tests and production build. Resolve errors before continuing.
5. Capture genuine screenshots and a short screen recording of each working project. Put them in the corresponding `screenshots/` folder.
6. Complete the reflection templates with the work you personally completed.

## 2. Create one public GitHub repository

1. Sign in to GitHub and choose **New repository**.
2. Name it `frontend-development-internship`.
3. Set visibility to **Public**.
4. Do not initialize it with another README (this archive already contains one).
5. From a terminal opened in the extracted repository root, run:

```bash
git init
git add .
git commit -m "Initial commit: frontend internship projects"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/frontend-development-internship.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Check that the repository opens in a private/incognito browser window while signed out.

## 3. Deploy (only after local builds pass)

Deploy FE-01 and FE-02 as separate projects if your hosting provider requires a single app per deployment. Set the project root directory to the relevant folder. For Next.js use the FE-01 folder; for Vite use the FE-02 folder. Add the resulting real deployment URL(s) to the project READMEs and submission form. Do not enter a made-up URL.

## 4. Submission form

- **GitHub Repository URL:** the public repository URL.
- **Live Deployment URL:** a working deployed URL; if the form accepts one URL only, use a small landing page/README that links to both deployments, or use the primary working demo and mention the second project in Notes.
- **Google Drive Folder URL:** optional; share supporting slides/videos as “Anyone with the link — Viewer”.
- **Notes / Summary:** use `REVIEWER-NOTES.md` as the basis.

## 5. One-time submission safety

Before clicking Submit, verify repository visibility, both folders, README instructions, real commit history, successful local builds, working public deployment(s), screenshots, test output and final notes. Submission is described as locked, so do not submit until the checklist is genuinely complete.
