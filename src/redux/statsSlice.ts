import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface StatsState { 
    value: string;
}

const initialState: StatsState = {
    value: ''
}
const storeSlice = createSlice({
    name: 'stats',
    initialState,
    reducers: {
        addStats(state: StatsState, action: PayloadAction<string>) {
            state.value = action.payload;
        },
    }
});

export const { addStats } = storeSlice.actions;
export default storeSlice.reducer;