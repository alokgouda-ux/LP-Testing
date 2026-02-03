import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { PageHeader } from '../components/PageHeader';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import { theme } from '../../theme';

type MyClaim = Database['public']['Tables']['my_claims']['Row'];

const { colors, spacing, typography } = theme;

export function MyClaimsScreen() {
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

  const renderItem = ({ item }: { item: MyClaim }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.claim_type}</Text>
      <Text style={styles.cell}>{item.status}</Text>
      <Text style={styles.cell}>{item.points_used} pts</Text>
    </View>
  );

  return (
    <View style={styles.page}>
      <PageHeader title="My claims" />
      <View style={styles.content}>
        {loading ? (
          <Text style={styles.msg}>Loading...</Text>
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : claims.length === 0 ? (
          <Text style={styles.msg}>No claims yet.</Text>
        ) : (
          <FlatList data={claims} keyExtractor={(item) => item.id} renderItem={renderItem} />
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundGrey300,
    ...typography.caption1Medium,
  },
  cell: { color: colors.primary900 },
});
