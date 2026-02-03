import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { QrCode } from 'lucide-react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, radius } = theme;

export function ScanScreen() {
  return (
    <View style={styles.page}>
      <View style={styles.placeholder}>
        <QrCode size={120} color={colors.primaryMain} strokeWidth={2} />
        <Text style={styles.title}>Scan QR Code</Text>
        <Text style={styles.desc}>Point your camera at a QR code to earn points</Text>
        <TouchableOpacity style={styles.btn} activeOpacity={0.8}>
          <Text style={styles.btnText}>Open camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  title: {
    ...typography.heading6,
    color: colors.primary900,
  },
  desc: {
    ...typography.caption1Regular,
    color: colors.backgroundGrey700,
    textAlign: 'center',
  },
  btn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.primaryMain,
    borderRadius: radius.md,
  },
  btnText: {
    ...typography.body2Semibold,
    color: colors.backgroundWhite,
  },
});
