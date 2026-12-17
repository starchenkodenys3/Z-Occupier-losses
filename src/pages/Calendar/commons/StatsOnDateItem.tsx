import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import type { StatisticsItemProps } from '../../../commons/types';
import { useTheme } from '../../../hooks/useTheme';
import { useTranslation } from '../../../hooks/useTranslation';

export default function StatsOnDateItem({statsAll, statsDay, terms}: StatisticsItemProps) {
  const { colors } = useTheme();
  const { language } = useTranslation();
  const locale = language === 'ua' ? 'uk-UA' : 'en-US';

  return (
    <View style={[styles.tile, {backgroundColor: colors.tileBackground}]}>
      <SvgUri width={32} height={32} uri={terms.icon} />

      <Text style={[styles.textAll, { color: colors.textPrimary }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {statsAll.toLocaleString(locale)}
      </Text>

      <Text style={[styles.textDay, {color: colors.accent}]}>
        {statsDay > 0 ? `+${statsDay.toLocaleString(locale)}` : '—'}
      </Text>

      <Text style={[styles.title, {color: colors.textSecondary}]} numberOfLines={2}>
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
    marginTop: 1,
  },
  textDay: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 14,
  },
});
