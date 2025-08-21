import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../components/Axios";

export const fetchCoachWorkouts = createAsyncThunk(
  "coach/fetchWorkouts",
  async (_, { rejectWithValue }) => {
    try {
      
      const response = await axios.get("/coach/workouts", {
       headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Failed to fetch workouts");
    }
  }
);

const coachWorkoutListSlice = createSlice({
  name: "coachWorkoutList",
  initialState: {
    workouts: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoachWorkouts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCoachWorkouts.fulfilled, (state, action) => {
        state.loading = false;
        state.workouts = action.payload;
      })
      .addCase(fetchCoachWorkouts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default coachWorkoutListSlice.reducer;
