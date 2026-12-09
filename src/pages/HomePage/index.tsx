import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Header from './commons/header';
import Statistics  from './commons/statistics'

export default function HomePage() {
  return (
    <LinearGradient
      colors={['#0057b8', '#ffffff', '#ffd600']}
      start={{ x: 0.0, y: 0.3 }}
      end={{ x: 0.7, y: 1.0 }}
      locations={[0, 0.45, 0.75]}
      style={styles.linearGradient}
    >
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <Header />
        <Statistics />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({  
  linearGradient: {
    padding: 15,
    height: '100%',
  },
});