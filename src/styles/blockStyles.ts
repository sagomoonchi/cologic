import { StyleSheet } from 'react-native';

import { colors, radius, spacing, typography } from './theme';

export const blockStyles = StyleSheet.create({
  base: {
    backgroundColor: '#EFF1FC',
    borderColor: '#FEFEFE',
    borderRadius: radius.md,
    borderWidth: 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  content: {
    flex: 1,
    gap: spacing.md,
    justifyContent: 'center',
  },
});

export const resultBlockStyles = StyleSheet.create({
  stats: {
    gap: 6,
  },
  statRow: {
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  statLabel: {
    color: colors.muted,
    flexShrink: 0,
    fontSize: typography.body,
    fontWeight: '600',
    minWidth: 86,
  },
  statDots: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 3,
    height: 12,
    marginHorizontal: 6,
    overflow: 'hidden',
  },
  statDot: {
    backgroundColor: colors.muted,
    borderRadius: 2,
    flexShrink: 0,
    height: 3,
    opacity: 0.9,
    width: 3,
  },
  statValue: {
    color: colors.muted,
    flexShrink: 0,
    fontSize: typography.body,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'right',
  },
  divider: {
    backgroundColor: colors.muted,
    height: 1,
    opacity: 0.45,
  },
  scoreText: {
    backgroundColor: colors.score,
    borderRadius: radius.md,
    color: colors.foreground,
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 26,
    minHeight: 50,
    overflow: 'hidden',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    textAlign: 'center',
  },
});

export const timerBlockStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    aspectRatio: 1,
    backgroundColor: colors.start,
    borderColor: colors.white,
    borderRadius: 999,
    borderWidth: 3,
    height: '100%',
    justifyContent: 'center',
  },
  text: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '800',
  },
});

export const metricBlockStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.score,
    borderColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 3,
    height: '66.666%',
    justifyContent: 'center',
    minWidth: 168,
    paddingHorizontal: spacing.md,
  },
  text: {
    color: colors.foreground,
    fontSize: typography.body,
    fontWeight: '800',
  },
});

export const cardGridStyles = StyleSheet.create({
  grid: {
    flex: 1,
    gap: 10,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
  card: {
    backgroundColor: colors.start,
    borderColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 2,
    flex: 1,
  },
  cardPressed: {
    opacity: 0.82,
  },
});
