import { View, Image, Text, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import type { StatisticsItemProps} from './types'

const StatisticsItem = ({ statsAll, statsDay, terms }: StatisticsItemProps) => { 
  return (
    <View style={ styles.statsBlock}>
      {/* <Image
        style={styles.statsImage}
        source={require('../../../icons/soldier.png')}
        defaultSource={require('../../../icons/soldier.png')}
      /> */}
      <SvgUri width={64} height={64} uri={terms.icon} />
      <View style={ styles.textBlock}>
        <View style={ styles.numbers}>
          <Text style={ styles.textAll}>{statsAll}</Text>
          <Text style={styles.textDay}>(+{ statsDay})</Text>
        </View>
        <Text style={styles.text}>{terms.title}</Text>
      </View>    
    </View>
    )
}

const styles = StyleSheet.create({
  statsBlock: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 10,
    borderBottomWidth: 1,
    paddingBottom: 10
  },

  statsImage: {
    height: 105,
    width: 115
  },
  textBlock: {
    marginLeft: 10
  },

  numbers: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  textAll: {
    fontSize: 24,
    fontWeight: '900',
    color: 'black'
  },
  textDay: {
    fontSize: 20,
    fontWeight: '500',
    color: 'black'
  },
  text: {
    fontSize: 18,
    color: 'black'
  }
});

export default StatisticsItem;
