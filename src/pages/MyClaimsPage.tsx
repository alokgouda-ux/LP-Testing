import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';

type MyClaim = Database['public']['Tables']['my_claims']['Row'];

export function MyClaimsPage() {
  const navigate = useNavigate();
  const [claims, setClaims] = useState<MyClaim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchClaims() {
      try {
        setError(null);
        const { data, error: err } = await supabase.from('my_claims').select('*').order('created_at', { ascending: false });
        if (err) throw err;
        setClaims(data || []);
      } catch (e) {
        setClaims([]);
        setError(e instanceof Error ? e.message : 'Failed to load claims');
      } finally {
        setLoading(false);
      }
    }
    fetchClaims();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <button type="button" className="page-back" onClick={() => navigate(-1)} aria-label="Go back">
          <ChevronLeft size={24} />
        </button>
        <h1 className="page-title">My claims</h1>
      </header>
      <main className="page-content">
        {loading ? (
          <p className="page-loading">Loading...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : claims.length === 0 ? (
          <p className="page-empty">No claims yet.</p>
        ) : (
          <ul className="claims-list">
            {claims.map((claim) => (
              <li key={claim.id} className="claims-list__item">
                <span>{claim.claim_type}</span>
                <span>{claim.status}</span>
                <span>{claim.points_used} pts</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
