import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { getTodayString } from '../../../utils/dateUtils';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { setSelectionDate } from '../../../redux/stats/statsSlice';
import { useTheme } from '../../../hooks/useTheme';
import { useTranslation } from '../../../hooks/useTranslation';

// Регистрируем украинскую локаль
LocaleConfig.locales['ua'] = {
  monthNames: [
    'Січень',
    'Лютий',
    'Березень',
    'Квітень',
    'Травень',
    'Червень',
    'Липень',
    'Серпень',
    'Вересень',
    'Жовтень',
    'Листопад',
    'Грудень',
  ],
  monthNamesShort: [
    'Січ.',
    'Лют.',
    'Бер.',
    'Квіт.',
    'Трав.',
    'Черв.',
    'Лип.',
    'Серп.',
    'Вер.',
    'Жовт.',
    'Лист.',
    'Груд.',
  ],
  dayNames: [
    'Неділя',
    'Понеділок',
    'Вівторок',
    'Середа',
    'Четвер',
    'Пʼятниця',
    'Субота',
  ],
  dayNamesShort: ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  today: 'Сьогодні',
};

// Регистрируем английскую локаль
LocaleConfig.locales['en'] = {
  monthNames: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  monthNamesShort: [
    'Jan.',
    'Feb.',
    'Mar.',
    'Apr.',
    'May',
    'Jun.',
    'Jul.',
    'Aug.',
    'Sep.',
    'Oct.',
    'Nov.',
    'Dec.',
  ],
  dayNames: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
  dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  today: 'Today',
};

export default function CalendatItem() {
  const dispatch = useAppDispatch();
  const selectedDate = useAppSelector((state) => state.stats.selectedDate);
  const { colors, isDark } = useTheme();
  const { language } = useTranslation();

  // Переключаем активную локаль календаря
  LocaleConfig.defaultLocale = language;

  return (
    <View style={styles.calendarCard}>
      <Calendar
        key={`${isDark ? 'dark' : 'light'}-${language}`}
        initialDate={selectedDate}
        maxDate={getTodayString()}
        minDate={'2022-02-24'}
        firstDay={language === 'ua' ? 1 : 0} // Понедельник первым днём для UA и Воскресенье для EN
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
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
