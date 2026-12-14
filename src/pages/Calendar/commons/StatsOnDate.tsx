import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import StatsOnDateItem from './StatsOnDateItem';
import { useAppSelector } from '../../../redux/hooks';

export default function StatsOnDate() {
  const { statsData, terms, isLoading, error } = useAppSelector(
    (state) => state.stats
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0057b8" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorCard}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!terms || !statsData) {
    return null;
  }

  const categories = Object.keys(terms);

  return (
    <View style={styles.grid}>
      {categories.map((key) => (
        <StatsOnDateItem
          key={key}
          statsAll={statsData.stats[key] ?? 0}
          statsDay={statsData.increase[key] ?? 0}
          terms={terms[key]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  center: {
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
