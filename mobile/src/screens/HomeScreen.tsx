import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabParamList } from '../navigation/RootNavigator';
import { Header } from '../components/Header';
import { KYCBanner } from '../components/KYCBanner';
import { UserDashboard } from '../components/UserDashboard';
import { PromoCarousel } from '../components/PromoCarousel';
import { QuickActions } from '../components/QuickActions';
import { FeatureList } from '../components/FeatureList';
import { theme } from '../../theme';

type Nav = BottomTabNavigationProp<TabParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.page}>
      <Header />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <KYCBanner />
        <UserDashboard />
        <PromoCarousel />
        <QuickActions />
        <FeatureList navigation={navigation} />
        <View style={{ height: theme.spacing.xl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: theme.colors.backgroundWhite,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
});
