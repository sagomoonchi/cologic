import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import type { RootStackParamList } from '../navigation/RootNavigator';

type ResultScreenProps = NativeStackScreenProps<RootStackParamList, 'Result'>;

export function ResultScreen({ navigation }: ResultScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>RESULT</Text>
        <Text style={styles.title}>결과 화면</Text>
        <Text style={styles.description}>플레이 결과와 다시 시작 액션이 표시됩니다.</Text>
        <Pressable
          style={styles.button}
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'Main' }],
            })
          }
        >
          <Text style={styles.buttonText}>메인으로</Text>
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
    color: '#EA580C',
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
    backgroundColor: '#EA580C',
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
