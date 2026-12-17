import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';

interface ScreenWrapperProps {
  children: React.ReactNode;
}

export default function ScreenWrapper({ children }: ScreenWrapperProps) { 
  const { colors, isDark } = useTheme();

  return (
    <View
      style={[styles.baseBackground,
        {backgroundColor: isDark? '#000000': '#FFFFFF'}
      ]}
    >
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
    </View>  
  );
}

const styles = StyleSheet.create({
  baseBackground: {
    flex: 1,
  },
  linearGradient: {
    flex: 1,
    paddingHorizontal: 15,
  },
  safeArea: {
    flex: 1,
  },
});