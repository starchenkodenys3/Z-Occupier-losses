import { View, StyleSheet, Text } from 'react-native';
import VidCalendar from './vidCalendar';
import { useAppSelector } from '../../../redux/hooks';
import { useTranslation } from '../../../hooks/useTranslation';
import { useTheme } from '../../../hooks/useTheme';

export default function Header() {
  const { colors } = useTheme();
  const day = useAppSelector((state) => state.stats.statsData?.day);
  const { t } = useTranslation();
    return (
      <View style={ styles.header}>
        <Text style={[styles.title, {color: colors.textHeader}]}>
          {t.headerSubtitle}
        </Text>
        <Text style={[styles.titleLarge, {color: colors.textHeader}]}>
          {t.headerTitle}
        </Text>
        <View style={styles.calendarBlock}>
          { day !== undefined && (
            <Text style={[styles.day, {color: colors.warDayColor}]}>
              {t.warDay(day)}
            </Text>
          )}
          <VidCalendar />
        </View>
      </View>
    )
}

const styles = StyleSheet.create({
  header: {}, 
  title: {
    fontSize: 16,
    textAlign: 'center',
  },

  titleLarge: {
    fontSize: 26,
    textAlign: 'center',
  },

  calendarBlock: {
    alignItems: 'center', 
    marginTop: 6,
  },

  day: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
  },
});