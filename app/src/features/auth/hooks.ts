import { useAppDispatch, useAppSelector } from "../../services/store";
import { LoginRequest } from "./types/authTypes";
import { useLoginMutation, useLogoutMutation } from "./api/authApi";
import { logout } from "./slices/authSlice";
import { persistor } from "../../services/store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setResumeJobDetails } from "../jobs/slice/jobSlice";
import { baseApi } from "../../services/api/baseApi";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth);
  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();

  const login = async (credentials: LoginRequest) => {
    try {
      const result = await loginMutation(credentials).unwrap();
      // await StorageService.setToken(result.token);
      // dispatch(setCredentials(result));
    } catch (error) {
      // await StorageService.clearToken();
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      // Call the logout API endpoint
      // const result = await  logoutMutation().unwrap(); // after add token remove this comment
      // console.log('result',result);
      // console.log('=======>>>');
      // Clear all persisted data
      await persistor.purge();
      
      // Clear AsyncStorage directly to ensure everything is removed
      await AsyncStorage.clear();
      dispatch(setResumeJobDetails(null))
      // Dispatch logout action to clear Redux state
      // console.log('=======');
      dispatch(logout());
      dispatch(baseApi.util.resetApiState());
    } catch (error) {
      console.error('Logout error:', error);
      // Even if the API call fails, we still want to clear local data
      await persistor.purge();
      await AsyncStorage.clear();
      dispatch(logout());
      dispatch(setResumeJobDetails(null))
    }
  };

  return { 
    isAuthenticated: !!token,
    login,
    logout: handleLogout,
  };
};