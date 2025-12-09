import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  Alert,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import LinearGradient from 'react-native-linear-gradient';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../services/store';
import {logout} from '../features/auth/slices/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppColors} from '../config/app-colors';
import GlobalIcon from '../config/app-icons';

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const role = useSelector((state: RootState) => state.auth.role);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('saved_email');
      await AsyncStorage.removeItem('saved_password');
      await AsyncStorage.removeItem('remember_me');
      dispatch(logout());
      setShowLogoutModal(false);
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'Failed to logout. Please try again.');
    }
  };

  const getRoleBadgeColor = () => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return ['#EF4444', '#DC2626'];
      case 'manager':
        return ['#F59E0B', '#D97706'];
      case 'employee':
        return ['#3B82F6', '#2563EB'];
      default:
        return ['#6B7280', '#4B5563'];
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1F2937', '#111827']}
        style={styles.drawerContainer}>
        {/* Header Section */}
        <LinearGradient
          colors={['#4A7BC8', '#5A8DD8']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.headerGradient}>
          <View style={styles.headerContent}>
            {/* Avatar with Gradient Border */}
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#6EE7B7', '#4A7BC8']}
                style={styles.avatarBorder}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}>
                <View style={styles.avatarInner}>
                  <Text style={styles.avatarText}>
                    {user?.name?.charAt(0).toUpperCase() ||
                      user?.email?.charAt(0).toUpperCase() ||
                      'U'}
                  </Text>
                </View>
              </LinearGradient>
            </View>

            {/* User Info */}
            <View style={styles.userInfo}>
              <Text style={styles.userName} numberOfLines={1}>
                {user?.name || 'User'}
              </Text>
              <Text style={styles.userEmail} numberOfLines={1}>
                {user?.email || 'user@example.com'}
              </Text>

              {/* Role Badge */}
              {role && (
                <LinearGradient
                  colors={getRoleBadgeColor()}
                  style={styles.roleBadge}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}>
                  <GlobalIcon library="Feather" name="shield" size={12} color="#FFFFFF" />
                  <Text style={styles.roleText}>{role.toUpperCase()}</Text>
                </LinearGradient>
              )}
            </View>
          </View>

          {/* Decorative Elements */}
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
        </LinearGradient>

        {/* Menu Items */}
        <DrawerContentScrollView
          {...props}
          contentContainerStyle={styles.drawerContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>MAIN MENU</Text>
            <DrawerItemList {...props} />
          </View>

          {/* Additional Actions */}
          <View style={styles.additionalSection}>
            <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>

            <Pressable style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <GlobalIcon library="Feather" name="settings" size={20} color="#93C5FD" />
              </View>
              <Text style={styles.actionText}>Settings</Text>
              <GlobalIcon library="Feather" name="chevron-right" size={16} color="#6B7280" />
            </Pressable>

            <Pressable style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <GlobalIcon library="Feather" name="help-circle" size={20} color="#F59E0B" />
              </View>
              <Text style={styles.actionText}>Help & Support</Text>
              <GlobalIcon library="Feather" name="chevron-right" size={16} color="#6B7280" />
            </Pressable>

            <Pressable style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <GlobalIcon library="Feather" name="info" size={20} color="#A78BFA" />
              </View>
              <Text style={styles.actionText}>About</Text>
              <GlobalIcon library="Feather" name="chevron-right" size={16} color="#6B7280" />
            </Pressable>
          </View>
        </DrawerContentScrollView>

        {/* Footer - Logout Button */}
        <View style={styles.footer}>
          <Pressable
            style={styles.logoutButton}
            onPress={() => setShowLogoutModal(true)}>
            <LinearGradient
              colors={['#EF4444', '#DC2626']}
              style={styles.logoutGradient}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}>
              <GlobalIcon
                library="MaterialIcons"
                name="logout"
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.logoutText}>Logout</Text>
            </LinearGradient>
          </Pressable>

          {/* App Version */}
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </LinearGradient>

      {/* Logout Confirmation Modal */}
      <Modal
        transparent
        visible={showLogoutModal}
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIconContainer}>
              <View style={styles.modalIconCircle}>
                <GlobalIcon
                  library="MaterialIcons"
                  name="logout"
                  size={40}
                  color="#EF4444"
                />
              </View>
            </View>

            <Text style={styles.modalTitle}>Logout Confirmation</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to logout?{'\n'}
              You will need to login again to access your activities.
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowLogoutModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>

              <LinearGradient
                colors={['#EF4444', '#DC2626']}
                style={[styles.modalButton, styles.logoutButtonGradient]}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}>
                <Pressable
                  style={styles.logoutButtonInner}
                  onPress={handleLogout}>
                  <Text style={styles.logoutButtonText}>Logout</Text>
                </Pressable>
              </LinearGradient>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  drawerContainer: {
    flex: 1,
  },
  // Header Section
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatarBorder: {
    width: 74,
    height: 74,
    borderRadius: 37,
    padding: 3,
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    marginBottom: 8,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  roleText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  // Decorative Elements
  decorativeCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  // Menu Section
  drawerContent: {
    paddingTop: 0,
  },
  menuSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  // Additional Actions
  additionalSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(75, 85, 99, 0.3)',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  actionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(107, 114, 128, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionText: {
    flex: 1,
    color: '#D1D5DB',
    fontSize: 15,
    fontWeight: '500',
  },
  // Footer
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(75, 85, 99, 0.3)',
  },
  logoutButton: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 10,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  versionText: {
    color: '#6B7280',
    fontSize: 12,
    textAlign: 'center',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1F2937',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 360,
    borderWidth: 1,
    borderColor: 'rgba(74, 123, 200, 0.3)',
  },
  modalIconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 15,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'rgba(55, 65, 81, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(156, 163, 175, 0.3)',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButtonGradient: {
    overflow: 'hidden',
  },
  logoutButtonInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default CustomDrawerContent;
