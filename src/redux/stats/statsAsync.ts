import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '../../axios/client';
import type { TermItem, StatsData } from '../../commons/types';

// Загрузка словаря терминов и иконок
export const fetchTerms = createAsyncThunk(
  'stats/fetchTerms',
  async (lang: 'ua' | 'en' = 'ua', { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`/terms/${lang}`);
      return response.data.data as Record<string, TermItem>;
    }
    catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Помилка завантаження термінів');
    }
  }
);

// загрузка статистики на дату 
export const fetchStatsByDate = createAsyncThunk(
  'stats/fetchStatsByDate',
  async (date: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`/statistics/${date}`);
      return response.data.data as StatsData;
    } 
    catch (error: any) { 
      return rejectWithValue(error.response?.data?.message || 'Дані за цю дату відсутні');
    } 
   }
);