import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import DateSelector from './dateSelector';

export default function VidCalendar() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Станом на:</Text>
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
