// CoachStatSlice.jsx
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../components/Axios";

// ✅ Fetch Coach Stats
export const fetchCoachStats = createAsyncThunk(
  "coachStat/fetchCoachStats",
  async (_, { rejectWithValue }) => {
    try {
   
      const response = await axios.get("/coach/stats", {
       
   headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
   return response.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Failed to fetch coach stats");
    }
  }
);

const coachStatSlice = createSlice({
  name: "coachStat",
  initialState: {
    assignedClientsCount: 0,
    pendingClientsCount: 0,
    totalWorkouts: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoachStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCoachStats.fulfilled, (state, action) => {
        console.log("📊 Coach stats received:", action.payload); // 🔍 Check this!
        state.loading = false;
        state.assignedClientsCount = action.payload.assignedClientsCount;
        state.pendingClientsCount = action.payload.pendingClientsCount;
        state.totalWorkouts = action.payload.totalWorkouts;
      })
      .addCase(fetchCoachStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default coachStatSlice.reducer;
