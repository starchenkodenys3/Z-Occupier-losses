import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { getTodayString } from '../../../utils/dateUtils';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { setSelectionDate } from '../../../redux/stats/statsSlice';

export default function CalendatItem() {
  const dispatch = useAppDispatch();
  const selectedDate = useAppSelector((state) => state.stats.selectedDate);

  return (
    <View style={styles.calendarCard}>
      <Calendar
        initialDate={selectedDate}
        maxDate={getTodayString()}
        minDate={'2022-02-24'}
        onDayPress={(day) => {
          dispatch(setSelectionDate(day.dateString));
        }}
        theme={{
          todayTextColor: '#0057b8',
          arrowColor: '#0057b8',
          textMonthFontWeight: '700',
          textDayHeaderFontWeight: '600',
        }}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: '#0057b8',
            selectedTextColor: '#ffffff',
          },
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  calendarCard: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
