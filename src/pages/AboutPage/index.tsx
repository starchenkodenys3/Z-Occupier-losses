import { View, Text, StyleSheet, ScrollView, Pressable, Linking } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTranslation } from '../../hooks/useTranslation';
import ScreenWrapper from '../../commons/ScreenWrapper'
import { commonStyles } from '../../styles/commonStyles';

export default function AboutPage() {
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
        <Text style={commonStyles.pageTitle}>{t.aboutTitle}</Text>

        <View style={commonStyles.card}>
          <Text style={commonStyles.cardSubtitle}>{t.projectDescTitle}</Text>
          <Text style={commonStyles.bodyText}>{t.projectDescText}</Text>
        </View>

        <View style={commonStyles.card}>
          <Text style={commonStyles.cardSubtitle}>{t.sourcesTitle}</Text>

          <Pressable
            onPress={() => openLink('https://russianwarship.rip')}
            style={({ pressed }) => [
              styles.linkButton,
              pressed && commonStyles.pressed,
            ]}
          >
            <FontAwesome name="globe" size={20} color="#0057b8" />
            <Text style={styles.linkText}>API russianwarship.rip</Text>
          </Pressable>

          <Pressable
            onPress={() => openLink('https://zsu.gov.ua')}
            style={({ pressed }) => [
              styles.linkButton,
              pressed && commonStyles.pressed,
            ]}
          >
            <FontAwesome name="shield" size={20} color="#0057b8" />
            <Text style={styles.linkText}>{t.sourceZsu}</Text>
          </Pressable>
        </View>

        <View style={commonStyles.card}>
          <Text style={commonStyles.cardSubtitle}>{t.developerTitle}</Text>
          <View style={styles.authorRow}>
            <FontAwesome name="code" size={20} color="#0057b8" />
            <Text style={styles.authorName}>{t.developerName}</Text>
          </View>
        </View>

        <Text style={styles.version}>{t.version}</Text>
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
    backgroundColor: '#F2F6FC',
    borderRadius: 10,
    gap: 12,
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
