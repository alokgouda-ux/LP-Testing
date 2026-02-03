import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { HomePage } from './pages/HomePage';
import { MyClaimsPage } from './pages/MyClaimsPage';
import { CataloguePage } from './pages/CataloguePage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { SpinAndWinPage } from './pages/SpinAndWinPage';
import { PromotionalOffersPage } from './pages/PromotionalOffersPage';
import { ScanPage } from './pages/ScanPage';
import { HistoryPage } from './pages/HistoryPage';
import './pages/Page.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="my-claims" element={<MyClaimsPage />} />
          <Route path="catalogue" element={<CataloguePage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="spin-and-win" element={<SpinAndWinPage />} />
          <Route path="promotional-offers" element={<PromotionalOffersPage />} />
          <Route path="scan" element={<ScanPage />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Layout() {
  return (
    <>
      <main className="app-main">
        <Outlet />
      </main>
      <BottomNav />
    </>
  );
}

export default App;
