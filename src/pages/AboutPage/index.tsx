import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function AboutPage() {
  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <LinearGradient
      colors={['#0057b8', '#ffffff', '#ffd600']}
      start={{ x: 0.0, y: 0.3 }}
      end={{ x: 0.7, y: 1.0 }}
      locations={[0, 0.45, 0.75]}
      style={styles.linearGradient}
    >
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Про застосунок</Text>

          <View style={styles.card}>
            <Text style={styles.subtitle}>Опис проєкту</Text>
            <Text style={styles.text}>
              Застосунок відображає щоденну статистику бойових втрат ворога за
              офіційними даними Генерального штабу Збройних Сил України.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.subtitle}>Джерела даних та посилання</Text>

            <Pressable
              onPress={() => openLink('https://russianwarship.rip')}
              style={({ pressed }) => [
                styles.linkButton,
                pressed && styles.pressed,
              ]}
            >
              <FontAwesome name="globe" size={20} color="#0057b8" />
              <Text style={styles.linkText}>API russianwarship.rip</Text>
            </Pressable>

            <Pressable
              onPress={() => openLink('https://zsu.gov.ua')}
              style={({ pressed }) => [
                styles.linkButton,
                pressed && styles.pressed,
              ]}
            >
              <FontAwesome name="shield" size={20} color="#0057b8" />
              <Text style={styles.linkText}>Генеральний штаб ЗСУ</Text>
            </Pressable>
          </View>

          <View style={styles.card}>
            <Text style={styles.subtitle}>Розробник</Text>
            <View style={styles.authorRow}>
              <FontAwesome name="code" size={20} color="#0057b8" />
              <Text style={styles.authorName}>Денис Старченко</Text>
            </View>
          </View>

          <Text style={styles.version}>Версія 1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    paddingHorizontal: 15,
  },
  content: {
    paddingVertical: 20,
    paddingHorizontal: 5,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333333',
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#F2F6FC',
    borderRadius: 10,
    gap: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0057b8',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
  },
  version: {
    textAlign: 'center',
    fontSize: 13,
    color: '#444444',
    marginTop: 8,
  },
});
