import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { ActionSheetIOS } from 'react-native';

// Вспомогательная функция для получения локальной даты в формате YYYY-MM-DD (без сдвига часового пояса)
const getTodayString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

interface StatsState { 
    selectedDate: string;
    value: string;
}

const initialState: StatsState = {
    selectedDate: getTodayString(), 
    value: ''
}
const storeSlice = createSlice({
    name: 'stats',
    initialState,
    reducers: {
        setSelectionDate: (state, action: PayloadAction<string>) => { 
            state.selectedDate = action.payload;
        },
        addStats(state: StatsState, action: PayloadAction<string>) {
            state.value = action.payload;
        },
    }
});

export const { setSelectionDate, addStats } = storeSlice.actions;
export default storeSlice.reducer;