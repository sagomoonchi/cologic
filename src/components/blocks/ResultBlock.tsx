import { Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { resultBlockStyles } from '../../styles/blockStyles';
import { AppBlock } from './AppBlock';

const dotLeader = Array.from({ length: 32 }, (_, index) => index);

type ResultBlockProps = {
  round?: number;
  flow?: number;
  maxRound?: number;
  maxFlow?: number;
  score?: string;
  width?: ViewStyle['width'];
  height?: ViewStyle['height'];
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

type ResultStatRowProps = {
  label: string;
  value: number;
};

function ResultStatRow({ label, value }: ResultStatRowProps) {
  return (
    <View style={resultBlockStyles.statRow}>
      <Text style={resultBlockStyles.statLabel}>{label}</Text>
      <View style={resultBlockStyles.statDots}>
        {dotLeader.map((dot) => (
          <View key={dot} style={resultBlockStyles.statDot} />
        ))}
      </View>
      <Text style={resultBlockStyles.statValue}>{value}</Text>
    </View>
  );
}

export function ResultBlock({
  round = 0,
  flow = 0,
  maxRound = 0,
  maxFlow = 0,
  score = '000000',
  width,
  height,
  style,
  contentStyle,
}: ResultBlockProps) {
  return (
    <AppBlock width={width} height={height} style={style} contentStyle={contentStyle}>
      <View style={resultBlockStyles.stats}>
        <ResultStatRow label="round" value={round} />
        <ResultStatRow label="flow" value={flow} />
        <ResultStatRow label="max round" value={maxRound} />
        <ResultStatRow label="max flow" value={maxFlow} />
      </View>
      <View style={resultBlockStyles.divider} />
      <Text style={resultBlockStyles.scoreText}>SCORE : {score}</Text>
    </AppBlock>
  );
}
