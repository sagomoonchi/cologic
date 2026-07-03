import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

import { ResultBlock } from '../components/blocks';
import { AppButton } from '../components/buttons';
import { Screen } from '../components/Screen';
import { OutlinedText } from '../components/texts';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { resultScreenStyles as styles } from '../styles/screenStyles';

type ResultScreenProps = NativeStackScreenProps<RootStackParamList, 'Result'>;

export function ResultScreen({ navigation }: ResultScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <OutlinedText style={styles.title}>게임 종료</OutlinedText>
        <ResultBlock width={280} />
        <View style={styles.buttonRow}>
          <AppButton
            label="RESTART"
            width={130}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: 'Game' }],
              })
            }
          />
          <AppButton
            label="MAIN"
            variant="result"
            width={130}
            onPress={() =>
              navigation.reset({
                index: 1,
                routes: [{ name: 'Main' }],
              })
            }
          />
        </View>
      </View>
    </Screen>
  );
}
