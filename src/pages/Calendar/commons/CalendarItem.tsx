import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { getTodayString } from '../../../utils/dateUtils';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { setSelectionDate } from '../../../redux/stats/statsSlice';
import { useTheme } from '../../../hooks/useTheme';

export default function CalendatItem() {
  const dispatch = useAppDispatch();
  const selectedDate = useAppSelector((state) => state.stats.selectedDate);
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.calendarCard}>
      <Calendar
        key={ isDark? 'dark': 'light'}
        initialDate={selectedDate}
        maxDate={getTodayString()}
        minDate={'2022-02-24'}
        onDayPress={(day) => {
          dispatch(setSelectionDate(day.dateString));
        }}
        theme={{
          calendarBackground: colors.calendarBg,
          dayTextColor: colors.calendarDayText,
          monthTextColor: colors.calendarMonthText,
          textDisabledColor: colors.calendarDisabledText,
          todayTextColor: colors.accent,
          arrowColor: colors.accent,
          textMonthFontWeight: '700',
          textDayHeaderFontWeight: '600',
        }}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: colors.accent,
            selectedTextColor: colors.accentContrast,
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
