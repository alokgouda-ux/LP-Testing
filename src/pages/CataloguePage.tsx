import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';

type CatalogueItem = Database['public']['Tables']['catalogue']['Row'];

export function CataloguePage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CatalogueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCatalogue() {
      try {
        setError(null);
        const { data, error: err } = await supabase.from('catalogue').select('*').order('points_required');
        if (err) throw err;
        setItems(data || []);
      } catch (e) {
        setItems([]);
        setError(e instanceof Error ? e.message : 'Failed to load catalogue');
      } finally {
        setLoading(false);
      }
    }
    fetchCatalogue();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <button type="button" className="page-back" onClick={() => navigate(-1)} aria-label="Go back">
          <ChevronLeft size={24} />
        </button>
        <h1 className="page-title">Catalogue</h1>
      </header>
      <main className="page-content">
        {loading ? (
          <p className="page-loading">Loading...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : items.length === 0 ? (
          <p className="page-empty">No items in catalogue.</p>
        ) : (
          <div className="catalogue-grid">
            {items.map((item) => (
              <article key={item.id} className="catalogue-card">
                {item.image_url && (
                  <img src={item.image_url} alt={item.name} className="catalogue-card__image" />
                )}
                <div className="catalogue-card__body">
                  <h3 className="catalogue-card__name">{item.name}</h3>
                  <p className="catalogue-card__points">{item.points_required} points</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
