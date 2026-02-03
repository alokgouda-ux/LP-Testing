import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight, MessageCircle, LayoutGrid, Trophy, CircleDot, Percent } from 'lucide-react-native';
import { theme } from '../../theme';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { TabParamList } from '../navigation/RootNavigator';
import type { StackParamList } from '../navigation/RootNavigator';

const { colors, spacing, typography, radius } = theme;

type FeatureScreenName = Exclude<keyof StackParamList, 'MainTabs'>;

const features: { id: FeatureScreenName; label: string; icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }> }[] = [
  { id: 'MyClaims', label: 'My claims', icon: MessageCircle },
  { id: 'Catalogue', label: 'Catalogue', icon: LayoutGrid },
  { id: 'Leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'SpinAndWin', label: 'Spin and Win', icon: CircleDot },
  { id: 'PromotionalOffers', label: 'Promotional Offers', icon: Percent },
];

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Home'>,
  NativeStackNavigationProp<StackParamList>
>;

interface FeatureListProps {
  navigation: Nav;
}

export function FeatureList({ navigation }: FeatureListProps) {
  const rootNav = navigation.getParent<NativeStackNavigationProp<StackParamList>>();
  const navigate = (name: FeatureScreenName) => {
    rootNav?.navigate(name);
  };

  return (
    <View style={styles.container}>
      {features.map(({ id, label, icon: Icon }, index) => (
        <TouchableOpacity
          key={id}
          style={[styles.item, index === features.length - 1 && styles.itemLast]}
          onPress={() => navigate(id)}
          activeOpacity={0.7}
        >
          <Icon size={24} color={colors.primaryMain} strokeWidth={2} />
          <Text style={styles.label}>{label}</Text>
          <ChevronRight size={20} color={colors.backgroundGrey700} strokeWidth={2} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: spacing.lg,
    backgroundColor: colors.backgroundWhite,
    borderWidth: 1,
    borderColor: colors.backgroundGrey300,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundGrey300,
  },
  label: {
    flex: 1,
    ...typography.body2Semibold,
    color: colors.primary900,
  },
  itemLast: {
    borderBottomWidth: 0,
  },
});
