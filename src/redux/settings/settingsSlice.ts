import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PayloadAction } from '@reduxjs/toolkit';

export type LanguageType = 'ua' | 'en';
export type ThemeType = 'light' | 'dark';

interface SettingsState {
  language: LanguageType;
  theme: ThemeType;
  isLoaded: boolean;
};

const initialState: SettingsState = {
  language: 'ua',
  theme: 'light',
  isLoaded: false
};

export const loadSettings = createAsyncThunk(
  'settings/loadSettings',
  async () => { 
    const values = await AsyncStorage.multiGet(['language', 'theme']);
    const savedLanguage = values[0][1] as LanguageType | null;
    const savedTheme = values[1][1] as ThemeType | null;

    return {
      language: savedLanguage ?? initialState.language,
      theme: savedTheme ?? initialState.theme,
    }
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguageSetting: (state, action: PayloadAction<LanguageType>) => {
      state.language = action.payload;
      AsyncStorage.setItem('language', state.language);
    },
    setThemeSetting: (state, action: PayloadAction<ThemeType>) => {
      state.theme = action.payload;
      AsyncStorage.setItem('theme', state.theme);
    },
    resetSettings: (state) => {
      state.language = initialState.language;
      state.theme = initialState.theme; 
      AsyncStorage.multiRemove(['language', 'theme']);
    }
  },
  extraReducers: (builder) => { 
    builder.addCase(loadSettings.fulfilled, (state, action) => { 
      state.language = action.payload.language;
      state.theme = action.payload.theme;
      state.isLoaded = true;
    })
  }
});

export const { setLanguageSetting, setThemeSetting, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
