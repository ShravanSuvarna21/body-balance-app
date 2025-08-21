import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../components/Axios";


export const fetchClientWorkoutsByCoach = createAsyncThunk(
  "coachClientWorkouts/fetchClientWorkoutsByCoach",
  async (clientId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/coach/client/${clientId}/workouts`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return { clientId, workouts: res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Failed to fetch workouts");
    }
  }
);

const slice = createSlice({
  name: "coachClientWorkouts",
  initialState: {
    workoutsByClient: {}, // keyed by clientId
    loading: false,
    error: null,
  },
  reducers: {
    resetCoachClientWorkoutState: (state) => {
      state.workoutsByClient = {};
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientWorkoutsByCoach.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClientWorkoutsByCoach.fulfilled, (state, action) => {
        const { clientId, workouts } = action.payload;
        state.loading = false;
        state.workoutsByClient[clientId] = workouts;
      })
      .addCase(fetchClientWorkoutsByCoach.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetCoachClientWorkoutState } = slice.actions;

export default slice.reducer;
