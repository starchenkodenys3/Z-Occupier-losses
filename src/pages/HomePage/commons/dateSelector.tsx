import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'; 
import { setSelectionDate } from '../../../redux/statsSlice';

// Форматируем Date -> 'YYYY-MM-DD' без проблем с часовым поясом UTC
const toApiDateString = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function DateSelector() {
  const dispatch = useAppDispatch();
  const selectedDateStr = useAppSelector((state) => state.stats.selectedDate);

  //const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // Превращаем строку из Redux в объект Date для работы пикера и кнопок
  const [year, month, day] = selectedDateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const today = new Date();
  const minDate = new Date(2022, 1, 24);


  const isToday = date.toDateString() === today.toDateString();
  const isMinDate = date.toDateString() === minDate.toDateString();

  const changeDay = (days: number) => {
    const nextDate = new Date(date);
    nextDate.setDate(date.getDate() + days);
    dispatch(setSelectionDate(toApiDateString(nextDate)));
  };

  const onChangeDate = (event: DateTimePickerEvent, pickedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (event.type === 'set' && pickedDate) {
      dispatch(setSelectionDate(toApiDateString(pickedDate)));
      if (Platform.OS === 'ios') {
        setShowPicker(false);
      }
    }
  };

  const formattedDate = new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
    .format(date)
    .replace(' р.', '');

  return (
    <View>
      <View style={styles.container}>
        <Pressable
          onPress={() => changeDay(-1)}
          disabled={isMinDate}
          hitSlop={10} // расширяет область нажатия вокруг стрелки на 10px
          style={({ pressed }) => [
            styles.button,
            pressed && !isMinDate && styles.pressed,
          ]}
        >
          <Text style={[styles.arrow, isMinDate && styles.disabledArrow]}>
            {'<'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setShowPicker(true)}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.dateText}>{formattedDate}</Text>
        </Pressable>

        <Pressable
          onPress={() => changeDay(1)}
          disabled={isToday}
          hitSlop={10}
          style={({ pressed }) => [
            styles.button,
            pressed && !isToday && styles.pressed,
          ]}
        >
          <Text style={[styles.arrow, isToday && styles.disabledArrow]}>
            {'>'}
          </Text>
        </Pressable>
      </View>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          minimumDate={minDate}
          maximumDate={today}
          onChange={onChangeDate}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 8,
    alignSelf: 'center',
    minWidth: 180,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pressed: {
    opacity: 0.5, // плавный отклик при нажатии
  },
  arrow: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
  },
  disabledArrow: {
    color: '#CCCCCC',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginHorizontal: 12,
  },
});