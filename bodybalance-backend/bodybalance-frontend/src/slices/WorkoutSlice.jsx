import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from '../components/Axios';

export const createWorkout = createAsyncThunk(
  "workouts/createWorkout",
  async (formData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("/user/workout", formData, {
        headers: { Authorization: token },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error  || "Workout creation failed");
    }
  }
);

const workoutSlice = createSlice({
  name: "workouts",
  initialState: {
    loading: false,
    success: null,
    error: null,
  },
  reducers: {
    resetWorkoutState: (state) => {
      state.loading = false;
      state.success = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createWorkout.pending, (state) => {
        state.loading = true;
        state.success = null;
        state.error = null;
      })
      .addCase(createWorkout.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(createWorkout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetWorkoutState } = workoutSlice.actions;
export default workoutSlice.reducer;
