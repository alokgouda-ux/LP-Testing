import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { CircleDot } from 'lucide-react-native';
import { PageHeader } from '../components/PageHeader';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import { theme } from '../../theme';

type SpinResult = Database['public']['Tables']['spin_and_win']['Row'];

const { colors, spacing, typography, radius } = theme;

export function SpinAndWinScreen() {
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

  const renderHistoryItem = ({ item }: { item: SpinResult }) => (
    <Text style={styles.historyItem}>{item.spin_result} - {item.points_won} pts</Text>
  );

  return (
    <View style={styles.page}>
      <PageHeader title="Spin and Win" />
      <View style={styles.content}>
        <View style={styles.placeholder}>
          <CircleDot size={120} color={colors.primaryMain} strokeWidth={2} />
          <Text style={styles.placeholderText}>Spin the wheel!</Text>
          <TouchableOpacity style={styles.spinBtn} activeOpacity={0.8}>
            <Text style={styles.spinBtnText}>Spin now</Text>
          </TouchableOpacity>
        </View>
        {!loading && history.length > 0 && (
          <View style={styles.history}>
            <Text style={styles.historyTitle}>Recent spins</Text>
            <FlatList data={history} keyExtractor={(item) => item.id} renderItem={renderHistoryItem} scrollEnabled={false} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.backgroundWhite },
  content: { flex: 1, padding: spacing.lg, alignItems: 'center' },
  placeholder: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  placeholderText: {
    ...typography.body2Semibold,
    color: colors.primaryMain,
  },
  spinBtn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.primaryMain,
    borderRadius: radius.md,
  },
  spinBtnText: {
    ...typography.body2Semibold,
    color: colors.backgroundWhite,
  },
  history: { marginTop: spacing.xl, width: '100%' },
  historyTitle: {
    ...typography.body2Semibold,
    color: colors.primary900,
    marginBottom: spacing.sm,
  },
  historyItem: {
    ...typography.caption1Regular,
    color: colors.primary900,
    paddingVertical: 4,
  },
});
