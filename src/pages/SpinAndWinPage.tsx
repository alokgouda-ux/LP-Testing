import { useEffect, useState } from 'react';
import { ChevronLeft, CircleDot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';

type SpinResult = Database['public']['Tables']['spin_and_win']['Row'];

export function SpinAndWinPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<SpinResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        setError(null);
        const { data, error: err } = await supabase.from('spin_and_win').select('*').order('created_at', { ascending: false }).limit(10);
        if (err) throw err;
        setHistory(data || []);
      } catch (e) {
        setHistory([]);
        setError(e instanceof Error ? e.message : 'Failed to load spin history');
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <button type="button" className="page-back" onClick={() => navigate(-1)} aria-label="Go back">
          <ChevronLeft size={24} />
        </button>
        <h1 className="page-title">Spin and Win</h1>
      </header>
      <main className="page-content spin-page">
        <div className="spin-wheel-placeholder">
          <CircleDot size={120} strokeWidth={2} />
          <p>Spin the wheel!</p>
          <button type="button" className="spin-btn">Spin now</button>
        </div>
        {!loading && history.length > 0 && (
          <section className="spin-history">
            <h3>Recent spins</h3>
            <ul>
              {history.map((item) => (
                <li key={item.id}>{item.spin_result} - {item.points_won} pts</li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
