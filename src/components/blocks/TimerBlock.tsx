import { Pressable, Text } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import { timerBlockStyles } from '../../styles/blockStyles';

type TimerBlockProps = {
  time?: number;
  onPress?: (event: GestureResponderEvent) => void;
};

export function TimerBlock({ time = 0, onPress }: TimerBlockProps) {
  const timerText = String(Math.max(0, Math.min(60, time))).padStart(2, '0');

  return (
    <Pressable onPress={onPress} style={timerBlockStyles.container}>
      <Text style={timerBlockStyles.text}>{timerText}</Text>
    </Pressable>
  );
}
