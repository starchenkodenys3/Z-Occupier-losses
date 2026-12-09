import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import HomePage from './src/pages/HomePage'
import AboutPage from './src/pages/AboutPage'

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* <SafeAreaView style={{ flex: 1}}> */}
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={{
            tabBarActiveTintColor: '#0057b8',
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#ffd600'
            }
          }}
        >
          <Tab.Screen name="Home"
            component={HomePage}
            options={{
              tabBarLabel: "Home",
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="home" color={color} size={ size} />
              )          
            }}
          />
          <Tab.Screen name="About"
            component={AboutPage}
            options={{
              tabBarLabel: "About",
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="question" color={color} size={ size} />
              )       
            }}
          />
        </Tab.Navigator>
      {/* </SafeAreaView> */}
    </NavigationContainer>
  );
}

