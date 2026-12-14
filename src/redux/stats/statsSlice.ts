import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { getTodayString } from '../../utils/dateUtils';
import { fetchTerms, fetchStatsByDate } from './statsAsync';
import type { TermItem, StatsData } from '../../commons/types';

interface StatsState { 
  selectedDate: string;
  terms: Record<string, TermItem> | null;
  statsData: StatsData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: StatsState = {
  selectedDate: getTodayString(), 
  terms: null,
  statsData: null,
  isLoading: false,
  error: null 
}

const storeSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    setSelectionDate: (state, action: PayloadAction<string>) => { 
      state.selectedDate = action.payload;
    },
  }, 
	extraReducers: (builder) => { 
		builder
			// terms
			.addCase(fetchTerms.fulfilled, (state, action) => { 
				state.terms = action.payload;
			})
			// статистика 
			.addCase(fetchStatsByDate.pending, (state) => { 
				state.isLoading = true;
				state.error = null;
			})
			.addCase(fetchStatsByDate.fulfilled, (state, action) => { 
				state.isLoading = false;
				state.statsData = action.payload;
			})
			.addCase(fetchStatsByDate.rejected, (state, action) => { 
				state.isLoading = false;
				state.error = action.payload as string;
			})
	}
});

export const { setSelectionDate } = storeSlice.actions;
export default storeSlice.reducer;