import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppColors } from '../config/app-colors';
import GlobalIcon from '../config/app-icons';
import { hp, wp } from '../utils/constants';
import { AppFonts } from '../config/app-fonts';
import { useAppSelector } from '../services/store';
import { useGetNotificationsQuery, useGetProfileQuery } from '../features/profile/api/profileApi';

interface IProps {
  headerTitle?: string;
  showBackIcon?: boolean;
  showRight?: boolean;
  onPressRight?: (() => void) | undefined;
  onBack?: boolean;
  onBackPress?: (() => void) | any;
}

const AppHomeHeader: React.FC<IProps> = ({
  headerTitle,
  showBackIcon,
  showRight,
  onPressRight,
  onBack,
  onBackPress,
}) => {
  const navigation: any = useNavigation();
  const { data } = useGetNotificationsQuery();
  const unreadCount = data?.data?.unread_count || 0;
  const { data: profileData } = useGetProfileQuery();
  const profileImage = profileData?.data?.user?.userdetail?.image_path;
  // console.log('profileImage',profileData.data?.user?.userdetail?.image_path)
  // Placeholder: replace with your actual unread notification logic
  const hasUnreadNotifications = true;
    // console.log('user==>>>>>>>>>>.',user)
    // console.log('user==>>>>>>>>>>.',user?.user?.userdetail?.image_path)

  return (
    <LinearGradient
      colors={['#254980', '#1C3150','#254A82']} // Gradient colors (blue to light blue)
      start={{ x: 0, y: 0 }} // Gradient start point (top-left)
      end={{ x: 1, y: 0 }} // Gradient end point (top-right)
      style={styles.gradientContainer}
    >
      <SafeAreaView style={styles.container}>
        <View style={{ flexDirection: 'row' }}> 
          <Pressable style={styles.leftIcon} onPress={()=>{ navigation.navigate('notifications') }}>
            <GlobalIcon
              color={AppColors.White} // Change icon color to white
              size={hp(4)}
              name={'notifications'}
              library={'MaterialIcons'}
            />
            {unreadCount > 0 && (
              <View style={styles.redDot} />
            )}
          </Pressable>
        </View>
        <TouchableOpacity style={styles.heading}>
          <Text style={styles.headerText}>{headerTitle}</Text>
        </TouchableOpacity>
        <Pressable onPress={onPressRight} style={styles.rightIcon}>
          {!profileImage ? (
            <Image
              source={require('../assets/Images/bg.png')}
              style={styles.profileImage}
            />
          ) : (
            <Image
              source={{ uri: profileImage }}
              style={styles.profileImage}
            />
          )}
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: 'transparent', // Make background transparent
    // width: '100%',
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingVertical: hp(2),
    marginHorizontal:wp(4),
    height:hp(10), 
    paddingTop:hp(3),
    alignItems:'center',  
  },
  leftIcon: {
    // width: '10%'
    position: 'relative', // Ensure children can be absolutely positioned
  },
  heading: {
    // paddingLeft: wp(5)
  },
  rightIcon: {
    // paddingRight: wp(5)
  },
  headerText: {
    fontSize: hp(3),
    color: AppColors.White, 
    fontFamily:AppFonts.OutfitSemiBold
  },
  dateText: {
    fontSize: hp(2),
    color: AppColors.White, // Change text color to white
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 60,
    borderWidth: 1,
    borderColor:  AppColors.PrimaryBlack,
  },
  redDot: {
    position: 'absolute',
    top: 2,
    right: 5,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'red',
    zIndex: 1,
  },
});

export default AppHomeHeader;