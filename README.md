# Bumble Premium Health Operating Dashboard

This is a polished Vite + React dashboard for the Session 24 Bumble assignment. It uses the uploaded Marketing, Product and Finance workbooks as aggregated inputs and does **not** assume row-level joins across the three datasets.

## Quick start in Codex

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Fast deploy

### Vercel
1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Keep defaults:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

### Netlify
1. Drag-and-drop the folder after running `npm run build`, or connect the GitHub repo.
2. Build command: `npm run build`
3. Publish directory: `dist`

## Presentation story

Recommendation: Restore a guided profile-completion gate and trigger Date Prompt after weak early-message signals, while shifting Tier 2/3 acquisition toward female supply. Target profile completion: 65%. Target conversation depth: 25%. Timeline: 60 days.

Key evidence:
- Profile completion is red at 33.8% in Dec 2024.
- Conversation depth is red at 13.7% in Nov 2024.
- Both-complete matches reach 27.0% conversation depth; both-incomplete matches reach 8.7%.
- Tier 2/3 male subscriber churn is 14.1%, indicating a supply/quality pocket rather than a broad pricing problem.
- ARPU is green at $27.71 in Nov 2024, but revenue and subscribers are declining.

## Files

- `src/App.jsx` - dashboard UI and charts
- `src/dashboardData.js` - aggregated KPI and segment data
- `src/styles.css` - visual design
- `package.json` - Vite/React/Recharts setup
