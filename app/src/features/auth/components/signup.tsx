import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform, ScrollView, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import AppInput from '../../../components/app-input';
import AppButton from '../../../components/app-button';
import { hp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';
import GlobalIcon from '../../../config/app-icons';
import { useSignupMutation } from '../api/authApi';
import { setCredentials, setRole, setUser } from '../slices/authSlice';
import type { SignupRequest } from '../types/authTypes';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SignupScreenProps {
  onLoginPress: () => void;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  organizationName: string;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ onLoginPress }) => {
  const dispatch = useDispatch();
  const [signupMutation, { isLoading }] = useSignupMutation();
  const { control, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      organizationName: ''
    }
  });

  const password = watch('password');

  const onSubmit = async (data: FormData) => {
    try {
      const signupData: SignupRequest = {
        user: {
          name: data.name,
          email: data.email,
          password: data.password
        },
        organization: {
          name: data.organizationName
        }
      };

      const result = await signupMutation(signupData).unwrap();
      console.log('Signup Result ====>>>>>',result)

      if (result?.token && result?.user) {
        // Store user data and token
        dispatch(setUser({ user: result.user }));
        dispatch(setRole(result.user.role));
        await AsyncStorage.setItem('auth_token', result.token);
        dispatch(setCredentials({ token: result.token }));

        Toast.show('Registration successful!', Toast.SHORT);
      } else {
        Toast.show('Registration failed', Toast.SHORT);
      }
    } catch (error: any) {
      console.log('Signup error:', error);
      Toast.show(error?.message || 'Registration failed', Toast.SHORT);
    }
  };

  return (
    <LinearGradient
      colors={['#0A0E13', '#1A2332', '#0F1419', '#1A2332']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0A0E13" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Enhanced Decorative Elements */}
        <View style={styles.decorativeCircle1} />
        <View style={styles.decorativeCircle2} />
        <View style={styles.decorativeCircle3} />

        {/* Top Accent Line */}
        <LinearGradient
          colors={['transparent', '#3B6CB7', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topAccentLine}
        />

        {/* Enhanced Logo Section */}
        <View style={styles.logoBox}>
          <View style={styles.logoOuterGlow}>
            <View style={styles.logoCircle}>
              <LinearGradient
                colors={['#4A7BC8', '#3B6CB7']}
                style={styles.logoGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <GlobalIcon library="Feather" name="activity" size={44} color="#FFFFFF" />
              </LinearGradient>
            </View>
          </View>
          <Text style={styles.appName}>
            Carpi<Text style={styles.appNameBold}>ra</Text>
          </Text>
          <View style={styles.taglineContainer}>
            <View style={styles.taglineDot} />
            <Text style={styles.tagline}>Seize the Moment</Text>
            <View style={styles.taglineDot} />
          </View>
        </View>

        {/* Enhanced Heading */}
        <View style={styles.headingBox}>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subheading}>Sign up to start tracking your time</Text>
        </View>

        {/* Enhanced Form Container */}
        <View style={styles.formContainer}>
          {/* Name Input */}
          <Controller
            control={control}
            name="name"
            rules={{
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View style={styles.inputWrapper}>
                <AppInput
                  label="Full Name"
                  placeholder="Enter your full name"
                  onChangeText={onChange}
                  value={value}
                  inputContainer={{
                    backgroundColor: 'rgba(26, 35, 50, 0.8)',
                    height: hp(6),
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: 'rgba(59, 108, 183, 0.25)',
                  }}
                  style={styles.inputContainer}
                  inputStyle={{
                    height: hp(10),
                    color: AppColors.White,
                    fontSize: 16,
                    paddingLeft: 8,
                  }}
                  optional={false}
                  error={errors.name?.message}
                  labelSty={{ bottom: hp(2), fontSize: 14, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)' }}
                  inputLeftElement={
                    <View style={styles.iconContainer}>
                      <GlobalIcon library="Feather" name="user" size={22} color="#4A7BC8" />
                    </View>
                  }
                />
              </View>
            )}
          />

          {/* Email Input */}
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Enter a valid email address'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View style={styles.inputWrapper}>
                <AppInput
                  label="Email Address"
                  placeholder="Enter your email"
                  onChangeText={onChange}
                  value={value}
                  inputContainer={{
                    backgroundColor: 'rgba(26, 35, 50, 0.8)',
                    height: hp(6),
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: 'rgba(59, 108, 183, 0.25)',
                  }}
                  style={styles.inputContainer}
                  inputStyle={{
                    height: hp(10),
                    color: AppColors.White,
                    fontSize: 16,
                    paddingLeft: 8,
                  }}
                  optional={false}
                  error={errors.email?.message}
                  labelSty={{ bottom: hp(2), fontSize: 14, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)' }}
                  inputLeftElement={
                    <View style={styles.iconContainer}>
                      <GlobalIcon library="Feather" name="mail" size={22} color="#4A7BC8" />
                    </View>
                  }
                  keyboardType="email-address"
                />
              </View>
            )}
          />

          {/* Organization Name Input */}
          <Controller
            control={control}
            name="organizationName"
            rules={{
              required: 'Organization name is required',
              minLength: {
                value: 2,
                message: 'Organization name must be at least 2 characters'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View style={styles.inputWrapper}>
                <AppInput
                  label="Organization Name"
                  placeholder="Enter your organization name"
                  onChangeText={onChange}
                  value={value}
                  inputContainer={{
                    backgroundColor: 'rgba(26, 35, 50, 0.8)',
                    height: hp(6),
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: 'rgba(59, 108, 183, 0.25)',
                  }}
                  style={styles.inputContainer}
                  inputStyle={{
                    height: hp(10),
                    color: AppColors.White,
                    fontSize: 16,
                    paddingLeft: 8,
                  }}
                  optional={false}
                  error={errors.organizationName?.message}
                  labelSty={{ bottom: hp(2), fontSize: 14, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)' }}
                  inputLeftElement={
                    <View style={styles.iconContainer}>
                      <GlobalIcon library="Feather" name="briefcase" size={22} color="#4A7BC8" />
                    </View>
                  }
                />
              </View>
            )}
          />

          {/* Password Input */}
          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
              }
            }}
            render={({ field: { onChange, value } }) => (
              <View style={styles.inputWrapper}>
                <AppInput
                  label="Password"
                  placeholder="Enter your password"
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry
                  inputContainer={{
                    backgroundColor: 'rgba(26, 35, 50, 0.8)',
                    height: hp(6),
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: 'rgba(59, 108, 183, 0.25)',
                  }}
                  style={styles.inputContainer}
                  inputStyle={{
                    height: hp(10),
                    color: AppColors.White,
                    fontSize: 16,
                    paddingLeft: 8,
                  }}
                  optional={false}
                  error={errors.password?.message}
                  labelSty={{ bottom: hp(2), fontSize: 14, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)' }}
                  inputLeftElement={
                    <View style={styles.iconContainer}>
                      <GlobalIcon library="Feather" name="lock" size={22} color="#4A7BC8" />
                    </View>
                  }
                  type="password"
                  showPasswordIcon={true}
                />
              </View>
            )}
          />

          {/* Confirm Password Input */}
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: 'Please confirm your password',
              validate: value => value === password || 'Passwords do not match'
            }}
            render={({ field: { onChange, value } }) => (
              <View style={styles.inputWrapper}>
                <AppInput
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry
                  inputContainer={{
                    backgroundColor: 'rgba(26, 35, 50, 0.8)',
                    height: hp(6),
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: 'rgba(59, 108, 183, 0.25)',
                  }}
                  style={styles.inputContainer}
                  inputStyle={{
                    height: hp(10),
                    color: AppColors.White,
                    fontSize: 16,
                    paddingLeft: 8,
                  }}
                  optional={false}
                  error={errors.confirmPassword?.message}
                  labelSty={{ bottom: hp(2), fontSize: 14, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)' }}
                  inputLeftElement={
                    <View style={styles.iconContainer}>
                      <GlobalIcon library="Feather" name="lock" size={22} color="#4A7BC8" />
                    </View>
                  }
                  type="password"
                  showPasswordIcon={true}
                />
              </View>
            )}
          />

          {/* Enhanced Signup Button */}
          <View style={styles.buttonWrapper}>
            <View style={styles.buttonGlow} />
            <LinearGradient
              colors={['#5A8DD8', '#4A7BC8', '#3B6CB7']}
              style={styles.signupButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <AppButton
                title="Create Account"
                size="large"
                onPress={handleSubmit(onSubmit)}
                textStyle={styles.signupButtonText}
                style={styles.signupButtonInner}
                loading={isLoading}
              />
            </LinearGradient>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Login Section */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <Pressable onPress={onLoginPress}>
              <Text style={styles.loginLink}>Sign In</Text>
            </Pressable>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 40,
  },
  // Enhanced Decorative Elements
  topAccentLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    opacity: 0.6,
  },
  decorativeCircle1: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(59, 108, 183, 0.08)',
    top: -100,
    right: -80,
  },
  decorativeCircle2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(74, 123, 200, 0.06)',
    top: 120,
    left: -50,
  },
  decorativeCircle3: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(90, 141, 216, 0.05)',
    bottom: 150,
    right: -30,
  },
  // Enhanced Logo Section
  logoBox: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 36,
  },
  logoOuterGlow: {
    padding: 4,
    borderRadius: 50,
    backgroundColor: 'rgba(59, 108, 183, 0.1)',
    marginBottom: 18,
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    overflow: 'hidden',
    borderWidth: 2.5,
    borderColor: 'rgba(74, 123, 200, 0.4)',
    elevation: 12,
    shadowColor: '#3B6CB7',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '300',
    letterSpacing: 3,
    marginBottom: 8,
  },
  appNameBold: {
    color: '#5A8DD8',
    fontWeight: '700',
  },
  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  tagline: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 1.5,
    marginHorizontal: 8,
    fontStyle: 'italic',
  },
  taglineDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(90, 141, 216, 0.6)',
  },
  // Heading Section
  headingBox: {
    alignItems: 'center',
    marginBottom: 36,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
    letterSpacing: 0.8,
  },
  subheading: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  // Form Section
  formContainer: {
    width: '100%',
  },
  inputWrapper: {
    marginBottom: 12,
  },
  inputContainer: {
    marginTop: 20,
  },
  iconContainer: {
    marginLeft: 10,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: 'rgba(59, 108, 183, 0.2)',
  },
  // Enhanced Button Section
  buttonWrapper: {
    marginTop: 28,
    position: 'relative',
  },
  buttonGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 26,
    backgroundColor: 'rgba(74, 123, 200, 0.15)',
    opacity: 0.8,
  },
  signupButton: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#4A7BC8',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.45,
    shadowRadius: 12,
  },
  signupButtonInner: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 58,
  },
  signupButtonText: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#FFFFFF',
  },
  // Divider Section
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 28,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  dividerText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    fontWeight: '500',
    marginHorizontal: 16,
    letterSpacing: 0.5,
  },
  // Login Section
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  loginText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  loginLink: {
    color: '#5A8DD8',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bottomSpacer: {
    height: 30,
  },
});

export default SignupScreen;
