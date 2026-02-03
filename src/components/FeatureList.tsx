import { ChevronRight, MessageCircle, LayoutGrid, Trophy, CircleDot, Percent } from 'lucide-react';
import './FeatureList.css';
import { useNavigate } from 'react-router-dom';

const features = [
  { id: 'my-claims', label: 'My claims', icon: MessageCircle, path: '/my-claims' },
  { id: 'catalogue', label: 'Catalogue', icon: LayoutGrid, path: '/catalogue' },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
  { id: 'spin-and-win', label: 'Spin and Win', icon: CircleDot, path: '/spin-and-win' },
  { id: 'promotional-offers', label: 'Promotional Offers', icon: Percent, path: '/promotional-offers' },
] as const;

export function FeatureList() {
  const navigate = useNavigate();

  return (
    <section className="feature-list">
      {features.map(({ id, label, icon: Icon, path }) => (
        <button
          key={id}
          type="button"
          className="feature-list__item"
          onClick={() => navigate(path)}
        >
          <Icon size={24} strokeWidth={2} className="feature-list__icon" />
          <span className="feature-list__label">{label}</span>
          <ChevronRight size={20} strokeWidth={2} className="feature-list__arrow" />
        </button>
      ))}
    </section>
  );
}
