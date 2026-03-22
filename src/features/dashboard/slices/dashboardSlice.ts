import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DashboardStats } from '../../../shared/types';
import { fetchDashboardStats, DashboardData } from '../../../services/dashboard.service';

export const getDashboardStats = createAsyncThunk(
  'dashboard/getData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchDashboardStats();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

interface DashboardState {
  stats: DashboardStats | null;
  chartData: any[];
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  chartData: [],
  isLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardStats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getDashboardStats.fulfilled, (state, action: PayloadAction<DashboardData>) => {
        state.isLoading = false;
        state.stats = action.payload.stats;
        state.chartData = action.payload.chartData;
      })
      .addCase(getDashboardStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export default dashboardSlice.reducer;
