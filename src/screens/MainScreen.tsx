import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import type { RootStackParamList } from '../navigation/RootNavigator';

type MainScreenProps = NativeStackScreenProps<RootStackParamList, 'Main'>;

export function MainScreen({ navigation }: MainScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>MAIN</Text>
        <Text style={styles.title}>Cologic</Text>
        <Text style={styles.description}>게임을 시작할 준비가 되었습니다.</Text>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Game')}>
          <Text style={styles.buttonText}>게임 시작</Text>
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
    color: '#2563EB',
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
    backgroundColor: '#2563EB',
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
