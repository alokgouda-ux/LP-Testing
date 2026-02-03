import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, radius, shadows } = theme;

interface UserDashboardProps {
  userName?: string;
  totalPoints?: number;
  role?: string;
  minRedemptionPoint?: number;
}

export function UserDashboard({
  userName = 'UserName UserName',
  totalPoints = 2345,
  role = 'Distributor',
  minRedemptionPoint = 100,
}: UserDashboardProps) {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning!';
    if (hour < 17) return 'Good afternoon!';
    return 'Good evening!';
  };

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.info}>
          <Text style={styles.greeting}>{greeting()}</Text>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{userName}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{role}</Text>
            </View>
          </View>
        </View>
        <View style={styles.points}>
          <Text style={styles.pointsLabel}>Total Points</Text>
          <Text style={styles.pointsValue}>{totalPoints.toLocaleString()}</Text>
        </View>
      </View>
      <Text style={styles.minRedemption}>Min. Redemption Point: {minRedemptionPoint}</Text>
      <TouchableOpacity style={[styles.redeemBtn, shadows.md]} activeOpacity={0.8}>
        <Text style={styles.redeemText}>Redeem now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryMain,
    padding: spacing.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  info: { flex: 1 },
  greeting: {
    ...typography.caption1Regular,
    color: colors.backgroundWhite,
    opacity: 0.9,
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  name: {
    ...typography.heading4,
    color: colors.backgroundWhite,
    margin: 0,
  },
  roleBadge: {
    backgroundColor: colors.backgroundWhite,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  roleText: {
    ...typography.caption2Regular,
    color: colors.primary900,
  },
  points: { alignItems: 'flex-end' },
  pointsLabel: {
    ...typography.caption1Regular,
    color: colors.backgroundWhite,
    opacity: 0.9,
  },
  pointsValue: {
    ...typography.heading4,
    color: colors.backgroundWhite,
  },
  minRedemption: {
    ...typography.caption2Regular,
    color: colors.backgroundWhite,
    opacity: 0.9,
    textAlign: 'center',
    marginVertical: spacing.md,
  },
  redeemBtn: {
    backgroundColor: colors.backgroundWhite,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  redeemText: {
    ...typography.body2Semibold,
    color: colors.primaryMain,
  },
});
