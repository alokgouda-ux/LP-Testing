import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { History } from 'lucide-react-native';
import { theme } from '../../theme';

const { colors, spacing, typography } = theme;

export function HistoryScreen() {
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.placeholder}>
          <History size={64} color={colors.backgroundGrey700} strokeWidth={2} />
          <Text style={styles.placeholderText}>No history yet</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundGrey300,
  },
  title: {
    ...typography.heading6,
    color: colors.primary900,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  placeholder: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  placeholderText: {
    ...typography.caption1Medium,
    color: colors.backgroundGrey700,
  },
});
