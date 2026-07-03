import { PropsWithChildren } from 'react';
import { View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { blockStyles } from '../../styles/blockStyles';

type AppBlockProps = PropsWithChildren<{
  fill?: boolean;
  width?: ViewStyle['width'];
  height?: ViewStyle['minHeight'];
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}>;

export function AppBlock({
  children,
  fill = false,
  width = 200,
  height = 200,
  style,
  contentStyle,
}: AppBlockProps) {
  return (
    <View style={[blockStyles.base, !fill && { width, minHeight: height }, style]}>
      <View style={[blockStyles.content, contentStyle]}>{children}</View>
    </View>
  );
}
