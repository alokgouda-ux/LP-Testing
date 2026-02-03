import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { PageHeader } from '../components/PageHeader';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import { theme } from '../../theme';

type CatalogueItem = Database['public']['Tables']['catalogue']['Row'];

const { colors, spacing, typography, radius } = theme;

export function CatalogueScreen() {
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

  const renderItem = ({ item }: { item: CatalogueItem }) => (
    <View style={styles.card}>
      {item.image_url && <Image source={{ uri: item.image_url }} style={styles.cardImage} resizeMode="cover" />}
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardPoints}>{item.points_required} points</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.page}>
      <PageHeader title="Catalogue" />
      <View style={styles.content}>
        {loading ? (
          <Text style={styles.msg}>Loading...</Text>
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : items.length === 0 ? (
          <Text style={styles.msg}>No items in catalogue.</Text>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            numColumns={2}
            columnWrapperStyle={styles.row}
          />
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
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  card: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
    borderWidth: 1,
    borderColor: colors.backgroundGrey300,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    aspectRatio: 1,
  },
  cardBody: { padding: spacing.md },
  cardName: {
    ...typography.caption1Medium,
    color: colors.primary900,
    marginBottom: 4,
  },
  cardPoints: {
    ...typography.caption2Regular,
    color: colors.primaryMain,
  },
});
