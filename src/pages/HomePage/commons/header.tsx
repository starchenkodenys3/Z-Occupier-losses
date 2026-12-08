import { View, StyleSheet, Text } from 'react-native';
import VidCalendar from './vidCalendar';

export default function Header() {
    return (
      <View style={ styles.header}>
        <Text style={ styles.title}>Генеральний штаб ЗС України інформує</Text>
        <Text style={styles.titleLarge}>Загальні бойові втрати російського окупанта</Text>
        <View style={styles.calendarBlock}>
          <Text style={ styles.day}>1500-й день війни</Text>
          <VidCalendar />
        </View>
      </View>
    )
}

const styles = StyleSheet.create({
  header: {}, 
  title: {
    fontSize: 16,
    textAlign: 'center',
    color: 'black'
  },

  titleLarge: {
    fontSize: 26,
    textAlign: 'center',
    color: 'black'
  },

  calendarBlock: {
    display:'flex'
  },

  day: {
    fontSize: 19,
    fontWeight: '600',
    color: '#ffd600'
  },
});