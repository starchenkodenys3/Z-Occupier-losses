import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { lightTheme, darkTheme } from '../theme/colors';

interface ScreenWrapperProps {
  children: React.ReactNode;
}

export default function ScreenWrapper({ children }: ScreenWrapperProps) { 
  const { colors } = useTheme();

  return (
    <LinearGradient
      colors={colors.gradientColors}
      start={{ x: 0.0, y: 0.3 }}
      end={{ x: 0.7, y: 1.0 }}
      locations={[0, 0.45, 0.75]}
      style={styles.linearGradient}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        { children }
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    paddingHorizontal: 15,
  },
  safeArea: {
    flex: 1,
  },
});