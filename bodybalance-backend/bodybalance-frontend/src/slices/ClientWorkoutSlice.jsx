import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../components/Axios';

// Thunk to fetch workouts for the logged-in client
export const fetchClientWorkouts = createAsyncThunk(
  'clientWorkouts/fetchClientWorkouts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get('/client/workouts', {
        headers: { Authorization: localStorage.getItem('token') },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to fetch client workouts');
    }
  }
);

const clientWorkoutSlice = createSlice({
  name: 'clientWorkouts',
  initialState: {
    workouts: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetClientWorkoutState: (state) => {
      state.workouts = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientWorkouts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClientWorkouts.fulfilled, (state, action) => {
        state.loading = false;
        state.workouts = action.payload;
      })
      .addCase(fetchClientWorkouts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetClientWorkoutState } = clientWorkoutSlice.actions;
export default clientWorkoutSlice.reducer;
