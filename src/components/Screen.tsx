import { PropsWithChildren } from 'react';
import { ImageBackground, SafeAreaView, ViewStyle } from 'react-native';

import { screenLayoutStyles } from '../styles/screenStyles';

const background = require('../assets/images/backgrounds/backgound.png');

type ScreenProps = PropsWithChildren<{
  style?: ViewStyle;
}>;

export function Screen({ children, style }: ScreenProps) {
  return (
    <ImageBackground
      source={background}
      resizeMode="cover"
      style={screenLayoutStyles.background}
      imageStyle={screenLayoutStyles.backgroundImage}
    >
      <SafeAreaView style={[screenLayoutStyles.container, style]}>{children}</SafeAreaView>
    </ImageBackground>
  );
}
