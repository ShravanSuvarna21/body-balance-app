import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../components/Axios';

// 🔄 Async thunk to fetch dashboard stats
export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async (_, { rejectWithValue }) => {
    const token = localStorage.getItem('token');
    if (!token) return rejectWithValue("Unauthorized: No token found");

    try {
      const response = await axios.get('/admin/dashboard-stats', {
        headers: {
          Authorization: token,
        },
      });
      console.log("📥 Stats received in frontend:", response.data);
     return response.data
    } catch (error) {
      console.error("Dashboard stats fetch error:", error);
      return rejectWithValue(error.response?.data?.error || 'Something went wrong');
    }
  }
);


const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    stats: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
