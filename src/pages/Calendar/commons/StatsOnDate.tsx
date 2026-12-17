import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import StatsOnDateItem from './StatsOnDateItem';
import { useAppSelector } from '../../../redux/hooks';
import { useTheme } from '../../../hooks/useTheme';

export default function StatsOnDate() {
  const { colors } = useTheme();
  const { statsData, terms, isLoading, error } = useAppSelector(
    (state) => state.stats
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={ colors.accent } />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.errorCard, {backgroundColor: colors.cardBackground}]}>
        <Text style={[styles.errorText, { color: colors.danger}]}>
          {error}
        </Text>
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
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
