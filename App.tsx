import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import HomePage from './src/pages/HomePage';
import AboutPage from './src/pages/AboutPage';
import Calendar from './src/pages/Calendar';
import { store } from './src/redux/store';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={ store}>
      <NavigationContainer>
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
          <Tab.Screen name="Calendar"
            component={Calendar}
            options={{
              tabBarLabel: "Calendar",
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="calendar" color={color} size={ size} />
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
      </NavigationContainer>
    </Provider>
  );
}

