# NexLink AI - Deployment Instructions

## Step 1: Create GitHub Repository
1. Log in to your GitHub account: `taz261`.
2. Create a new repository named **`QR-link`**.
3. Do **not** initialize with README, .gitignore, or License (since we already have them).

## Step 2: Push Local Code to GitHub
Run the following commands in your terminal:

```bash
git remote add origin https://github.com/taz261/QR-link.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to GitHub Pages
To deploy the site to GitHub Pages, run:

```bash
npm run deploy
```

This command will:
1. Build the project.
2. Push the build artifacts to the `gh-pages` branch on GitHub.

## Step 4: Verify Deployment
1. Go to your repository settings on GitHub: `https://github.com/taz261/QR-link/settings/pages`
2. Ensure the source is set to **Deploy from a branch**.
3. Select the **`gh-pages`** branch and the **`/ (root)`** folder.
4. Your site will be live at: **https://taz261.github.io/QR-link/**

## Troubleshooting
If you see a 404 error, wait a few minutes for GitHub Pages to deploy.
If the styling is broken, ensure `base: '/QR-link/'` is correct in `vite.config.ts`.
