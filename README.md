# DomiSport

A social sports pickup app for the Dominican Republic — find a game, host your own, and coordinate with your team, with a few AI-assisted touches built in.

## Concept

DomiSport (formerly "Bro Ball") solves a simple problem: it's hard to find people to play with. Users browse pickup games by sport, location, skill level, and cost, join one with a tap, or host their own and rally a team. A live team chat keeps everyone coordinated.

## Features

- **Game discovery** — browse and filter live games by sport, gender, level, and cost
- **Host a game** — create a listing with location (Google Maps / Waze link), date, player cap, and cost
- **Team chat** — real-time group chat per game
- **AI writing assistant** (Genkit + Gemini) — enhances game descriptions, suggests catchy titles, generates hashtags, drafts push-notification copy, and gently rewrites toxic chat messages into positive alternatives
- **Google sign-in**

## Stack

- **Next.js 15** (App Router, Turbopack) + **TypeScript**
- **Firebase** — Auth and Firestore (live game data via `onSnapshot`)
- **Genkit** with the Google AI (Gemini) plugin for the AI features
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Hook Form** + **Zod** for form validation

## Running locally

1. Install dependencies:
   ```
   npm install
   ```
2. Create a Firebase project (Auth + Firestore enabled) and a `.env.local` with:
   ```
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   ```
   (values from Firebase Console → Project Settings → your web app's SDK config)
3. For the AI features, also set a Gemini API key: `GOOGLE_API_KEY=` or `GEMINI_API_KEY=`
4. Start the dev server:
   ```
   npm run dev
   ```

Note: `next build` statically prerenders the auth pages, so a production build also requires the Firebase env vars above to be set at build time.
