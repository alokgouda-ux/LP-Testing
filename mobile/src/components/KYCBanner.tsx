import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AlertTriangle, ChevronRight } from 'lucide-react-native';
import { theme } from '../../theme';

const { colors, spacing, typography } = theme;

export function KYCBanner() {
  return (
    <TouchableOpacity style={styles.banner} activeOpacity={0.95}>
      <AlertTriangle size={20} color={colors.primary900} strokeWidth={2} />
      <Text style={styles.text}>Complete your KYC</Text>
      <ChevronRight size={20} color={colors.primary900} strokeWidth={2} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.warning250,
  },
  text: {
    flex: 1,
    ...typography.caption1Medium,
    color: colors.primary900,
  },
});
