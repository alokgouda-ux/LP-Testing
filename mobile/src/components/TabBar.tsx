import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, QrCode, History } from 'lucide-react-native';
import { theme } from '../../theme';

const icons = { Home, Scan: QrCode, History };
const labels: Record<string, string> = { Home: 'Home', Scan: 'Scan QR', History: 'History' };

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { spacing, radius, colors, typography, shadows } = theme;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      <View style={styles.inner}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const isPrimary = route.name === 'Scan';
          const Icon = icons[route.name as keyof typeof icons];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              style={[styles.item, isPrimary && styles.itemPrimary]}
              activeOpacity={0.7}
            >
              {isPrimary ? (
                <View style={[styles.scanBtn, shadows.md]}>
                  <Icon size={28} color={colors.backgroundWhite} strokeWidth={2} />
                </View>
              ) : (
                <Icon
                  size={24}
                  color={isFocused ? colors.primaryMain : colors.backgroundGrey700}
                  strokeWidth={2}
                />
              )}
              <Text
                style={[
                  styles.label,
                  { fontSize: typography.caption2Regular.fontSize, lineHeight: typography.caption2Regular.lineHeight },
                  isFocused || isPrimary ? { color: colors.primaryMain, fontWeight: '500' } : { color: colors.backgroundGrey700 },
                ]}
              >
                {labels[route.name] || route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.backgroundWhite,
    borderTopWidth: 1,
    borderTopColor: theme.colors.backgroundGrey300,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingVertical: theme.spacing.sm,
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  itemPrimary: {
    flex: 0,
    marginBottom: theme.spacing.sm,
  },
  scanBtn: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primaryMain,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 4,
  },
});
