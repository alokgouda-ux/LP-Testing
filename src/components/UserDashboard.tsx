import './UserDashboard.css';

interface UserDashboardProps {
  userName?: string;
  totalPoints?: number;
  role?: string;
  minRedemptionPoint?: number;
}

export function UserDashboard({
  userName = 'UserName UserName',
  totalPoints = 2345,
  role = 'Distributor',
  minRedemptionPoint = 100,
}: UserDashboardProps) {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning!';
    if (hour < 17) return 'Good afternoon!';
    return 'Good evening!';
  };

  return (
    <section className="user-dashboard">
      <div className="user-dashboard__top">
        <div className="user-dashboard__info">
          <p className="user-dashboard__greeting">{greeting()}</p>
          <div className="user-dashboard__name-row">
            <h1 className="user-dashboard__name">{userName}</h1>
            <span className="user-dashboard__role">{role}</span>
          </div>
        </div>
        <div className="user-dashboard__points">
          <span className="user-dashboard__points-label">Total Points</span>
          <span className="user-dashboard__points-value">{totalPoints.toLocaleString()}</span>
        </div>
      </div>
      <p className="user-dashboard__min-redemption">
        Min. Redemption Point: {minRedemptionPoint}
      </p>
      <button type="button" className="user-dashboard__redeem">
        Redeem now
      </button>
    </section>
  );
}
