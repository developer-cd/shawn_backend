// ... existing code ...
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from './api/baseApi'; 
import type { TypedUseSelectorHook } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'; 

import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { authReducer } from '../features/auth/slices/authSlice';
// import { networkReducer } from '../features/network/slices/networkSlice';
// import ticketReducer from '../features/ticket/slice/ticketSlice';
// import { jobReducer } from '../features/jobs/slice/jobSlice';
// import assetsSlice from '../features/myAssets/state/assetsSlice';
// import { billingApi } from '../features/billing/api/billingApi';
// import driverScreenReducer from '../features/driver/slices/driverScreenSlice';
// console.log('AsyncStorage:', AsyncStorage);

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth','job','driverScreen'],
  blacklist: [baseApi.reducerPath],
  timeout: 0,
  debug: __DEV__,
};

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  // network: networkReducer,
  // ticket: ticketReducer,
  // job: jobReducer,
  // assets: assetsSlice,
  // driverScreen: driverScreenReducer,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
    }}).concat(baseApi.middleware),
  // devTools: process.env.NODE_ENV !== 'production', 
});
 

setupListeners(store.dispatch); 

export const persistor = persistStore(store);
 

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;