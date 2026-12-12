import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { getTodayString} from '../utils/dateUtils';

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