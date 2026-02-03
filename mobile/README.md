# LP Mobile (Sowantishtey)

React Native (Expo) mobile app matching the web app layout and Figma design system.

## Design system

Same tokens as the web app:

- **Colors**: Primary `#113DBC`, greys, warning `#F9A63A`
- **Typography**: Inter, Heading 4/6, Body 2 Semibold, Caption 1/2
- **Spacing**: 4–32px
- **Radius**: 4–12px, full pill
- **Shadows**: sm, md, lg

## Setup

1. Install dependencies:
   ```bash
   cd mobile && npm install
   ```

2. (Optional) Create `.env` or set:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

3. Start:
   ```bash
   npm start
   ```
   Then press `i` for iOS simulator or `a` for Android emulator.

## Structure

- `theme.ts` – design tokens
- `src/components/` – Header, KYCBanner, UserDashboard, PromoCarousel, QuickActions, FeatureList, TabBar, PageHeader
- `src/screens/` – Home, Scan, History, MyClaims, Catalogue, Leaderboard, SpinAndWin, PromotionalOffers
- `src/navigation/` – Bottom tabs (Home, Scan, History) + stack for secondary screens

## Assets

Add `assets/icon.png`, `assets/splash-icon.png`, and `assets/adaptive-icon.png` for production, or use Expo defaults.
