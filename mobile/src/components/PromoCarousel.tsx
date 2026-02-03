import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../theme';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80';

interface PromoSlide {
  id: string;
  imageUrl: string;
  alt?: string;
}

const defaultSlides: PromoSlide[] = [
  { id: '1', imageUrl: PLACEHOLDER_IMAGE },
  { id: '2', imageUrl: PLACEHOLDER_IMAGE },
  { id: '3', imageUrl: PLACEHOLDER_IMAGE },
];

const { spacing, radius, colors } = theme;
const { width } = Dimensions.get('window');
const carouselWidth = width - spacing.lg * 2;
const aspectRatio = 16 / 9;

export function PromoCarousel({ slides = defaultSlides }: { slides?: PromoSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <View style={styles.container}>
      <View style={[styles.track, { width: carouselWidth, height: carouselWidth / aspectRatio }]}>
        {slides.map((slide, index) => (
          <View
            key={slide.id}
            style={[
              StyleSheet.absoluteFill,
              index === activeIndex ? styles.slideActive : styles.slideInactive,
            ]}
          >
            <Image source={{ uri: slide.imageUrl }} style={styles.image} resizeMode="cover" />
          </View>
        ))}
      </View>
      <View style={styles.dots}>
        {slides.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveIndex(index)}
            style={[
              styles.dot,
              index === activeIndex && styles.dotActive,
            ]}
            accessibilityLabel={`Go to slide ${index + 1}`}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.backgroundGrey300,
  },
  track: {
    position: 'relative',
  },
  slideActive: {
    opacity: 1,
    zIndex: 1,
  },
  slideInactive: {
    opacity: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.backgroundGrey700,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primaryMain,
  },
});
