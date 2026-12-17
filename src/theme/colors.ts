export interface ThemeColors {
  gradientColors: readonly [string, string, string];
  cardBackground: string;
  tileBackground: string;
  subBlockBackground: string;
  textPrimary: string;
  textSecondary: string;
  textHeader: string;
  accent: string;
  accentContrast: string;
  warDayColor: string;
  danger: string;
  borderColor: string;
  tabBarBg: string;
  tabBarActive: string;
  tabBarInactive: string;
  calendarBg: string;
  calendarDayText: string;
  calendarMonthText: string;
  calendarDisabledText: string;
}

export const lightTheme: ThemeColors = {
  gradientColors: [
    'rgba(0, 87, 184, 0.7)',
    'rgba(255, 255, 255, 0.7)',
    'rgba(255, 214, 0, 0.7)',
  ],
  cardBackground: 'rgba(255, 255, 255, 0.92)',
  tileBackground: 'rgba(255, 255, 255, 0.5)',
  subBlockBackground: '#F2F6FC',
  textPrimary: '#111111',
  textSecondary: '#444444',
  textHeader: '#FFFFFF',
  accent: '#0057b8',
  accentContrast: '#FFFFFF',
  warDayColor: '#ffd600',
  danger: '#d32f2f',
  borderColor: 'rgba(0, 0, 0, 0.12)',
  tabBarBg: '#ffd600',
  tabBarActive: '#0057b8',
  tabBarInactive: '#444444',
  calendarBg: '#FFFFFF',
  calendarDayText: '#111111',
  calendarMonthText: '#111111',
  calendarDisabledText: '#CCCCCC',
};

export const darkTheme: ThemeColors = {
  gradientColors: [
    'rgba(198, 0, 0, 0.65)',
    'rgba(56, 0, 0, 0.75)',
    'rgba(10, 10, 10, 0.95)',
  ],
  cardBackground: 'rgba(24, 24, 24, 0.92)',
  tileBackground: 'rgba(28, 28, 28, 0.5)',
  subBlockBackground: '#262626',
  textPrimary: '#F5F5F5',
  textSecondary: '#B0B0B0',
  textHeader: '#FFFFFF',
  accent: '#ff3b30',
  accentContrast: '#FFFFFF',
  warDayColor: '#ff453a',
  danger: '#ff5252',
  borderColor: 'rgba(255, 255, 255, 0.15)',
  tabBarBg: '#121212',
  tabBarActive: '#ff3b30',
  tabBarInactive: '#888888',
  calendarBg: '#1C1C1C',
  calendarDayText: '#F5F5F5',
  calendarMonthText: '#FFFFFF',
  calendarDisabledText: '#555555',
};
