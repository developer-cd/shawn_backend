// RootNavigator.js
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import AuthStack from './AuthStack';
import UserStack from './UserStack';
import type { RootState } from '../services/store'; 
// import { registerNotificationHandlers } from '../../notificationHandlers';
// import { navigationRef } from '../../NavigationService';


const RootNavigator = () => {
  const { token } = useSelector((state: RootState) => state.auth);
  console.log('token:----->>>', token);
     useEffect(() => {
    // registerNotificationHandlers();
  }, []);

  return (
    <NavigationContainer
    // ref={navigationRef}
    >
      {token ? <UserStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;