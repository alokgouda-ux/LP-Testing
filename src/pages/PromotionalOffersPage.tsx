import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';

type PromoOffer = Database['public']['Tables']['promotional_offers']['Row'];

export function PromotionalOffersPage() {
  const navigate = useNavigate();
  const [offers, setOffers] = useState<PromoOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOffers() {
      try {
        setError(null);
        const { data, error: err } = await supabase
          .from('promotional_offers')
          .select('*')
          .eq('is_active', true)
          .order('valid_until', { ascending: false });
        if (err) throw err;
        setOffers(data || []);
      } catch (e) {
        setOffers([]);
        setError(e instanceof Error ? e.message : 'Failed to load offers');
      } finally {
        setLoading(false);
      }
    }
    fetchOffers();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <button type="button" className="page-back" onClick={() => navigate(-1)} aria-label="Go back">
          <ChevronLeft size={24} />
        </button>
        <h1 className="page-title">Promotional Offers</h1>
      </header>
      <main className="page-content">
        {loading ? (
          <p className="page-loading">Loading...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : offers.length === 0 ? (
          <p className="page-empty">No active offers.</p>
        ) : (
          <div className="promo-list">
            {offers.map((offer) => (
              <article key={offer.id} className="promo-card">
                {offer.image_url && (
                  <img src={offer.image_url} alt={offer.title} className="promo-card__image" />
                )}
                <div className="promo-card__body">
                  <h3 className="promo-card__title">{offer.title}</h3>
                  {offer.description && <p className="promo-card__desc">{offer.description}</p>}
                  {offer.points_bonus && (
                    <span className="promo-card__bonus">+{offer.points_bonus} bonus points</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
