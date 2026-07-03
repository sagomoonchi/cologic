import { View } from 'react-native';

import { AppBlock, CardGrid, MetricBlock, RoundBlock, TimerBlock } from '../components/blocks';
import { Screen } from '../components/Screen';
import { gameScreenStyles as styles } from '../styles/screenStyles';

export function GameScreen() {
  return (
    <Screen>
      <View style={styles.gameLayout}>
        <View style={styles.gameHeader}>
          <TimerBlock onPress={() => {}} />
          <RoundBlock />
        </View>
        <View style={styles.gameBody}>
          <AppBlock fill style={styles.gameRuleBlock} />
          <AppBlock fill contentStyle={styles.gameCardBlockContent} style={styles.gameCardBlock}>
            <CardGrid />
          </AppBlock>
        </View>
        <View style={styles.gameFooter}>
          <MetricBlock label="SCORE" value={0} />
          <MetricBlock label="FLOW" value={0} />
        </View>
      </View>
    </Screen>
  );
}
