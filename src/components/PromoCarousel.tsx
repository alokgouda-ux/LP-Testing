import { useState, useEffect } from 'react';
import './PromoCarousel.css';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80';

interface PromoSlide {
  id: string;
  imageUrl: string;
  alt?: string;
}

const defaultSlides: PromoSlide[] = [
  { id: '1', imageUrl: PLACEHOLDER_IMAGE, alt: 'Promotional offer' },
  { id: '2', imageUrl: PLACEHOLDER_IMAGE, alt: 'Promotional offer 2' },
  { id: '3', imageUrl: PLACEHOLDER_IMAGE, alt: 'Promotional offer 3' },
];

interface PromoCarouselProps {
  slides?: PromoSlide[];
}

export function PromoCarousel({ slides = defaultSlides }: PromoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="promo-carousel">
      <div className="promo-carousel__track">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`promo-carousel__slide ${index === activeIndex ? 'promo-carousel__slide--active' : ''}`}
          >
            <img
              src={slide.imageUrl}
              alt={slide.alt || `Promo ${index + 1}`}
              className="promo-carousel__image"
            />
          </div>
        ))}
      </div>
      <div className="promo-carousel__dots">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`promo-carousel__dot ${index === activeIndex ? 'promo-carousel__dot--active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
