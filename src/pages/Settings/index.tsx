import { StyleSheet, View, Text, ScrollView, Switch, Pressable } from 'react-native';
import ScreenWrapper from '../../commons/ScreenWrapper';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { resetSettings, setLanguageSetting, setThemeSetting } from '../../redux/settings/settingsSlice';
import { useTranslation } from '../../hooks/useTranslation';
import { commonStyles } from '../../styles/commonStyles';

export default function Settings() {
  const dispatch = useAppDispatch();
  const { t, language } = useTranslation();
  const theme = useAppSelector((state) => state.settings.theme);

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <Text style={commonStyles.pageTitle}>{t.settingsTitle}</Text>

        {/* Карточка выбора языка (сегментированные кнопки) */}
        <View style={commonStyles.card}>
          <View style={commonStyles.cardHeader}>
            <FontAwesome name="globe" size={18} color="#0057b8" />
            <Text style={commonStyles.cardSubtitle}>{t.languageSection}</Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={commonStyles.bodyText}>{t.interfaceLanguage}</Text>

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
        <View style={commonStyles.card}>
          <View style={commonStyles.cardHeader}>
            <FontAwesome name="adjust" size={18} color="#0057b8" />
            <Text style={commonStyles.cardSubtitle}>{t.themeSection}</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.labelBlock}>
              <Text style={commonStyles.bodyText}>{t.darkTheme}</Text>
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
            pressed && commonStyles.pressed,
          ]}
          onPress={() => dispatch(resetSettings())}
        >
          <FontAwesome name="rotate-left" size={16} color="#d32f2f" />
          <Text style={styles.resetButtonText}>
            {t.resetSettings}
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  labelBlock: {
    flex: 1,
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
});
