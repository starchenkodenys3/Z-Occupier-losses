import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import type { StatisticsItemProps } from '../../../commons/types';

export default function StatsOnDateItem({
  statsAll,
  statsDay,
  terms,
}: StatisticsItemProps) {
  return (
    <View style={styles.statsBlock}>
      <View style={styles.iconWrapper}>
        <SvgUri width={36} height={36} uri={terms.icon} />
      </View>

      <View style={styles.textBlock}>
        <View style={styles.numbers}>
          <Text style={styles.textAll}>
            {statsAll.toLocaleString('uk-UA')}
          </Text>
          {statsDay > 0 && (
            <Text style={styles.textDay}>
              (+{statsDay.toLocaleString('uk-UA')})
            </Text>
          )}
        </View>
        <Text style={styles.text} numberOfLines={2}>
          {terms.title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)', // полупрозрачная белая плашка, чтобы текст чётко читался на любом участке градиента
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1, // обязательно, чтобы длинный текст переносился, а не уходил за экран
    marginLeft: 10,
  },
  numbers: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  textAll: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111111',
  },
  textDay: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0057b8', // синий акцент для прироста за день
  },
  text: {
    fontSize: 13,
    color: '#444444',
    marginTop: 2,
  },
});
