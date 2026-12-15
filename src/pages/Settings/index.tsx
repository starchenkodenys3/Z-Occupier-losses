import { StyleSheet, View, Text, ScrollView, Switch, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { resetSettings, setLanguageSetting, setThemeSetting } from '../../redux/settings/settingsSlice';
import { useTranslation } from '../../hooks/useTranslation';

export default function Settings() {
  const dispatch = useAppDispatch();
  const { t, language } = useTranslation();
  const theme = useAppSelector((state) => state.settings.theme);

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
          <Text style={styles.title}>{t.settingsTitle}</Text>

          {/* Карточка выбора языка (сегментированные кнопки) */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <FontAwesome name="globe" size={18} color="#0057b8" />
              <Text style={styles.subtitle}>{t.languageSection}</Text>
            </View>

            <View style={styles.settingItem}>
              <Text style={styles.text}>{t.interfaceLanguage}</Text>

              <View style={styles.segmentedControl}>
                <Pressable
                  style={[styles.segmentButton,
                    language === 'ua' && styles.segmentButtonActive
                  ]}
                  onPress={() => dispatch(setLanguageSetting('ua'))}
                >
                  <Text
                    style={[styles.segmentText,
                      language === 'ua' && styles.segmentTextActive]}
                  >
                    UA
                  </Text>
                </Pressable>

                <Pressable
                  style={[styles.segmentButton,
                    language === 'en' && styles.segmentButtonActive
                  ]}
                  onPress={ ()=> dispatch(setLanguageSetting('en'))}
                >
                  <Text
                    style={[styles.segmentText,
                      language === 'en' && styles.segmentTextActive]}
                  >
                    EN
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Карточка выбора темы */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <FontAwesome name="adjust" size={18} color="#0057b8" />
              <Text style={styles.subtitle}>{t.themeSection}</Text>
            </View>

            <View style={styles.settingItem}>
              <View style={styles.labelBlock}>
                <Text style={styles.text}>{t.darkTheme}</Text>
                <Text style={styles.subtext}>
                  {t.themeDescription}
                </Text>
              </View>
{/* trackColor={{ false: '#767577', true: '#ff7979' }}
thumbColor={theme === 'dark' ? '#d30000' : '#f4f3f4'} */}
              <Switch
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor="#f4f3f4"
                ios_backgroundColor="#3e3e3e"
                value={theme === 'dark'}
                onValueChange={(isDark) => { dispatch(setThemeSetting(isDark?'dark':'light')) }}
              />
            </View>
          </View>

          {/* Кнопка сброса настроек */}
          <Pressable
            style={({ pressed }) => [
              styles.resetButton,
              pressed && styles.pressed,
            ]}
            onPress={() => dispatch(resetSettings())}
          >
            <FontAwesome name="rotate-left" size={16} color="#d32f2f" />
            <Text style={styles.resetButtonText}>
              {t.resetSettings}
            </Text>
          </Pressable>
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
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  labelBlock: {
    flex: 1,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333333',
  },
  subtext: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  // Стили сегментированного переключателя языка
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: '#E8EEF5',
    borderRadius: 10,
    padding: 3,
    gap: 4,
  },
  segmentButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  segmentButtonActive: {
    backgroundColor: '#0057b8',
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  // Стили кнопки сброса
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  resetButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#d32f2f',
  },
  pressed: {
    opacity: 0.65,
  },
});
