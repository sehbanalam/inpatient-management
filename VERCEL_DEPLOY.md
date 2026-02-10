# Deployment Instructions for Vercel

This project is configured for deployment on Vercel as a Single Page Application (SPA).

## Prerequisites

1.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com).
2.  **Repo Connection**: Push your code to GitHub, GitLab, or Bitbucket.

## Configuration Steps

I have added a `vercel.json` file to handle routing rewrites (ensuring all routes serve `index.html`).

### 1. Import Project
- Go to Vercel Dashboard -> **Add New** -> **Project**.
- Select your repository.

### 2. Configure Project Settings
Vercel should automatically detect the **Angular** framework. However, you MUST verify the **Output Directory**.

- **Framework Preset**: Angular
- **Build Command**: `ng build` (default)
- **Output Directory**: `dist/inpatient-management/browser`
  - *Note*: Verify this path matches your build output. The latest Angular Application Builder outputs to a `browser` subdirectory. If your deployment shows a 404 or directory listing, update this setting.

### 3. Environment Variables
This project currently uses mock data (`public/data/*.json`) and static credentials in `auth.service.ts`. No environment variables are required for the initial deployment.

## Verify Deployment
After deployment, check that:
- The dashboard loads.
- Direct navigation to deep links (e.g., `/patients`) works (handled by `vercel.json`).
- Data loads correctly (e.g., in Patient List).

## Troubleshooting
- **404 on Refresh**: Ensure `vercel.json` is present and rewrites are active.
- **Assets 404**: Ensure the Output Directory is correct.
