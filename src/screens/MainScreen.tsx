/*
  페이지명 : MAIN PAGE
*/

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

import { AppButton } from '../components/buttons';
import { Screen } from '../components/Screen';
import { OutlinedText } from '../components/texts';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { mainScreenStyles as styles } from '../styles/screenStyles';

type MainScreenProps = NativeStackScreenProps<RootStackParamList, 'Main'>;

export function MainScreen({ navigation }: MainScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <OutlinedText style={styles.title}>COLOGIC</OutlinedText>
        <Text style={styles.description}>게임을 시작할 준비가 되었습니다.</Text>
        <AppButton label="START" onPress={() => navigation.navigate('Game')} />
      </View>
    </Screen>
  );
}
