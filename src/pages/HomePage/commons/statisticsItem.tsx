import { View, Image, Text, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import type { StatisticsItemProps } from '../../../commons/types';
import { useTheme } from '../../../hooks/useTheme';
import { useTranslation } from '../../../hooks/useTranslation';

const StatisticsItem = ({ statsAll, statsDay, terms }: StatisticsItemProps) => { 
  const { colors } = useTheme();
  const { language } = useTranslation();
  const locale = language === 'ua' ? 'uk-UA' : 'en-US';

  return (
    <View style={[styles.statsBlock, { borderBottomColor: colors.borderColor }]}>
      <SvgUri width={64} height={64} uri={terms.icon} />

      <View style={styles.textBlock}>
        <View style={ styles.numbers}>
          <Text style={[styles.textAll, {color: colors.textPrimary}]}>
            {statsAll.toLocaleString(locale)}
          </Text>
          {statsDay > 0 && (
            <Text style={[styles.textDay, {color: colors.accent}]}>
              (+{statsDay.toLocaleString(locale)})
            </Text>
          )}
        </View>
        <Text style={[styles.text, {color: colors.textSecondary}]}>
          {terms.title}
        </Text>
      </View>    
    </View>
    )
}

const styles = StyleSheet.create({
  statsBlock: {
    flexDirection: 'row',
    marginTop: 10,
    borderBottomWidth: 1,
    paddingBottom: 10
  },
  textBlock: {
    flex: 1,
    marginLeft: 10
  },

  numbers: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  textAll: {
    fontSize: 24,
    fontWeight: '900',
  },
  textDay: {
    fontSize: 20,
    fontWeight: '500',
  },
  text: {
    fontSize: 18,
  }
});

export default StatisticsItem;
