import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

import { outlinedTextStyles } from '../../styles/textStyles';

const outlineOffsets = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
] as const;

type OutlinedTextProps = {
  children: ReactNode;
  strokeColor?: string;
  strokeWidth?: number;
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};

export function OutlinedText({
  children,
  strokeColor = '#4A52E6',
  strokeWidth = 3,
  style,
  containerStyle,
}: OutlinedTextProps) {
  return (
    <View style={[outlinedTextStyles.container, containerStyle]}>
      {outlineOffsets.map(([x, y]) => (
        <Text
          key={`${x}-${y}`}
          style={[
            style,
            outlinedTextStyles.outline,
            {
              color: strokeColor,
              transform: [{ translateX: x * strokeWidth }, { translateY: y * strokeWidth }],
            },
          ]}
        >
          {children}
        </Text>
      ))}
      <Text style={style}>{children}</Text>
    </View>
  );
}
