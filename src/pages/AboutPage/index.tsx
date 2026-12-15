import { View, Text, StyleSheet, ScrollView, Pressable, Linking } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTranslation } from '../../hooks/useTranslation';
import ScreenWrapper from '../../commons/ScreenWrapper'
import { commonStyles } from '../../styles/commonStyles';
import { useTheme } from '../../hooks/useTheme';

export default function AboutPage() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <Text style={[commonStyles.pageTitle, { color: colors.textHeader }]}>
          {t.aboutTitle}
        </Text>

        <View style={[commonStyles.card, {backgroundColor: colors.cardBackground}]}>
          <Text style={[commonStyles.cardSubtitle, {color: colors.textPrimary}]}>
            {t.projectDescTitle}
          </Text>
          <Text style={[commonStyles.bodyText, {color: colors.textSecondary}]}>
            {t.projectDescText}
          </Text>
        </View>

        <View style={[commonStyles.card, {backgroundColor: colors.cardBackground}]}>
          <Text style={[commonStyles.cardSubtitle, {color: colors.textPrimary}]}>
            {t.sourcesTitle}
          </Text>

          <Pressable
            onPress={() => openLink('https://russianwarship.rip')}
            style={({ pressed }) => [
              [styles.linkButton, {backgroundColor: colors.subBlockBackground}],
              pressed && commonStyles.pressed,
            ]}
          >
            <FontAwesome name="globe" size={20} color={colors.accent} />
            <Text style={[styles.linkText, {color: colors.accent}]}>
              API russianwarship.rip
            </Text>
          </Pressable>

          <Pressable
            onPress={() => openLink('https://zsu.gov.ua')}
            style={({ pressed }) => [
              [styles.linkButton, {backgroundColor: colors.subBlockBackground}],
              pressed && commonStyles.pressed,
            ]}
          >
            <FontAwesome name="shield" size={20} color={ colors.accent} />
            <Text style={[styles.linkText, {color: colors.accent}]}>
              {t.sourceZsu}
            </Text>
          </Pressable>
        </View>

        <View style={[commonStyles.card, {backgroundColor: colors.cardBackground}]}>
          <Text style={[commonStyles.cardSubtitle, {color: colors.textPrimary}]}>
            {t.developerTitle}
          </Text>
          <View style={styles.authorRow}>
            <FontAwesome name="code" size={20} color={colors.accent} />
            <Text style={[styles.authorName, {color: colors.textSecondary}]}>{t.developerName}</Text>
          </View>
        </View>

        <Text style={[styles.version, {color: colors.textSecondary}]}>
          {t.version}
        </Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 12,
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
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
  },
  version: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 8,
  },
});
