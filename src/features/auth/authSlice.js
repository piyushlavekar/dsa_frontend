

// // // src/features/auth/authSlice.js
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';
// import setAuthToken from '../../utils/setAuthToken';

// const API_URL = 'http://localhost:5000/api/auth';

// const token = localStorage.getItem('token');

// const initialState = {
//   token: token,
//   isAuthenticated: !!token,
//   userInfo: null, // <-- MODIFIED: Changed 'user' to 'userInfo' for clarity
//   status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
//   error: null,
// };

// // --- No changes to registerUser and loginUser ---
// export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(`${API_URL}/register`, userData);
//     localStorage.setItem('token', response.data.token);
//     setAuthToken(response.data.token);
//     return response.data.token;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// export const loginUser = createAsyncThunk('auth/login', async (userData, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(`${API_URL}/login`, userData);
//     localStorage.setItem('token', response.data.token);
//     setAuthToken(response.data.token);
//     return response.data.token;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// // --- NEW THUNK: Fetch user profile information ---
// export const fetchUserProfile = createAsyncThunk('auth/fetchProfile', async (_, { rejectWithValue }) => {
//   try {
//     const response = await axios.get(`${API_URL}/profile`);
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });

// // --- NEW THUNK: Delete the user's account ---
// export const deleteUserAccount = createAsyncThunk('auth/deleteAccount', async (_, { dispatch, rejectWithValue }) => {
//   try {
//     const response = await axios.delete(`${API_URL}/delete`);
//     // On successful deletion, dispatch logout to clear all user state
//     dispatch(logoutUser());
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response.data);
//   }
// });


// export const logoutUser = createAsyncThunk('auth/logout', async () => {
//     localStorage.removeItem('token');
//     setAuthToken(null);
// });

// export const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(registerUser.pending, (state) => { state.status = 'loading'; })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.isAuthenticated = true;
//         state.token = action.payload;
//         state.error = null;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.status = 'failed';
//         state.isAuthenticated = false;
//         state.token = null;
//         state.error = action.payload;
//       })
//       .addCase(loginUser.pending, (state) => { state.status = 'loading'; })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.isAuthenticated = true;
//         state.token = action.payload;
//         state.error = null;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.status = 'failed';
//         state.isAuthenticated = false;
//         state.token = null;
//         state.error = action.payload;
//       })
//       .addCase(logoutUser.fulfilled, (state) => {
//         state.isAuthenticated = false;
//         state.token = null;
//         state.userInfo = null; // <-- MODIFIED: Clear userInfo on logout
//         state.status = 'idle';
//       })
//       // --- NEW CASES: Handle fetching the user profile ---
//       .addCase(fetchUserProfile.pending, (state) => {
//         state.status = 'loading';
//       })
//       .addCase(fetchUserProfile.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.userInfo = action.payload; // <-- Set userInfo on success
//         state.error = null;
//       })
//       .addCase(fetchUserProfile.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload;
//       })
//       // --- NEW CASES: Handle deleting the user account ---
//       .addCase(deleteUserAccount.pending, (state) => {
//         state.status = 'loading';
//       })
//       .addCase(deleteUserAccount.fulfilled, (state) => {
//         // The main state clearing is handled by the dispatched logoutUser action
//         state.status = 'succeeded';
//       })
//       .addCase(deleteUserAccount.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload;
//       });
//   },
// });

// export default authSlice.reducer;

// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import setAuthToken from '../../utils/setAuthToken';

// --- CHANGE START ---
// Get the base URL from environment variables with a fallback for local development
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/auth`;
// --- CHANGE END ---

const token = localStorage.getItem('token');

const initialState = {
  token: token,
  isAuthenticated: !!token,
  userInfo: null,
  status: 'idle',
  error: null,
};

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    localStorage.setItem('token', response.data.token);
    setAuthToken(response.data.token);
    return response.data.token;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const loginUser = createAsyncThunk('auth/login', async (userData, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/login`, userData);
    localStorage.setItem('token', response.data.token);
    setAuthToken(response.data.token);
    return response.data.token;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const fetchUserProfile = createAsyncThunk('auth/fetchProfile', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${API_URL}/profile`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const deleteUserAccount = createAsyncThunk('auth/deleteAccount', async (_, { dispatch, rejectWithValue }) => {
  try {
    const response = await axios.delete(`${API_URL}/delete`);
    dispatch(logoutUser());
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
    localStorage.removeItem('token');
    setAuthToken(null);
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => { state.status = 'loading'; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isAuthenticated = true;
        state.token = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.isAuthenticated = false;
        state.token = null;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => { state.status = 'loading'; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isAuthenticated = true;
        state.token = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.isAuthenticated = false;
        state.token = null;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.token = null;
        state.userInfo = null;
        state.status = 'idle';
      })
      .addCase(fetchUserProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.userInfo = action.payload;
        state.error = null;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(deleteUserAccount.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteUserAccount.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(deleteUserAccount.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default authSlice.reducer;