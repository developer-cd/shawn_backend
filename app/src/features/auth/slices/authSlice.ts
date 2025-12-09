import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/authTypes';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone_no: string;
    country: string;
  } | null;
  company: any | null;
  isAuthenticated: boolean;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  role: string;
}

const initialState: AuthState = {
  token: 'dummy-token-123', // Dummy token for testing
  refreshToken: 'dummy-refresh-token',
  user: {
    id: 1,
    email: 'test@example.com',
    first_name: 'Test',
    last_name: 'User',
    phone_no: '1234567890',
    country: 'India',
  },
  isAuthenticated: true,
  location: null,
  role: 'user',
  company: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<any>) => {
      state.token = action.payload.token || action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      // state.user = action.payload.user;
      state.isAuthenticated = true;
    },
    updateTokens: (state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) => {
      state.token = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    logout: (state) => {
      // console.log('logout');
      state.token = null;
      state.refreshToken = null;
      state.user = null;
      state.isAuthenticated = false;
      state.location = null;
      state.role = '';
      // initialState
    },
    setLocation: (state, action: PayloadAction<{ latitude: number; longitude: number }>) => {
      // console.log('======>>>>', action.payload);
      state.location = action.payload;
    },
    setUser: (state, action: PayloadAction<any>) => {
      console.log('Setting user:', action.payload)
      state.user = action.payload;
    },
    setRole:(state, action: PayloadAction<string>) => {
      state.role = action.payload;
    },
    setCompany:(state, action: PayloadAction<any>) => {
      state.company = action.payload;
    }, 
  },
});

export const { setCredentials, updateTokens, logout, setLocation, setUser, setRole, setCompany } = authSlice.actions;
export default authSlice.reducer; 
export const authReducer = authSlice.reducer;



// import { createSlice, PayloadAction } from '@reduxjs/toolkit'; 
// import { authApi } from './api/authApi';
// // import { RootState } from '../../services/store';
// import type { RootState } from '../../services/store'; // ✅ Only types!
// import { User } from './types/authTypes';

// interface AuthState {
//   token: string | null;
//   user: User | null;
//   isLoading: boolean;
//   isAuthenticated: boolean;
// }

// const initialState: AuthState = {
//   token: null,
//   user: null,
//   isLoading: false,
//   isAuthenticated: false,
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     setCredentials: (state, action: PayloadAction<{ token: string; user: User }>) => {
//       state.token = action.payload.token;
//       state.user = action.payload.user;
//       state.isAuthenticated = true;
//     },
//     logout: (state) => {
//       state.token = null;
//       state.user = null;
//       state.isAuthenticated = false;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addMatcher(authApi.endpoints.login.matchPending, (state) => { 
//         state.isLoading = true; 
//       })
//       .addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
//         state.token = payload.data.token;
//         state.user = payload.data.user;
//         state.isAuthenticated = true;
//         state.isLoading = false;
//       })
//       .addMatcher(authApi.endpoints.login.matchRejected, (state) => {
//         state.isLoading = false;
//       });
//   },
// });

// export const { setCredentials, logout } = authSlice.actions;
// export const selectCurrentToken = (state: RootState) => state.auth.token;
// export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
// export const selectCurrentUser = (state: RootState) => state.auth.user;
// export const selectIsLoading = (state: RootState) => state.auth.isLoading;

// export const authReducer = authSlice.reducer;