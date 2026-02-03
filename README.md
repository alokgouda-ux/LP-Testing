# Loyalty Program Webapp

A mobile-first loyalty program dashboard built from Figma design, using React, TypeScript, and Supabase.

## Design System

The UI follows the Figma design system variables:

- **Colors**: Primary (#113DBC), Background White (#FFFFFF), Grey 300 (#ECF3F5), Warning (#F9A63A)
- **Typography**: Inter font family with Heading 4/6, Body 2, Caption 1/2
- **Icons**: Lucide React (bell, user, alert, bank, message, grid, trophy, wheel, percent, home, QR, history)

## Supabase Tables

The app connects to these Supabase tables:

- **my_claims** – User claim submissions
- **catalogue** – Redeemable items catalog
- **leaderboard** – User rankings
- **spin_and_win** – Spin game results
- **promotional_offers** – Active promotions

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file (see `.env.example`):
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Run the Supabase migration in your project's SQL editor:
   - Copy contents of `supabase/migrations/001_create_tables.sql`
   - Execute in Supabase Dashboard → SQL Editor

4. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` – Start development server
- `npm run build` – Production build
- `npm run preview` – Preview production build
