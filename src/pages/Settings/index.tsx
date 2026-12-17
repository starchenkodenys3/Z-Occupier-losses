import { StyleSheet, View, Text, ScrollView, Switch, Pressable } from 'react-native';
import ScreenWrapper from '../../commons/ScreenWrapper';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { resetSettings, setLanguageSetting, setThemeSetting } from '../../redux/settings/settingsSlice';
import { useTranslation } from '../../hooks/useTranslation';
import { commonStyles } from '../../styles/commonStyles';
import { useTheme } from '../../hooks/useTheme';

export default function Settings() {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const { t, language } = useTranslation();
  const theme = useAppSelector((state) => state.settings.theme);

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <Text style={[commonStyles.pageTitle, {color: colors.textHeader}]}>
          {t.settingsTitle}
        </Text>

        {/* Карточка выбора языка (сегментированные кнопки) */}
        <View style={[commonStyles.card, {backgroundColor: colors.cardBackground}]}>
          <View style={commonStyles.cardHeader}>
            <FontAwesome name="globe" size={18} color={ colors.accent} />
            <Text style={[commonStyles.cardSubtitle, {color: colors.textPrimary}]}>
              {t.languageSection}
            </Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={[commonStyles.bodyText, {color: colors.textSecondary}]}>
              {t.interfaceLanguage}
            </Text>

            <View style={[styles.segmentedControl, { backgroundColor: colors.subBlockBackground }]}>
              <Pressable
                style={[styles.segmentButton,
                  language === 'ua' && [styles.segmentButtonActive, {backgroundColor: colors.accent}]
                ]}
                onPress={() => dispatch(setLanguageSetting('ua'))}
              >
                <Text
                  style={[styles.segmentText, {color: colors.textSecondary}, 
                    language === 'ua' && [styles.segmentTextActive, {color: colors.accentContrast}]]}
                >
                  UA
                </Text>
              </Pressable>

              <Pressable
                style={[styles.segmentButton,
                  language === 'en' && [styles.segmentButtonActive, {backgroundColor: colors.accent}]
                ]}
                onPress={ ()=> dispatch(setLanguageSetting('en'))}
              >
                <Text
                  style={[styles.segmentText, {color: colors.textSecondary},
                    language === 'en' && [styles.segmentTextActive, {color: colors.accentContrast}]]}
                >
                  EN
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Карточка выбора темы */}
        <View style={[commonStyles.card, {backgroundColor: colors.cardBackground}]}>
          <View style={commonStyles.cardHeader}>
            <FontAwesome name="adjust" size={18} color={ colors.accent} />
            <Text style={[commonStyles.cardSubtitle, {color: colors.textPrimary}]}>
              {t.themeSection}
            </Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.labelBlock}>
              <Text style={[commonStyles.bodyText, {color: colors.textSecondary}]}>
                {t.darkTheme}
              </Text>
              <Text style={[styles.subtext, {color: colors.textSecondary}]}>
                {t.themeDescription}
              </Text>
            </View>

            <Switch
              trackColor={{ false: '#b0b8c4', true: '#ff7979' }}
              thumbColor={colors.accent}
              ios_backgroundColor="#b0b8c4"
              value={theme === 'dark'}
              onValueChange={(isDark) => {
                dispatch(setThemeSetting(isDark ? 'dark' : 'light'));
              }}
            />
          </View>
        </View>

        {/* Кнопка сброса настроек */}
        <Pressable
          style={({ pressed }) => [
            styles.resetButton, {backgroundColor: colors.cardBackground},
            pressed && commonStyles.pressed,
          ]}
          onPress={() => dispatch(resetSettings())}
        >
          <FontAwesome name="rotate-left" size={16} color={ colors.danger} />
          <Text style={[styles.resetButtonText, {color: colors.danger}]}>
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
    marginTop: 2,
  },
  // Стили сегментированного переключателя языка
  segmentedControl: {
    flexDirection: 'row',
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
  },
});
