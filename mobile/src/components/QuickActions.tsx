import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Building2, MessageCircle } from 'lucide-react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, radius } = theme;

const actions = [
  { id: 'bank', label: 'Bank', icon: Building2 },
  { id: 'complaints', label: 'My complaints', icon: MessageCircle },
];

export function QuickActions() {
  return (
    <View style={styles.container}>
      {actions.map(({ id, label, icon: Icon }) => (
        <TouchableOpacity key={id} style={styles.card} activeOpacity={0.7}>
          <Icon size={28} color={colors.primaryMain} strokeWidth={2} />
          <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.backgroundWhite,
    borderWidth: 1,
    borderColor: colors.backgroundGrey300,
    borderRadius: radius.lg,
  },
  label: {
    ...typography.caption1Medium,
    color: colors.primary900,
  },
});
