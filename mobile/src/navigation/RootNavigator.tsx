import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { theme } from '../../theme';
import { TabBar } from '../components/TabBar';
import { HomeScreen } from '../screens/HomeScreen';
import { ScanScreen } from '../screens/ScanScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { MyClaimsScreen } from '../screens/MyClaimsScreen';
import { CatalogueScreen } from '../screens/CatalogueScreen';
import { LeaderboardScreen } from '../screens/LeaderboardScreen';
import { SpinAndWinScreen } from '../screens/SpinAndWinScreen';
import { PromotionalOffersScreen } from '../screens/PromotionalOffersScreen';

export type TabParamList = {
  Home: undefined;
  Scan: undefined;
  History: undefined;
};

export type StackParamList = {
  MainTabs: undefined;
  MyClaims: undefined;
  Catalogue: undefined;
  Leaderboard: undefined;
  SpinAndWin: undefined;
  PromotionalOffers: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<StackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.backgroundWhite },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="MyClaims" component={MyClaimsScreen} />
      <Stack.Screen name="Catalogue" component={CatalogueScreen} />
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Stack.Screen name="SpinAndWin" component={SpinAndWinScreen} />
      <Stack.Screen name="PromotionalOffers" component={PromotionalOffersScreen} />
    </Stack.Navigator>
  );
}
