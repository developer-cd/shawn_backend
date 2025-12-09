import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import AppInput from '../../../components/app-input';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface SignupScreenProps {
  navigation: any;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateAccount = async () => {
    // Validate inputs
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Validate password match
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // Validate password strength
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    // Here you would call your signup API
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully!');
      navigation.navigate('login');
    }, 1500);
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
          <Icon name="calendar" size={hp(4)} color={AppColors.White} />
        </LinearGradient>
      </View>

      {/* Title Section */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join FreeTime today</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* Full Name Input */}
        <AppInput
          label="Full Name"
          placeholder="John Doe"
          value={fullName}
          onChangeText={setFullName}
          inputLeftElement={
            <Icon name="user-o" size={hp(2.5)} color={AppColors.Gray} />
          }
          style={styles.appInputStyle}
          labelSty={styles.labelStyle}
          inputContainer={styles.inputBox}
          inputStyle={styles.inputText}
        />

        {/* Email Input */}
        <AppInput
          label="Email"
          placeholder="your@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          inputLeftElement={
            <Icon name="envelope-o" size={hp(2.5)} color={AppColors.Gray} />
          }
          style={styles.appInputStyle}
          labelSty={styles.labelStyle}
          inputContainer={styles.inputBox}
          inputStyle={styles.inputText}
        />

        {/* Password Input */}
        <AppInput
          label="Password"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          type="password"
          showPasswordIcon={true}
          inputLeftElement={
            <Icon name="lock" size={hp(3)} color={AppColors.Gray} />
          }
          style={styles.appInputStyle}
          labelSty={styles.labelStyle}
          inputContainer={styles.inputBox}
          inputStyle={styles.inputText}
        />

        {/* Confirm Password Input */}
        <AppInput
          label="Confirm Password"
          placeholder="••••••••"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          type="password"
          showPasswordIcon={true}
          inputLeftElement={
            <Icon name="lock" size={hp(3)} color={AppColors.Gray} />
          }
          style={styles.appInputStyle}
          labelSty={styles.labelStyle}
          inputContainer={styles.inputBox}
          inputStyle={styles.inputText}
        />

        {/* Create Account Button */}
        <TouchableOpacity
          onPress={handleCreateAccount}
          disabled={isLoading}
          activeOpacity={0.8}
          style={styles.createAccountButton}
        >
          {isLoading ? (
            <ActivityIndicator color={AppColors.White} size="small" />
          ) : (
            <Text style={styles.createAccountButtonText}>Create Account</Text>
          )}
        </TouchableOpacity>

        {/* Sign In Link */}
        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('login')}>
            <Text style={styles.signInLink}>Sign In</Text>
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
    width: hp(10),
    height: hp(10),
    borderRadius: hp(5),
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
  titleContainer: {
    alignItems: 'center',
    marginBottom: hp(4),
    paddingHorizontal: wp(6),
  },
  title: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(0.5),
  },
  subtitle: {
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
  appInputStyle: {
    marginBottom: hp(0.5),
  },
  labelStyle: {
    fontSize: hp(2),
    fontWeight: '600',
    color: AppColors.Black,
  },
  inputBox: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: wp(4),
    height: hp(7),
    borderWidth: 0,
  },
  inputText: {
    fontSize: hp(2),
    color: AppColors.Black,
  },
  createAccountButton: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
    height: hp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
    marginBottom: hp(3),
  },
  createAccountButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
  },
  signInLink: {
    fontSize: hp(1.9),
    color: AppColors.GradientBlue,
    fontWeight: '600',
  },
});

export default SignupScreen;
