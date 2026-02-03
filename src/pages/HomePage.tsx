import { Header } from '../components/Header';
import { KYCBanner } from '../components/KYCBanner';
import { UserDashboard } from '../components/UserDashboard';
import { PromoCarousel } from '../components/PromoCarousel';
import { QuickActions } from '../components/QuickActions';
import { FeatureList } from '../components/FeatureList';

export function HomePage() {
  return (
    <>
      <Header />
      <KYCBanner />
      <main>
        <UserDashboard />
        <PromoCarousel />
        <QuickActions />
        <FeatureList />
      </main>
    </>
  );
}
