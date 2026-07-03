import { Pressable, Text } from 'react-native';
import type { GestureResponderEvent, StyleProp, TextStyle, ViewStyle } from 'react-native';

import { buttonStyles, buttonTextStyles, type ButtonVariant } from '../../styles/buttonStyles';

type AppButtonProps = {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  width?: ViewStyle['width'];
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  width = 150,
  disabled = false,
  style,
  textStyle,
}: AppButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        buttonStyles.base,
        buttonStyles[variant],
        disabled && buttonStyles.disabled,
        pressed && !disabled && buttonStyles.pressed,
        { width },
        style,
      ]}
    >
      <Text style={[buttonTextStyles.base, disabled && buttonTextStyles.disabled, textStyle]}>
        {label}
      </Text>
    </Pressable>
  );
}
