import { StyleSheet } from 'react-native';

import { colors, spacing, typography } from './theme';

function createScreenStyles(accentColor: string) {
  return StyleSheet.create({
    content: {
      alignItems: 'center',
      flex: 1,
      gap: spacing.md,
      justifyContent: 'center',
    },
    eyebrow: {
      color: accentColor,
      fontSize: typography.eyebrow,
      fontWeight: '700',
      textAlign: 'center',
    },
    title: {
      color: colors.foreground,
      fontSize: typography.title,
      fontWeight: '800',
      textAlign: 'center',
    },
    description: {
      color: colors.muted,
      fontSize: typography.body,
      lineHeight: 24,
      textAlign: 'center',
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 20,
      justifyContent: 'center',
    },
    gameLayout: {
      flex: 1,
      gap: 20,
      padding: 20,
      width: '100%',
    },
    gameHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      height: '15%',
      justifyContent: 'space-between',
      paddingBottom: 10,
      paddingLeft: 20,
      paddingRight: 20,
      paddingTop: 10,
      width: '100%',
    },
    gameBody: {
      flex: 1,
      gap: 20,
      width: '100%',
    },
    gameRuleBlock: {
      flex: 1,
    },
    gameCardBlock: {
      flex: 4,
      paddingHorizontal: 10,
      paddingVertical: 10,
    },
    gameCardBlockContent: {
      flex: 1,
    },
    gameFooter: {
      alignItems: 'center',
      flexDirection: 'row',
      height: '12%',
      justifyContent: 'space-between',
      width: '100%',
    },
  });
}

export const screenLayoutStyles = StyleSheet.create({
  background: {
    flex: 1,
    height: '100%',
    width: '100%',
  },
  backgroundImage: {
    height: '100%',
    width: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
});

export const mainScreenStyles = createScreenStyles(colors.start);
export const gameScreenStyles = createScreenStyles(colors.game);
export const resultScreenStyles = createScreenStyles(colors.result);
