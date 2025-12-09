// AuthStack.js
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import SignupScreenSimple from '../features/auth/components/signup-simple';
import LoginScreen from '../features/auth/components/login';
import ForgotPasswordScreen from '../features/auth/components/forgot-password';
import EmailSentScreen from '../features/auth/components/email-sent';
import VerifyCodeScreen from '../features/auth/components/verify-code';
import StartedScreen from '../features/auth/components/started';
import SplashScreen from '../features/auth/components/splash';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="splash">
      <Stack.Screen name="splash" component={SplashScreen} />
      <Stack.Screen name="started">
        {(props) => (
          <StartedScreen
            {...props}
            onLoginPress={() => props.navigation.navigate('login')}
            onSignupPress={() => props.navigation.navigate('signup')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="signup" component={SignupScreenSimple} />
      <Stack.Screen name="verifyCode" component={VerifyCodeScreen} />
      <Stack.Screen name="forgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="emailSent" component={EmailSentScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;