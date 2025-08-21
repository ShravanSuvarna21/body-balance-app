import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../components/Axios';

// Async thunk to fetch assigned clients
export const fetchAssignedClients = createAsyncThunk(
  'assignedClients/fetchAssignedClients',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/coach/assigned-clients', {
        headers: {
          Authorization: localStorage.getItem('token'),
        },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to fetch assigned clients');
    }
  }
);

const assignedClientsSlice = createSlice({
  name: 'assignedClients',
  initialState: {
    clients: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignedClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssignedClients.fulfilled, (state, action) => {
        state.loading = false;
         console.log("✅ Clients fetched:", action.payload);
        state.clients  = action.payload;
      })
      .addCase(fetchAssignedClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default assignedClientsSlice.reducer;
