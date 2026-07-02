import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import type { RootStackParamList } from '../navigation/RootNavigator';

type GameScreenProps = NativeStackScreenProps<RootStackParamList, 'Game'>;

export function GameScreen({ navigation }: GameScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>GAME</Text>
        <Text style={styles.title}>게임 화면</Text>
        <Text style={styles.description}>여기에 실제 게임 플레이 UI가 들어갑니다.</Text>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Result')}>
          <Text style={styles.buttonText}>결과 보기</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  eyebrow: {
    color: '#16A34A',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    color: '#0F172A',
    fontSize: 34,
    fontWeight: '800',
  },
  description: {
    color: '#64748B',
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#16A34A',
    borderRadius: 8,
    marginTop: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
