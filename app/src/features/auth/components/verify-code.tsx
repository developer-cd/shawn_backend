import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Pressable } from 'react-native';
import AuthHeader from '../../../components/auth-header';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface VerifyCodeScreenProps {
  navigation: any;
  route: any;
}

const VerifyCodeScreen: React.FC<VerifyCodeScreenProps> = ({ navigation, route }) => {
  const contact = route.params?.contact || 'pk';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleCodeChange = (text: string, index: number) => {
    // Only allow numbers
    if (text && !/^\d+$/.test(text)) return;

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const verificationCode = code.join('');
    if (verificationCode.length === 6) {
      console.log('Verify code:', verificationCode);
      // Handle verification logic here
      // navigation.navigate('nextScreen');
    }
  };

  const handleResend = () => {
    console.log('Resend code');
    // Handle resend logic here
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <AuthHeader title="Verify Code" onBackPress={() => navigation.goBack()} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.messageText}>
          We've sent a verification code to{'\n'}
          <Text style={styles.contactText}>{contact}</Text>
        </Text>

        <Text style={styles.label}>Enter 6-digit code</Text>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.otpInput,
                digit !== '' && styles.otpInputFilled,
              ]}
              value={digit}
              onChangeText={(text) => handleCodeChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          style={[
            styles.verifyButton,
            code.join('').length !== 6 && styles.verifyButtonDisabled,
          ]}
          onPress={handleVerify}
          disabled={code.join('').length !== 6}
        >
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>

        {/* Resend Link */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code? </Text>
          <Pressable onPress={handleResend}>
            <Text style={styles.resendLink}>Resend</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.White,
  },
  content: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: hp(4),
  },
  messageText: {
    fontSize: hp(2.2),
    color: AppColors.TextGray,
    marginBottom: hp(4),
    fontWeight: '400',
    lineHeight: hp(3.2),
  },
  contactText: {
    fontWeight: '600',
    color: AppColors.Black,
  },
  label: {
    fontSize: hp(2),
    color: AppColors.TextDark,
    marginBottom: hp(2),
    fontWeight: '500',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(4),
    paddingHorizontal: wp(2),
  },
  otpInput: {
    width: wp(12),
    height: hp(7),
    backgroundColor: AppColors.BackgroundGray,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: hp(2.8),
    fontWeight: '600',
    color: AppColors.Black,
  },
  otpInputFilled: {
    backgroundColor: AppColors.BackgroundGray,
    borderWidth: 1,
    borderColor: AppColors.PinkPrimary,
  },
  verifyButton: {
    backgroundColor: AppColors.PinkLight,
    borderRadius: 12,
    height: hp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(3),
  },
  verifyButtonDisabled: {
    backgroundColor: AppColors.PinkLightest,
    opacity: 0.6,
  },
  verifyButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
  },
  resendLink: {
    fontSize: hp(1.9),
    color: AppColors.PinkPrimary,
    fontWeight: '600',
  },
});

export default VerifyCodeScreen;
