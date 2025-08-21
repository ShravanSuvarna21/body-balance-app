    import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
    import axios from '../components/Axios';
    export const fetchUserAccount = createAsyncThunk(
      "user/fetchUserAccount",
      async (_, { rejectWithValue }) => {
        try {
          const response = await axios.get("/user/account", {
            headers: { Authorization: localStorage.getItem("token") },
          });
        return response.data
        } catch (err) {
          console.log(err);
          return rejectWithValue({
            message: "Something went wrong",
          });
        }
      }
    );

    export const fetchLogInAccount = createAsyncThunk(
        "user/fetchLogInAccount",
        async (form, { rejectWithValue }) => {
        
          try {
            const response = await axios.post("/user/login", form);
            console.log("res",response.data);
        
            if (response.data.token) {
              localStorage.setItem("token", response.data.token);
            
            }
      
            return response.data;
            
          } catch (err) {
            console.log(err);
      
            // Forward backend error if available
            return rejectWithValue({
              message: err.response?.data?.Notice || "Something went wrong",
            });
          }
        }
      );
      export const fetchLoggedInUserDetails = createAsyncThunk(
      "user/fetchLoggedInUserDetails",
      async (_, { rejectWithValue }) => {
         console.log("🔁 Calling backend to fetch user details...");
        try {
          const response = await axios.get("/single", {
            headers: { Authorization: localStorage.getItem("token") },
          });
          return response.data;
        } catch (err) {
          console.log(err);
          return rejectWithValue({
            message: err.response?.data?.error || "Not approved or something went wrong",
          });
        }
      }
    );

    export const updateUserProfile = createAsyncThunk(
      "user/updateUserProfile",
      async (formData, { rejectWithValue }) => {
        try {
          const response = await axios.put("/user/update-profile", formData, {
            headers: { Authorization: localStorage.getItem("token") },
          });

          return response.data; // updated user data
        } catch (err) {
          console.error(err);
          return rejectWithValue({
            message: err.response?.data?.error || "Update failed",
          });
        }
      }
    );

    const UserSlice = createSlice({
      name: "user",
      initialState:{
        data:[],
        isLoggedIn: false,
        serverErr: null,
        account:{},
        loading:true
      },
      reducers: {
        login: (state, action) => {
            console.log("action",action)
          state.data = true
          state.isLoggedIn = true;
        },
        logout: (state, action) => {
          state.data = null;
          state.isLoggedIn = false;
        },
      },
      extraReducers: (builder) => {
         builder.addCase(fetchUserAccount.pending, (state) => {
         
          state.loading = true;
          
        });
        builder.addCase(fetchUserAccount.fulfilled, (state, action) => {
          state.account = action.payload
          state.isLoggedIn = true;
            state.loading = false
          
        });
        builder.addCase(fetchUserAccount.rejected, (state, action) => {
        
          state.serverErr = action.payload;
          state.loading = false
        
        });
        builder
      .addCase(fetchLoggedInUserDetails.fulfilled, (state, action) => {
        state.account = action.payload;
        state.isLoggedIn = true;
        state.serverErr = null;
        state.loading = false
      })
        .addCase(fetchLoggedInUserDetails.pending, (state) => {
            state.loading = true;
          })
      .addCase(fetchLoggedInUserDetails.rejected, (state, action) => {
        state.serverErr = action.payload.message;
        state.account = {}
        state.loading = false
      });
    builder
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.account = action.payload; // update the state with new profile
        state.serverErr = null;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.serverErr = action.payload.message;
      });
      },
    });

    export const { login, logout } = UserSlice.actions;
    export default UserSlice.reducer;


