import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomePage from './src/pages/HomePage'

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1, backgroundColor: 'red'}}>
        <HomePage />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

