import React from 'react';
import { ScrollView, ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import StatisticsItem from './statisticsItem';
import { useAppSelector } from '../../../redux/hooks';

export default function Statistics() {
  const { statsData, terms, isLoading, error } = useAppSelector((state) => state.stats);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0057b8" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!terms || !statsData) {
    return null;
  }

  const categories = Object.keys(terms);
 
  return (
    <ScrollView>
     {categories.map((key) => (
        <StatisticsItem
          key={key}
          statsAll={statsData.stats[key] ?? 0}
          statsDay={statsData.increase[key] ?? 0}
          terms={terms[key]}
        />
      ))} 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 16,
    textAlign: 'center',
  },
});
