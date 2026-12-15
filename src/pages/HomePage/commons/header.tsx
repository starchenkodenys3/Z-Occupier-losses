import { View, StyleSheet, Text } from 'react-native';
import VidCalendar from './vidCalendar';
import { useAppSelector } from '../../../redux/hooks';
import { useTranslation } from '../../../hooks/useTranslation';

export default function Header() {
  const day = useAppSelector((state) => state.stats.statsData?.day);
  const { t } = useTranslation();
    return (
      <View style={ styles.header}>
        <Text style={styles.title}>{t.headerSubtitle}</Text>
        <Text style={styles.titleLarge}>{t.headerTitle}</Text>
        <View style={styles.calendarBlock}>
          { day !== undefined && (
            <Text style={styles.day}>{t.warDay(day)}</Text>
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
    color: 'black'
  },

  titleLarge: {
    fontSize: 26,
    textAlign: 'center',
    color: 'black'
  },

  calendarBlock: {
    alignItems: 'center', // выровняет надпись дня войны по центру над календарём
    marginTop: 6,
  },

  day: {
    fontSize: 19,
    fontWeight: '600',
    color: '#ffd600',
    textAlign: 'center',
  },
});