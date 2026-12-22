# AIT-Analysis

Next.js App Router site for the US AI training platforms directory and the five-platform comparison.

The original static pages are kept in `legacy/` as source.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the directory and [http://localhost:3000/comparison](http://localhost:3000/comparison) for the comparison.

## Production build

```bash
npm run build
npm start
```

Vercel uses `vercel.json` so this branch deploys as a Next.js app. The project was originally created for the static HTML files.
