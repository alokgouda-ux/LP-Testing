import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { PageHeader } from '../components/PageHeader';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import { theme } from '../../theme';

type PromoOffer = Database['public']['Tables']['promotional_offers']['Row'];

const { colors, spacing, typography, radius } = theme;

export function PromotionalOffersScreen() {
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

  const renderItem = ({ item }: { item: PromoOffer }) => (
    <View style={styles.card}>
      {item.image_url && (
        <Image source={{ uri: item.image_url }} style={styles.cardImage} resizeMode="cover" />
      )}
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        {item.description && <Text style={styles.cardDesc}>{item.description}</Text>}
        {item.points_bonus != null && (
          <Text style={styles.cardBonus}>+{item.points_bonus} bonus points</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.page}>
      <PageHeader title="Promotional Offers" />
      <View style={styles.content}>
        {loading ? (
          <Text style={styles.msg}>Loading...</Text>
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : offers.length === 0 ? (
          <Text style={styles.msg}>No active offers.</Text>
        ) : (
          <FlatList data={offers} keyExtractor={(item) => item.id} renderItem={renderItem} contentContainerStyle={styles.list} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.backgroundWhite },
  content: { flex: 1, padding: spacing.lg },
  msg: {
    ...typography.body2Semibold,
    color: colors.backgroundGrey700,
    textAlign: 'center',
    padding: spacing.xl,
  },
  error: {
    ...typography.caption1Medium,
    color: '#b91c1c',
    textAlign: 'center',
    padding: spacing.xl,
  },
  list: { gap: spacing.md },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundGrey300,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  cardImage: {
    width: 120,
    height: 120,
  },
  cardBody: {
    flex: 1,
    padding: spacing.md,
  },
  cardTitle: {
    ...typography.body2Semibold,
    color: colors.primary900,
    marginBottom: 4,
  },
  cardDesc: {
    ...typography.caption1Regular,
    color: colors.backgroundGrey700,
    marginBottom: 4,
  },
  cardBonus: {
    ...typography.caption1Medium,
    color: colors.primaryMain,
  },
});
