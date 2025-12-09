import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface Notification {
  id: string;
  type: 'friend_request' | 'mutual_free_time' | 'event_invitation' | 'message' | 'event_reminder';
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  iconName: string;
  iconBg: string;
}

const AlertsScreen = ({ navigation }: any) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'friend_request',
      title: 'New Friend Request',
      description: 'Alex Chen sent you a friend request',
      time: '5 min ago',
      isRead: false,
      iconName: 'person-add',
      iconBg: AppColors.OrangePrimary,
    },
    {
      id: '2',
      type: 'mutual_free_time',
      title: 'Mutual Free Time',
      description: 'You and Sarah Kim are both free this evening',
      time: '1 hour ago',
      isRead: false,
      iconName: 'sparkles',
      iconBg: AppColors.OrangePrimary,
    },
    {
      id: '3',
      type: 'event_invitation',
      title: 'Event Invitation',
      description: 'Mike Ross invited you to "Movie Night"',
      time: '2 hours ago',
      isRead: false,
      iconName: 'calendar',
      iconBg: AppColors.GradientBlue,
    },
    {
      id: '4',
      type: 'message',
      title: 'New Message',
      description: 'Emma: "Don\'t forget to bring snacks!"',
      time: '3 hours ago',
      isRead: false,
      iconName: 'chatbubble',
      iconBg: AppColors.GreenSuccess,
    },
    {
      id: '5',
      type: 'event_reminder',
      title: 'Event Reminder',
      description: 'Coffee with Sarah starts in 30 minutes',
      time: '5 hours ago',
      isRead: true,
      iconName: 'calendar',
      iconBg: AppColors.GradientBlue,
    },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const handleAcceptFriend = (id: string) => {
    console.log('Accept friend request:', id);
    markAsRead(id);
  };

  const handleRejectFriend = (id: string) => {
    console.log('Reject friend request:', id);
    markAsRead(id);
  };

  const handleCreateEvent = (id: string) => {
    console.log('Create event:', id);
    markAsRead(id);
    // Navigate to create event screen
  };

  const handleAcceptEvent = (id: string) => {
    console.log('Accept event:', id);
    markAsRead(id);
  };

  const handleDeclineEvent = (id: string) => {
    console.log('Decline event:', id);
    markAsRead(id);
  };

  const handleReply = (id: string) => {
    console.log('Reply to message:', id);
    markAsRead(id);
  };

  const renderNotificationActions = (notification: Notification) => {
    switch (notification.type) {
      case 'friend_request':
        return (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.acceptButton}
              onPress={() => handleAcceptFriend(notification.id)}
            >
              <Icon name="checkmark" size={18} color={AppColors.White} />
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.rejectButton}
              onPress={() => handleRejectFriend(notification.id)}
            >
              <Icon name="close" size={20} color={AppColors.TextDark} />
            </TouchableOpacity>
          </View>
        );

      case 'mutual_free_time':
        return (
          <TouchableOpacity
            style={styles.createEventButton}
            onPress={() => handleCreateEvent(notification.id)}
          >
            <Text style={styles.createEventButtonText}>Create Event</Text>
          </TouchableOpacity>
        );

      case 'event_invitation':
        return (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.acceptButton}
              onPress={() => handleAcceptEvent(notification.id)}
            >
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.declineButton}
              onPress={() => handleDeclineEvent(notification.id)}
            >
              <Text style={styles.declineButtonText}>Decline</Text>
            </TouchableOpacity>
          </View>
        );

      case 'message':
        return (
          <TouchableOpacity
            style={styles.replyButton}
            onPress={() => handleReply(notification.id)}
          >
            <Text style={styles.replyButtonText}>Reply</Text>
          </TouchableOpacity>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Header */}
      <LinearGradient
        colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Notifications 🔔</Text>
        <TouchableOpacity style={styles.markAllButton} onPress={markAllRead}>
          <Text style={styles.markAllText}>Mark all read</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Notifications List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((notification) => (
          <View key={notification.id} style={styles.notificationCard}>
            <View style={styles.notificationHeader}>
              {/* Icon */}
              <View style={[styles.iconContainer, { backgroundColor: notification.iconBg }]}>
                <Icon name={notification.iconName} size={28} color={AppColors.White} />
              </View>

              {/* Content */}
              <View style={styles.notificationContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.notificationTitle}>{notification.title}</Text>
                  {!notification.isRead && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.notificationDescription}>{notification.description}</Text>
                <Text style={styles.notificationTime}>{notification.time}</Text>

                {/* Action Buttons */}
                {renderNotificationActions(notification)}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.AppBackground,
  },
  header: {
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    paddingBottom: hp(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  markAllButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.1),
    borderRadius: 25,
  },
  markAllText: {
    fontSize: hp(1.8),
    color: AppColors.White,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(2),
  },
  notificationCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(4),
    marginBottom: hp(2),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  notificationHeader: {
    flexDirection: 'row',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  notificationContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(0.5),
  },
  notificationTitle: {
    fontSize: hp(2.2),
    fontWeight: '700',
    color: AppColors.TextDark,
    flex: 1,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.GradientBlue,
    marginLeft: wp(2),
  },
  notificationDescription: {
    fontSize: hp(1.8),
    color: AppColors.Gray,
    marginBottom: hp(1),
    lineHeight: hp(2.5),
  },
  notificationTime: {
    fontSize: hp(1.6),
    color: AppColors.GrayLight,
    marginBottom: hp(1.5),
  },
  actionsRow: {
    flexDirection: 'row',
    gap: wp(2),
    marginTop: hp(1),
  },
  acceptButton: {
    backgroundColor: AppColors.GradientBlue,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(5),
    borderRadius: 8,
    gap: 5,
  },
  acceptButtonText: {
    color: AppColors.White,
    fontSize: hp(1.8),
    fontWeight: '600',
  },
  rejectButton: {
    backgroundColor: AppColors.AppBackground,
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createEventButton: {
    backgroundColor: AppColors.OrangePrimary,
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(5),
    borderRadius: 8,
    marginTop: hp(1),
    alignSelf: 'flex-start',
  },
  createEventButtonText: {
    color: AppColors.White,
    fontSize: hp(1.8),
    fontWeight: '600',
  },
  declineButton: {
    backgroundColor: AppColors.AppBackground,
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(5),
    borderRadius: 8,
  },
  declineButtonText: {
    color: AppColors.TextDark,
    fontSize: hp(1.8),
    fontWeight: '600',
  },
  replyButton: {
    backgroundColor: AppColors.AppBackground,
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(5),
    borderRadius: 8,
    marginTop: hp(1),
    alignSelf: 'flex-start',
  },
  replyButtonText: {
    color: AppColors.TextDark,
    fontSize: hp(1.8),
    fontWeight: '600',
  },
});

export default AlertsScreen;
