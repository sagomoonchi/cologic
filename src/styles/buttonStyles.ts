import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from './theme';

export type ButtonVariant = 'primary' | 'success' | 'result';

export const buttonStyles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: radius.md,
    marginTop: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  primary: {
    backgroundColor: colors.start,
  },
  success: {
    backgroundColor: colors.game,
  },
  disabled: {
    backgroundColor: colors.muted,
  },
  result: {
    backgroundColor: colors.result,
  },
  pressed: {
    opacity: 0.82,
  },
});

export const buttonTextStyles = StyleSheet.create({
  base: {
    color: colors.white,
    fontSize: typography.body,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.7,
  },
});
