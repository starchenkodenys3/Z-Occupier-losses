import { useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import HomePage from './src/pages/HomePage';
import AboutPage from './src/pages/AboutPage';
import Calendar from './src/pages/Calendar';
import Settings from './src/pages/Settings';
import { store } from './src/redux/store';
import { useAppSelector, useAppDispatch } from './src/redux/hooks';
import { fetchTerms, fetchStatsByDate } from './src/redux/stats/statsAsync';
import { loadSettings } from './src/redux/settings/settingsSlice';
import { useTranslation } from './src/hooks/useTranslation';
import { useTheme } from './src/hooks/useTheme';

const Tab = createBottomTabNavigator();

function AppNavigation() {
  const dispatch = useAppDispatch();
  const selectedDate = useAppSelector((state) => state.stats.selectedDate);
  const isSettingsLoaded = useAppSelector((state) => state.settings.isLoaded);

  useEffect(() => {
    dispatch(loadSettings());
  }, [dispatch]);

  const { t, language } = useTranslation();

  useEffect(() => {
    if (isSettingsLoaded) {
      dispatch(fetchTerms(language));
    }
  }, [isSettingsLoaded, language, dispatch]);

  
  useEffect(() => {
    dispatch(fetchStatsByDate(selectedDate));
  }, [selectedDate, dispatch]); 

  const { colors } = useTheme();

  return (
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={{
            tabBarActiveTintColor: colors.tabBarActive,
            tabBarInactiveTintColor: colors.tabBarInactive,
            headerShown: false,
            tabBarStyle: {
              backgroundColor: colors.tabBarBg,
              borderTopColor: colors.borderColor
            }
          }}
        >
          <Tab.Screen name="Home"
            component={HomePage}
            options={{
              tabBarLabel: t.tabHome,
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="home" color={color} size={ size} />
              )          
            }}
          />
          <Tab.Screen name="Calendar"
            component={Calendar}
            options={{
              tabBarLabel: t.tabCalendar,
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="calendar" color={color} size={ size} />
              )          
            }}
          />
          <Tab.Screen name="Settings"
            component={Settings}
            options={{
              tabBarLabel: t.tabSettings,
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="gear" color={color} size={ size} />
              )          
            }}
          />
          <Tab.Screen name="About"
            component={AboutPage}
            options={{
              tabBarLabel: t.tabAbout,
              tabBarIcon: ({ color, size }) => (
                <FontAwesome name="question" color={color} size={ size} />
              )       
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
  );
}

export default function App() { 
  return (
    <Provider store={store}>
      <AppNavigation />
    </Provider>
  );
} 
