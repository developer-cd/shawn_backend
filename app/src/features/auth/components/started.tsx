import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface StartedScreenProps {
  onLoginPress: () => void;
  onSignupPress: () => void;
}

const ONBOARDING_DATA = [
  {
    icon: 'calendar',
    title: 'Mark Your Availability',
    description: "Let your friends know when you're free to hang out. Simple, quick, and effortless.",
  },
  {
    icon: 'users',
    title: 'Connect with Friends',
    description: 'See when your friends are available and plan activities together effortlessly.',
  },
  {
    icon: 'comment',
    title: 'Start Conversations',
    description: 'Chat with your friends and coordinate plans in real-time.',
  },
  {
    icon: 'calendar-check-o',
    title: 'Plan Activities',
    description: 'Organize events and celebrations with your friends easily.',
  },
];

const StartedScreen: React.FC<StartedScreenProps> = ({ onLoginPress, onSignupPress }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onSignupPress();
    }
  };

  const handleSkip = () => {
    onLoginPress();
  };

  const currentSlide = ONBOARDING_DATA[currentIndex];

  return (
    <View style={styles.container}>
      {/* Content Container */}
      <View style={styles.contentContainer}>
        {/* Icon Circle with Gradient */}
        <View style={styles.iconWrapper}>
          <LinearGradient
            colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconCircle}
          >
            <Icon name={currentSlide.icon} size={hp(6)} color={AppColors.White} />
          </LinearGradient>
        </View>

        {/* Title */}
        <Text style={styles.title}>{currentSlide.title}</Text>

        {/* Description */}
        <Text style={styles.description}>{currentSlide.description}</Text>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          {ONBOARDING_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        {/* Next Button */}
        <TouchableOpacity onPress={handleNext} activeOpacity={0.8}>
          <LinearGradient
            colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.nextButton}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Skip Button */}
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default StartedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.White,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  iconWrapper: {
    marginBottom: hp(4),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  iconCircle: {
    width: hp(20),
    height: hp(20),
    borderRadius: hp(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.Black,
    textAlign: 'center',
    marginBottom: hp(2),
    letterSpacing: 0.5,
  },
  description: {
    fontSize: hp(2),
    color: AppColors.TextGray,
    textAlign: 'center',
    lineHeight: hp(3),
    paddingHorizontal: wp(4),
  },
  bottomContainer: {
    paddingHorizontal: wp(8),
    paddingBottom: hp(6),
    alignItems: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  dot: {
    marginHorizontal: wp(1.5),
    borderRadius: 4,
  },
  activeDot: {
    width: wp(8),
    height: hp(0.8),
    backgroundColor: AppColors.GradientBlue,
  },
  inactiveDot: {
    width: hp(0.8),
    height: hp(0.8),
    backgroundColor: AppColors.GrayLight,
  },
  nextButton: {
    width: wp(84),
    height: hp(7),
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  nextButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
  skipButton: {
    paddingVertical: hp(1.5),
  },
  skipButtonText: {
    fontSize: hp(2),
    fontWeight: '500',
    color: AppColors.TextGray,
  },
});