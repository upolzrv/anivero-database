# AniVero Database

Anime catalogue and content-management website built with React + TypeScript, Express 5 and Neon PostgreSQL.

## Render deployment

This repository is configured as a Render Node.js Web Service.

1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint** and connect this repository (or create a Web Service with the settings below).
3. Render settings:
   - Runtime: Node
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Health check path: `/api/auth`
4. Add environment variables:
   - `DATABASE_URL`: Neon pooled connection string for project `long-cherry-27504262`, branch `br-orange-mouse-bj90vkew`, database `neondb`.
   - `ANIVERO_ADMIN_PASSWORD`: a strong, private admin password.
   - `ANIVERO_SESSION_SECRET`: a random secret; Render can generate this automatically.
5. Deploy. The server listens on Render's `PORT` and serves the Vite build plus the TypeScript API.

The `render.yaml` Blueprint declares the service and secret environment variables. It intentionally does not contain database credentials.

## Local development

```bash
npm install
npm run dev
```

Set the three environment variables above before running locally.

## Data model

Anime, seasons, episodes, stream sources, genres, anime-genre relations, studios and anime-studio relations are stored in Neon PostgreSQL.

Only publish media that you own or are authorized to use.

Made by UPOL
