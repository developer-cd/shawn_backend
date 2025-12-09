import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface EmailSentScreenProps {
  navigation: any;
  route: any;
}

const EmailSentScreen: React.FC<EmailSentScreenProps> = ({ navigation, route }) => {
  const email = route.params?.email || 'test@gmail.com';

  return (
    <View style={styles.container}>
      {/* Content Card */}
      <View style={styles.contentCard}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Icon name="check" size={hp(4)} color={AppColors.GreenSuccess} />
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Check Your Email</Text>

        {/* Message */}
        <Text style={styles.messageText}>
          We've sent password reset instructions to{' '}
          <Text style={styles.emailText}>{email}</Text>
        </Text>

        {/* Back to Login Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('login')}
        >
          <Text style={styles.backButtonText}>Back to Login</Text>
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
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: hp(3),
  },
  iconCircle: {
    width: hp(10),
    height: hp(10),
    borderRadius: hp(5),
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: hp(3),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(2),
    textAlign: 'center',
  },
  messageText: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
    textAlign: 'center',
    lineHeight: hp(2.8),
    marginBottom: hp(3),
  },
  emailText: {
    color: AppColors.Black,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
    height: hp(7),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
});

export default EmailSentScreen;
