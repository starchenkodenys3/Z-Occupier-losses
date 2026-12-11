import { configureStore } from '@reduxjs/toolkit';
import statsSlice from './statsSlice';

export const store = configureStore({
    reducer: {
        stats: statsSlice, 
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
