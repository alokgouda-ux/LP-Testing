import { useEffect, useState } from 'react';
import { ChevronLeft, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';

type LeaderboardEntry = Database['public']['Tables']['leaderboard']['Row'];

export function LeaderboardPage() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        setError(null);
        const { data, error: err } = await supabase.from('leaderboard').select('*').order('rank').limit(20);
        if (err) throw err;
        setEntries(data || []);
      } catch (e) {
        setEntries([]);
        setError(e instanceof Error ? e.message : 'Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <button type="button" className="page-back" onClick={() => navigate(-1)} aria-label="Go back">
          <ChevronLeft size={24} />
        </button>
        <h1 className="page-title">Leaderboard</h1>
      </header>
      <main className="page-content">
        {loading ? (
          <p className="page-loading">Loading...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : entries.length === 0 ? (
          <p className="page-empty">No leaderboard data yet.</p>
        ) : (
          <ol className="leaderboard-list">
            {entries.map((entry) => (
              <li key={entry.id} className="leaderboard-list__item">
                <span className="leaderboard-list__rank">#{entry.rank}</span>
                <Trophy size={20} className="leaderboard-list__icon" />
                <span className="leaderboard-list__name">{entry.user_name}</span>
                <span className="leaderboard-list__points">{entry.points} pts</span>
              </li>
            ))}
          </ol>
        )}
      </main>
    </div>
  );
}
