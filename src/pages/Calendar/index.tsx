
import { StyleSheet, ScrollView } from 'react-native';
import CalendarItem from './commons/CalendarItem';
import StatsOnDate from './commons/StatsOnDate';
import ScreenWrapper from '../../commons/ScreenWrapper';

export default function Calendar() { 

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CalendarItem />
        <StatsOnDate />
      </ScrollView>
    </ScreenWrapper>    
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 24,
    gap: 14,
  },
})