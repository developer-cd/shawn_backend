import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

const SplashScreen = ({ navigation }: any) => {
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Icons animation
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 20,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to started screen after 2.5 seconds
    const timer = setTimeout(() => {
      navigation.replace('started');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.contentContainer}>
        <Animated.View
          style={[
            styles.iconsRow,
            {
              transform: [{ scale: scaleAnim }],
              opacity: fadeAnim,
            },
          ]}
        >
          <Icon name="calendar" size={hp(6)} color={AppColors.White} />
          <Icon name="users" size={hp(6)} color={AppColors.White} style={styles.middleIcon} />
          <Icon name="comment" size={hp(6)} color={AppColors.White} />
        </Animated.View>

        <Text style={styles.title}>FreeTime</Text>
        <Text style={styles.subtitle}>Coordinate. Connect. Celebrate.</Text>
      </View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  middleIcon: {
    marginHorizontal: wp(4),
  },
  title: {
    fontSize: hp(4.5),
    fontWeight: '700',
    color: AppColors.White,
    marginBottom: hp(1.5),
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: hp(2),
    color: AppColors.White,
    fontWeight: '300',
    opacity: 0.95,
  },
});
