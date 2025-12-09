import { baseApi } from '../../../services/api/baseApi';
import type {
  LoginRequest,
  SignupRequest,
  AuthResponse,
  ErrorResponse,
  User,
  RefreshTokenRequest,
  RefreshTokenResponse,
  OTPRequest,
  OTPVerifyRequest,
  OTPResponse
} from '../types/authTypes';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'v1/auth/login',
        method: 'POST',
        body: {
          email: credentials.email,
          password: credentials.password
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      transformErrorResponse: (response): ErrorResponse => ({
        status: response.status,
        message: (response.data as any)?.errors?.email?.[0] || (response.data as any)?.message || 'Login failed',
        data: response.data
      }),
      invalidatesTags: ['Auth']
    }),

    signup: builder.mutation<AuthResponse, SignupRequest>({
      query: (userData) => ({
        url: 'v1/auth/register',
        method: 'POST',
        body: {
          email: userData.email,
          password: userData.password,
          ...(userData.name && { name: userData.name })
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      transformErrorResponse: (response): ErrorResponse => ({
        status: response.status,
        message: (response.data as any)?.message || 'Registration failed',
        data: response.data
      }),
      invalidatesTags: ['Auth']
    }),

    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: 'v1/logout',
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        }
      }),
      invalidatesTags: ['Auth']
    }),

    getCurrentUser: builder.query<User, void>({
      query: () => ({
        url: 'v1/user/profile',
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      }),
      providesTags: ['Auth']
    }),

    updateProfile: builder.mutation<User, Partial<User>>({
      query: (userData) => ({
        url: 'v1/user/profile',
        method: 'PUT',
        body: userData,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      invalidatesTags: ['Auth']
    }),

    forgotPassword: builder.mutation<{ message: string }, { email: string }>({
      query: (data) => ({
        url: 'v1/forgot-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
    }),

    resetPassword: builder.mutation<{ message: string },{ token: string; email: string; password: string; password_confirmation: string }>({
      query: (data) => ({
        url: 'v1/reset-password',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
    }),
    devicToken: builder.mutation<{ message: string },{ data }>({
      query: (data) => ({
        url: 'v1/firebase/register-token',
        method: 'POST',
        body: data,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
    }),

    // Refresh Token
    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (data) => ({
        url: 'v1/auth/refresh',
        method: 'POST',
        body: {
          refreshToken: data.refreshToken
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      transformErrorResponse: (response): ErrorResponse => ({
        status: response.status,
        message: (response.data as any)?.message || 'Token refresh failed',
        data: response.data
      })
    }),

    // Request OTP
    requestOTP: builder.mutation<OTPResponse, OTPRequest>({
      query: (data) => ({
        url: 'v1/auth/request-otp',
        method: 'POST',
        body: {
          email: data.email
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      transformErrorResponse: (response): ErrorResponse => ({
        status: response.status,
        message: (response.data as any)?.message || 'Failed to send OTP',
        data: response.data
      })
    }),

    // Verify OTP
    verifyOTP: builder.mutation<AuthResponse, OTPVerifyRequest>({
      query: (data) => ({
        url: 'v1/auth/verify-otp',
        method: 'POST',
        body: {
          email: data.email,
          code: data.code
        },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }),
      transformErrorResponse: (response): ErrorResponse => ({
        status: response.status,
        message: (response.data as any)?.message || 'OTP verification failed',
        data: response.data
      }),
      invalidatesTags: ['Auth']
    }),

  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useUpdateProfileMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useRefreshTokenMutation,
  useRequestOTPMutation,
  useVerifyOTPMutation,
} = authApi;