// src/slices/ClientWorkoutStatusSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../components/Axios";

export const updateClientWorkoutStatus = createAsyncThunk(
  "clientWorkoutStatus/update",
  async (data, { rejectWithValue }) => {
    try {
       const response = await axios.put('/client/update-workout-status',data, {
             headers: { Authorization: localStorage.getItem('token') },
           });
      return response.data.update;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Error updating status");
    }
  }
);

const ClientWorkoutStatusSlice = createSlice({
  name: "clientWorkoutStatus",
  initialState: {
    updates: {},
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateClientWorkoutStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateClientWorkoutStatus.fulfilled, (state, action) => {
        const update = action.payload;
        state.updates[update.workoutId] = update;
        state.loading = false;
      })
      .addCase(updateClientWorkoutStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default ClientWorkoutStatusSlice.reducer;
