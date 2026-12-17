import React from 'react';
import { ScrollView, ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import StatisticsItem from './statisticsItem';
import { useAppSelector } from '../../../redux/hooks';
import { useTheme } from '../../../hooks/useTheme';

export default function Statistics() {
  const { colors } = useTheme();
  const { statsData, terms, isLoading, error } = useAppSelector((state) => state.stats);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={ colors.accent} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={[styles.errorText, {color: colors.danger}]}>{error}</Text>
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
    fontSize: 16,
    textAlign: 'center',
  },
});
