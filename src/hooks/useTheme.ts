import { useAppSelector } from '../redux/hooks';
import { lightTheme, darkTheme } from '../theme/colors';

export function useTheme() { 
    const theme = useAppSelector((state) => state.settings.theme);
    const isDark = theme === 'dark';
    const colors = isDark ? darkTheme : lightTheme;

    return { colors, theme, isDark };
} 