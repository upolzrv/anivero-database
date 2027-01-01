# AniVero Database

Anime metadata and episode-stream database with a web-based admin studio.

## Features
- Anime records: title, slug, synopsis, poster/banner, genres, type, status, year and rating.
- Multiple seasons per anime and multiple episodes per season.
- Per-episode stream URL fields (HLS .m3u8 or MP4 URLs supported as stored metadata).
- Web admin: create, edit and delete anime, seasons and episodes.
- JSON database stored in this repository at `data/anime.json`; every admin save creates a Git commit.
- Public read-only database endpoint: `/api/data`.

## Deploy
This project uses Vite + React + TypeScript and Vercel serverless API routes.

1. Import this repository into Vercel.
2. Add environment variables:
   - `ANIVERO_GITHUB_TOKEN`: fine-grained GitHub token with **Contents: Read and write** permission for this repository only.
   - `ANIVERO_ADMIN_PASSWORD`: a long, unique admin password.
   - `ANIVERO_SESSION_SECRET`: a separate random secret (at least 32 characters) used to sign the HTTP-only admin session cookie.
3. Deploy. Visit the site and use Admin login.

Never put the GitHub token in frontend code or commit it to this repository. The admin cookie is HTTP-only and expires after 8 hours.

## Local development
```bash
npm install
npm run dev
```
The admin API requires Vercel's local environment setup (`vercel dev`) and the two environment variables.

## Data shape
See `data/anime.json` and `src/types.ts`. Stream URLs are stored as metadata only; this project does not host or proxy video files. Only add streams you own or are authorized to distribute.

Made by UPOL
