import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../auth/slices/authSlice';
import type { RootState } from '../../../services/store';
import { persistor } from '../../../services/store';

const ProfileScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            // Clear Redux state
            dispatch(logout());
            // Clear persisted state
            await persistor.purge();
          },
        },
      ]
    );
  };

  // Get user initials
  const getInitials = () => {
    if (!user) return 'DU';
    const firstInitial = user.first_name?.charAt(0) || '';
    const lastInitial = user.last_name?.charAt(0) || '';
    return (firstInitial + lastInitial).toUpperCase() || 'DU';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Gradient Header */}
        <LinearGradient
          colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Avatar */}
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials()}</Text>
          </View>

          {/* User Info */}
          <Text style={styles.userName}>{user ? `${user.first_name} ${user.last_name}` : 'Demo User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'ads@g.com'}</Text>

          {/* Edit Profile Button */}
          <TouchableOpacity style={styles.editButton}>
            <Icon name="create-outline" size={20} color={AppColors.White} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: AppColors.OrangePrimary }]}>12</Text>
            <Text style={styles.statLabel}>Events</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: AppColors.OrangePrimary }]}>5</Text>
            <Text style={styles.statLabel}>Free Days</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {/* Manage Friends */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Icon name="people-outline" size={24} color={AppColors.Gray} />
              <Text style={styles.menuText}>Manage Friends</Text>
            </View>
            <View style={styles.menuRight}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>2</Text>
              </View>
              <Icon name="chevron-forward" size={20} color={AppColors.Gray} />
            </View>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Settings */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Icon name="settings-outline" size={24} color={AppColors.Gray} />
              <Text style={styles.menuText}>Settings</Text>
            </View>
            <Icon name="chevron-forward" size={20} color={AppColors.Gray} />
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Logout */}
          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <View style={styles.menuLeft}>
              <Icon name="log-out-outline" size={24} color={AppColors.RedPrimary} />
              <Text style={[styles.menuText, { color: AppColors.RedPrimary }]}>Logout</Text>
            </View>
            <Icon name="chevron-forward" size={20} color={AppColors.RedPrimary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.AppBackground,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: hp(4),
    paddingBottom: hp(6),
    alignItems: 'center',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  avatar: {
    width: wp(30),
    height: wp(30),
    borderRadius: wp(15),
    backgroundColor: AppColors.White,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  avatarText: {
    fontSize: hp(6),
    fontWeight: '600',
    color: AppColors.GradientBlue,
  },
  userName: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.White,
    marginBottom: hp(0.5),
  },
  userEmail: {
    fontSize: hp(2),
    color: AppColors.White,
    opacity: 0.9,
    marginBottom: hp(2),
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(6),
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: AppColors.White,
    backgroundColor: 'transparent',
    gap: 8,
  },
  editButtonText: {
    fontSize: hp(2),
    color: AppColors.White,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
    marginTop: hp(3),
    marginBottom: hp(3),
    gap: wp(3),
  },
  statCard: {
    flex: 1,
    backgroundColor: AppColors.White,
    borderRadius: 16,
    paddingVertical: hp(3),
    alignItems: 'center',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: hp(4),
    fontWeight: '700',
    color: AppColors.GradientBlue,
    marginBottom: hp(0.5),
  },
  statLabel: {
    fontSize: hp(1.8),
    color: AppColors.Gray,
    fontWeight: '500',
  },
  menuContainer: {
    marginHorizontal: wp(4),
    backgroundColor: AppColors.White,
    borderRadius: 16,
    paddingHorizontal: wp(4),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: hp(3),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(2.5),
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuText: {
    fontSize: hp(2),
    color: AppColors.TextDark,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: AppColors.White,
    fontSize: hp(1.6),
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.AppBackground,
  },
});

export default ProfileScreen;
