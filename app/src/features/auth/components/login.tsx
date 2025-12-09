import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppColors } from '../../../config/app-colors';
import { hp, wp } from '../../../utils/constants';
import { setCredentials, setUser } from '../slices/authSlice';
import { useLoginMutation } from '../api/authApi';

interface LoginScreenProps {
  navigation: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('te@g.com');
  const [password, setPassword] = useState('213');
  const [showPassword, setShowPassword] = useState(false);

  const [login, { isLoading }] = useLoginMutation();

  const handleSignIn = async () => {
    // Validate inputs
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      // Dummy login - skip API call
      console.log('Dummy login with:', email);

      // Dummy credentials
      const dummyToken = 'dummy-token-' + Date.now();
      const dummyUser = {
        id: 1,
        email: email.trim().toLowerCase(),
        first_name: 'Demo',
        last_name: 'User',
        phone_no: '1234567890',
        country: 'India',
      };

      // Dispatch credentials to Redux store
      dispatch(setCredentials({
        token: dummyToken,
        refreshToken: 'dummy-refresh-token',
      }));

      // Dispatch user data
      dispatch(setUser(dummyUser));

      console.log('Dummy login successful');

    } catch (error: any) {
      console.error('Login failed:', error);
      Alert.alert('Login Failed', 'Something went wrong. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Header with Gradient Icon */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconCircle}
        >
          <Icon name="calendar" size={hp(5)} color={AppColors.White} />
        </LinearGradient>
      </View>

      {/* Welcome Text */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>Welcome Back 👋</Text>
        <Text style={styles.welcomeSubtitle}>Sign in to continue your journey</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputContainer}>
            <Icon name="envelope-o" size={hp(2.5)} color={AppColors.Gray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor={AppColors.GrayLight}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Icon name="lock" size={hp(3)} color={AppColors.Gray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={AppColors.GrayLight}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Icon name={showPassword ? "eye" : "eye-slash"} size={hp(2.5)} color={AppColors.Gray} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity
          style={styles.forgotPasswordContainer}
          onPress={() => navigation.navigate('forgotPassword')}
        >
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Sign In Button */}
        <TouchableOpacity
          onPress={handleSignIn}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.signInButton}
          >
            {isLoading ? (
              <ActivityIndicator color={AppColors.White} size="small" />
            ) : (
              <Text style={styles.signInButtonText}>Sign In</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Login Buttons */}
        <TouchableOpacity style={styles.socialButton}>
          <MaterialCommunityIcons name="google" size={hp(3)} color="#DB4437" />
          <Text style={styles.socialButtonText}>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Icon name="apple" size={hp(3)} color={AppColors.Black} />
          <Text style={styles.socialButtonText}>Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Icon name="phone" size={hp(3)} color={AppColors.Black} />
          <Text style={styles.socialButtonText}>Phone Number</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('signup')}>
            <Text style={styles.signUpLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: hp(4),
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: hp(6),
    marginBottom: hp(3),
  },
  iconCircle: {
    width: hp(14),
    height: hp(14),
    borderRadius: hp(3),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: hp(4),
    paddingHorizontal: wp(6),
  },
  welcomeTitle: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(1),
  },
  welcomeSubtitle: {
    fontSize: hp(2),
    color: AppColors.TextGray,
    fontWeight: '400',
  },
  formContainer: {
    backgroundColor: AppColors.White,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: wp(6),
    paddingTop: hp(4),
    flex: 1,
  },
  inputGroup: {
    marginBottom: hp(2.5),
  },
  label: {
    fontSize: hp(2),
    fontWeight: '600',
    color: AppColors.Black,
    marginBottom: hp(1),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: wp(4),
    height: hp(7),
  },
  inputIcon: {
    marginRight: wp(3),
  },
  input: {
    flex: 1,
    fontSize: hp(2),
    color: AppColors.Black,
  },
  eyeIcon: {
    padding: wp(2),
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-start',
    marginBottom: hp(3),
  },
  forgotPasswordText: {
    fontSize: hp(1.9),
    color: AppColors.GradientBlue,
    fontWeight: '500',
  },
  signInButton: {
    height: hp(7),
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(3),
  },
  signInButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(3),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: AppColors.GrayLighter,
  },
  dividerText: {
    fontSize: hp(1.8),
    color: AppColors.Gray,
    marginHorizontal: wp(4),
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    height: hp(6.5),
    marginBottom: hp(2),
  },
  socialButtonText: {
    fontSize: hp(2),
    fontWeight: '500',
    color: AppColors.Black,
    marginLeft: wp(3),
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
  },
  signUpText: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
  },
  signUpLink: {
    fontSize: hp(1.9),
    color: AppColors.GradientBlue,
    fontWeight: '600',
  },
});

export default LoginScreen;
