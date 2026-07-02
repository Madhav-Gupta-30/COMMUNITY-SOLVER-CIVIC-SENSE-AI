# Citizen Complaint & Issue Tracker

A full-stack civic issue tracking system that lets citizens report complaints with geolocation, track status and priority, and lets department/admin users manage, categorize, and resolve them. Includes AI-powered complaint categorization, a community verification/trust-score system, leaderboards, and multi-language support.

> **Note:** This project was originally written in TypeScript and has been converted to plain JavaScript (JSX). All type annotations and interfaces were stripped; runtime logic is unchanged.

## Features

- Citizen complaint submission with photo upload and map-based location picking
- Real-time status tracking (Timeline, Status & Priority badges)
- AI-assisted complaint categorization (Google Gemini)
- Admin dashboard: manage complaints, categorization, and users
- Department dashboard: view and resolve assigned complaints
- Community verification and trust score system
- Credits & rewards / leaderboard system
- Multi-language UI (language selector + translations)
- Interactive map view of reported issues (Leaflet)

## Tech Stack

**Frontend:** React 19, React Router, Vite, Tailwind CSS, Recharts, D3, Leaflet / react-leaflet, Motion, Lucide icons

**Backend:** Node.js, Express, Google GenAI SDK (Gemini)

**Data:** JSON file-based store (`src/data/complaints-db.json`)

## Project Structure

```
├── index.html              # App entry HTML
├── server.js                # Express backend (API + AI categorization)
├── vite.config.js           # Vite build config
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # App routes/layout
│   ├── components/           # Reusable UI components
│   ├── pages/                 # Route-level page components
│   ├── context/                # React context providers (Auth, Complaints, Language)
│   ├── services/                # API clients (real + mock)
│   ├── data/                     # Mock data and JSON "database"
│   └── utils/                     # Helpers (e.g. translations)
```

## Prerequisites

- Node.js 18+

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
   > This project pins React 19 while `react-leaflet` expects React 18 as a peer dependency. If `npm install` fails with an `ERESOLVE` error, run:
   > ```bash
   > npm install --legacy-peer-deps
   > ```

2. Configure environment variables — copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```
   - `GEMINI_API_KEY` — Google Gemini API key, used server-side for AI complaint categorization
   - `GOOGLE_MAPS_PLATFORM_KEY` — Google Maps Platform key, used client-side for maps/geolocation

3. Run the app in development mode:
   ```bash
   npm run dev
   ```

## Build & Run for Production

```bash
npm run build   # builds the frontend (Vite) and bundles the server (esbuild)
npm start       # runs the bundled server from dist/server.cjs
```

## Scripts

| Script          | Description                                      |
|-----------------|---------------------------------------------------|
| `npm run dev`   | Start the Express server (serves API + dev app)    |
| `npm run build` | Build frontend assets and bundle the backend server |
| `npm start`     | Run the production server bundle                    |