
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CalendarItem from './commons/CalendarItem';
import StatsOnDate from './commons/StatsOnDate';

export default function Calendar() { 

  return (
    <LinearGradient
      colors={['#0057b8', '#ffffff', '#ffd600']}
      start={{ x: 0.0, y: 0.3 }}
      end={{ x: 0.7, y: 1.0 }}
      locations={[0, 0.45, 0.75]}
      style={styles.linearGradient}
    >
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <CalendarItem />
          <StatsOnDate />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>    
  );
}

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    paddingHorizontal: 15,
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 24,
    gap: 14,
  },
})