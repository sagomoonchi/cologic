import { Pressable, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import { cardGridStyles } from '../../styles/blockStyles';

const rows = Array.from({ length: 4 }, (_, rowIndex) =>
  Array.from({ length: 4 }, (_, columnIndex) => rowIndex * 4 + columnIndex),
);

type CardGridProps = {
  onCardPress?: (index: number, event: GestureResponderEvent) => void;
};

export function CardGrid({ onCardPress }: CardGridProps) {
  return (
    <View style={cardGridStyles.grid}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={cardGridStyles.row}>
          {row.map((card) => (
            <Pressable
              key={card}
              onPress={(event) => onCardPress?.(card, event)}
              style={({ pressed }) => [cardGridStyles.card, pressed && cardGridStyles.cardPressed]}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
