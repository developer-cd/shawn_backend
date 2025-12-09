import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import AppInput from '../../../components/app-input';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface ForgotPasswordScreenProps {
  navigation: any;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleSendResetLink = () => {
    // Validate email
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Navigate to email sent screen
    navigation.navigate('emailSent', { email });
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-left" size={hp(2.5)} color={AppColors.Black} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Content Card */}
      <View style={styles.contentCard}>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          Enter your email and we'll send you reset instructions
        </Text>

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

        {/* Send Reset Link Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSendResetLink}>
          <Text style={styles.sendButtonText}>Send Reset Link</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
  },
  backButton: {
    position: 'absolute',
    top: hp(5),
    left: wp(5),
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: hp(2),
    color: AppColors.Black,
    marginLeft: wp(2),
    fontWeight: '500',
  },
  contentCard: {
    backgroundColor: AppColors.White,
    borderRadius: 20,
    padding: wp(8),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.Black,
    textAlign: 'center',
    marginBottom: hp(1.5),
  },
  subtitle: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
    textAlign: 'center',
    lineHeight: hp(2.8),
    marginBottom: hp(3),
  },
  appInputStyle: {
    marginBottom: hp(1),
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
  sendButton: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
    height: hp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
  },
  sendButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
});

export default ForgotPasswordScreen;
