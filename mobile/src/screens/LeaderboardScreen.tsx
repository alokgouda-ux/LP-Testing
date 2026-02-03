import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Trophy } from 'lucide-react-native';
import { PageHeader } from '../components/PageHeader';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import { theme } from '../../theme';

type LeaderboardEntry = Database['public']['Tables']['leaderboard']['Row'];

const { colors, spacing, typography } = theme;

export function LeaderboardScreen() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        setError(null);
        const { data, error: err } = await supabase.from('leaderboard').select('*').order('rank').limit(20);
        if (err) throw err;
        setEntries(data || []);
      } catch (e) {
        setEntries([]);
        setError(e instanceof Error ? e.message : 'Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  const renderItem = ({ item }: { item: LeaderboardEntry }) => (
    <View style={styles.row}>
      <Text style={styles.rank}>#{item.rank}</Text>
      <Trophy size={20} color={colors.warning250} strokeWidth={2} />
      <Text style={styles.name}>{item.user_name}</Text>
      <Text style={styles.points}>{item.points} pts</Text>
    </View>
  );

  return (
    <View style={styles.page}>
      <PageHeader title="Leaderboard" />
      <View style={styles.content}>
        {loading ? (
          <Text style={styles.msg}>Loading...</Text>
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : entries.length === 0 ? (
          <Text style={styles.msg}>No leaderboard data yet.</Text>
        ) : (
          <FlatList data={entries} keyExtractor={(item) => item.id} renderItem={renderItem} />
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
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundGrey300,
  },
  rank: { ...typography.body2Semibold, color: colors.primaryMain, minWidth: 36 },
  name: { flex: 1, ...typography.caption1Medium },
  points: { ...typography.body2Semibold, color: colors.primaryMain },
});
