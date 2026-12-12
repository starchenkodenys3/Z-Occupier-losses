import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import type { StatisticsItemProps } from '../../../commons/types';

export default function StatsOnDateItem({statsAll, statsDay, terms}: StatisticsItemProps) {
  return (
    <View style={styles.tile}>
      <SvgUri width={32} height={32} uri={terms.icon} />

      <Text style={styles.textAll} numberOfLines={1} adjustsFontSizeToFit>
        {statsAll.toLocaleString('uk-UA')}
      </Text>

      <Text style={styles.textDay}>
        {statsDay > 0 ? `+${statsDay.toLocaleString('uk-UA')}` : '—'}
      </Text>

      <Text style={styles.title} numberOfLines={2}>
        {terms.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: '31.5%', // 3 плитки 
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textAll: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111111',
    marginTop: 1,
  },
  textDay: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0057b8',
  },
  title: {
    fontSize: 11,
    color: '#444444',
    textAlign: 'center',
    lineHeight: 14,
  },
});
