import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Bell, User } from 'lucide-react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, radius } = theme;

export function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoMark}>S</Text>
        <Text style={styles.logoText}>OWANT</Text>
        <Text style={styles.logoSuffix}>ishtey</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} accessibilityLabel="Notifications">
          <Bell size={24} color={colors.primary900} strokeWidth={2} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.avatar} activeOpacity={0.7} accessibilityLabel="Profile">
          <User size={24} color={colors.backgroundWhite} strokeWidth={2} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.backgroundWhite,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundGrey300,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  logoMark: {
    ...typography.heading6,
    color: colors.primaryMain,
  },
  logoText: {
    ...typography.heading6,
    color: colors.primary900,
  },
  logoSuffix: {
    ...typography.caption1Regular,
    color: colors.backgroundGrey700,
    marginLeft: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.primaryMain,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
