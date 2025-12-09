import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode: number;
}

interface RootState {
  auth: {
    token: string | null;
  };
}

// const baseQuery = fetchBaseQuery({
//   baseUrl: 'https://charles.hoisolution.com/public/api/',
//   prepareHeaders: (headers, { getState }) => {
//     const token = (getState() as RootState).auth.token;
//     if (token) {
//       headers.set('Authorization', `Bearer ${token}`);
//     } else {
//       console.log('Unable to get bearer token');
//     }
//     return headers;
//   }
// }) as BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;
 

// export const baseApi = createApi({
//   reducerPath: 'api',
//   baseQuery,
//   tagTypes: ['Auth', 'Home', 'Jobs', 'Tickets', 'Assets', 'Schedule', 'Billing', 'Networks', 'TripInspections', 'NetworkUsers', 'Notifications'],
//   endpoints: () => ({}),
// });



const rawBaseQuery = fetchBaseQuery({
  // baseUrl: 'http://127.0.0.1:8000/api/', 
  // baseUrl: 'http://10.0.2.2:8080/api/',
  baseUrl: 'https://transformative-ricky-respectively.ngrok-free.dev/api/',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    } else {
      console.log('Unable to get bearer token');
    }
    return headers;
  },
});
const baseQueryWithLogging: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  // console.log('🔷 API Request:', args);
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error) {
    console.error('🔺 API Error:', result.error);
  }
  // else {
  //   console.log('✅ API Success:', result.data);
  // }
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithLogging,
  tagTypes: ['Auth', 'Activity', 'Screenshot', 'Team', 'TimeEntry', 'Designation'],
  endpoints: () => ({}),
});