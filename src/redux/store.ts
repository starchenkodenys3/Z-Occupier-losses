import { configureStore } from '@reduxjs/toolkit';
import statsSlice from './stats/statsSlice';
import settingsSlice from './settings/settingsSlice';

export const store = configureStore({
    reducer: {
        stats: statsSlice, 
        settings: settingsSlice
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
