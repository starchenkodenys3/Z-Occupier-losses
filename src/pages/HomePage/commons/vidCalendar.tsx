import { View, StyleSheet, Text, Pressable } from 'react-native';

export default function VidCalendar() { 
  return (
    <View style={styles.container}>
      <Text style={styles.date}>Станом на:</Text>
      <Pressable>
        <Text style={ styles.date}>{"<"}</Text>
      </Pressable>
      <Text style={styles.date}>10 лютого</Text>
      <Pressable>
        <Text style={styles.date}>{">"}</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    margin: 10,
    padding: 5
  },
  date: {
    fontSize: 19,
    fontWeight: '600',
    color: 'black'    
  }
})