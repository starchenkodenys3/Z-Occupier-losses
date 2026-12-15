import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import DateSelector from './DateSelector';
import { useTranslation } from '../../../hooks/useTranslation';

export default function VidCalendar() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t.asOfDate}</Text>
      <DateSelector />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center', 
    flexWrap: 'wrap', 
    gap: 12,
    marginVertical: 12, 
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 16, 
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
