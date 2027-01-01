# AniVero Database

TypeScript anime catalogue and admin CMS backed by Neon PostgreSQL.

## Stack
React + TypeScript + Vite, Neon PostgreSQL, Vercel TypeScript API routes.

## Features
Public anime catalogue, search and filters; featured banner; poster, thumbnail, background and trailer URLs; genres and studios; seasons, episodes and multiple stream sources; admin login and create/edit/delete/publish management.

## Neon
Project: long-cherry-27504262
Branch: br-orange-mouse-bj90vkew (production)
Database: neondb
Tables: anime, seasons, episodes, stream_sources, genres, anime_genres, studios, anime_studios.

## Vercel environment variables
- DATABASE_URL: pooled Neon connection string for the project, branch and database above.
- ANIVERO_ADMIN_PASSWORD: unique strong admin password.
- ANIVERO_SESSION_SECRET: random secret, at least 32 characters.

Keep secrets out of Git and frontend code. Use only media URLs you own or are authorized to use.

## Local
npm install
npm run dev
Use vercel dev for local serverless API routes with environment variables.

Made by UPOL
