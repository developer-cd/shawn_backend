import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';
import EventCard from '../../events/components/EventCard';

const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <View style={styles.innerContainer}>
      {/* Gradient Header */}
      <LinearGradient
        colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>Demo 👋</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DU</Text>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusTitleContainer}>
              <View style={styles.clockIcon}>
                <Icon name="clock-o" size={hp(3)} color={AppColors.GradientBlue} />
              </View>
              <Text style={styles.statusTitle}>Today's Status</Text>
            </View>
            <View style={styles.freeBadge}>
              <Text style={styles.freeBadgeText}>Free</Text>
            </View>
          </View>
          <Text style={styles.availableText}>Available: Evening (6 PM - 11 PM)</Text>
          <TouchableOpacity style={styles.updateButton}>
            <Text style={styles.updateButtonText}>Update Availability</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Match Found Card */}
        <View style={styles.matchCard}>
          <View style={styles.matchIconContainer}>
            <Icon name="calendar-plus-o" size={hp(3.5)} color={AppColors.White} />
          </View>
          <View style={styles.matchContent}>
            <Text style={styles.matchTitle}>✨ Match Found!</Text>
            <Text style={styles.matchDescription}>
              You & Alex are both free this evening
            </Text>
            <TouchableOpacity
              style={styles.createEventButton}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <Text style={styles.createEventButtonText}>Create Event</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, styles.blueIcon]}>
                <Icon name="calendar" size={hp(3)} color={AppColors.White} />
              </View>
              <Text style={styles.actionText}>Mark Free</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <View style={[styles.actionIcon, styles.orangeIcon]}>
                <Icon name="plus" size={hp(3)} color={AppColors.White} />
              </View>
              <Text style={styles.actionText}>New Event</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, styles.darkOrangeIcon]}>
                <Icon name="users" size={hp(3)} color={AppColors.White} />
              </View>
              <Text style={styles.actionText}>Friends</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Friends Available */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Friends Available</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* Friend Cards */}
          <View style={styles.friendCard}>
            <View style={[styles.friendAvatar, styles.gradientAvatar1]}>
              <Text style={styles.friendAvatarText}>AC</Text>
            </View>
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>Alex Chen</Text>
              <Text style={styles.friendStatus}>Free Now</Text>
            </View>
            <View style={styles.nowBadge}>
              <View style={styles.nowDot} />
              <Text style={styles.nowText}>Now</Text>
            </View>
          </View>

          <View style={styles.friendCard}>
            <View style={[styles.friendAvatar, styles.gradientAvatar2]}>
              <Text style={styles.friendAvatarText}>SK</Text>
            </View>
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>Sarah Kim</Text>
              <Text style={styles.friendStatus}>Free 6 PM</Text>
            </View>
            <View style={styles.laterBadge}>
              <View style={styles.laterDot} />
              <Text style={styles.laterText}>Later</Text>
            </View>
          </View>

          <View style={styles.friendCard}>
            <View style={[styles.friendAvatar, styles.gradientAvatar3]}>
              <Text style={styles.friendAvatarText}>MR</Text>
            </View>
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>Mike Ross</Text>
              <Text style={styles.friendStatus}>Free 8 PM</Text>
            </View>
            <View style={styles.laterBadge}>
              <View style={styles.laterDot} />
              <Text style={styles.laterText}>Later</Text>
            </View>
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AllEvents')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* Event Cards */}
          <EventCard
            title="Coffee with Sarah"
            date="Today"
            time="3:00 PM"
            participants={[
              { name: 'SK', color: '#7B6BA1' },
              { name: 'ME', color: '#D97341' },
            ]}
            participantCount={2}
            variant="compact"
            onPress={() => {
              // Navigate to event details
            }}
          />

          <EventCard
            title="Movie Night"
            date="Tomorrow"
            time="7:00 PM"
            participants={[
              { name: 'AC', color: '#5B7DB1' },
              { name: 'ME', color: '#D97341' },
              { name: 'SK', color: '#7B6BA1' },
              { name: 'ES', color: '#D97341' },
            ]}
            participantCount={5}
            variant="compact"
            onPress={() => {
              // Navigate to event details
            }}
          />
        </View>

        <View style={{ height: hp(10) }} />
      </ScrollView>
    </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.AppBackground,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: AppColors.AppBackground,
  },
  header: {
    paddingTop: hp(2),
    paddingHorizontal: wp(5),
    paddingBottom: hp(2.5),
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(3),
  },
  welcomeText: {
    fontSize: hp(2),
    color: AppColors.White,
    opacity: 0.9,
  },
  userName: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.White,
  },
  avatar: {
    width: hp(7),
    height: hp(7),
    borderRadius: hp(3.5),
    backgroundColor: AppColors.White,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: hp(2.5),
    fontWeight: '700',
    color: AppColors.GradientBlue,
  },
  statusCard: {
    backgroundColor: AppColors.White,
    borderRadius: 20,
    padding: wp(5),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  statusTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clockIcon: {
    width: hp(5),
    height: hp(5),
    borderRadius: hp(2.5),
    backgroundColor: AppColors.ClockIconBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  statusTitle: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.Black,
  },
  freeBadge: {
    backgroundColor: AppColors.FreeBadge,
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
    borderRadius: 20,
  },
  freeBadgeText: {
    fontSize: hp(1.6),
    fontWeight: '600',
    color: AppColors.White,
  },
  availableText: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
    marginBottom: hp(2),
  },
  updateButton: {
    backgroundColor: AppColors.AppBackground,
    borderRadius: 12,
    paddingVertical: hp(1.8),
    alignItems: 'center',
  },
  updateButtonText: {
    fontSize: hp(1.9),
    fontWeight: '600',
    color: AppColors.GradientBlue,
  },
  scrollContent: {
    flex: 1,
  },
  matchCard: {
    backgroundColor: AppColors.MatchCardBg,
    borderRadius: 20,
    padding: wp(5),
    marginHorizontal: wp(5),
    marginTop: hp(2),
    flexDirection: 'row',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  matchIconContainer: {
    width: hp(7),
    height: hp(7),
    borderRadius: hp(2),
    backgroundColor: AppColors.OrangePrimary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(4),
  },
  matchContent: {
    flex: 1,
  },
  matchTitle: {
    fontSize: hp(2.2),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(0.5),
  },
  matchDescription: {
    fontSize: hp(1.8),
    color: AppColors.TextGray,
    marginBottom: hp(2),
    lineHeight: hp(2.5),
  },
  createEventButton: {
    backgroundColor: AppColors.OrangePrimary,
    borderRadius: 12,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(6),
    alignSelf: 'flex-start',
  },
  createEventButtonText: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.White,
  },
  section: {
    marginTop: hp(3),
    paddingHorizontal: wp(5),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: '700',
    color: AppColors.Black,
  },
  seeAllText: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.GradientBlue,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
  },
  actionCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(4),
    alignItems: 'center',
    width: wp(27),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: hp(7),
    height: hp(7),
    borderRadius: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  blueIcon: {
    backgroundColor: AppColors.GradientBlue,
  },
  orangeIcon: {
    backgroundColor: AppColors.OrangePrimary,
  },
  darkOrangeIcon: {
    backgroundColor: AppColors.OrangeDark,
  },
  actionText: {
    fontSize: hp(1.7),
    fontWeight: '600',
    color: AppColors.Black,
    textAlign: 'center',
  },
  friendCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  friendAvatar: {
    width: hp(7),
    height: hp(7),
    borderRadius: hp(3.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  gradientAvatar1: {
    backgroundColor: '#5B7DB1',
  },
  gradientAvatar2: {
    backgroundColor: '#7B6BA1',
  },
  gradientAvatar3: {
    backgroundColor: '#8B5B91',
  },
  friendAvatarText: {
    fontSize: hp(2.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: hp(2.1),
    fontWeight: '600',
    color: AppColors.Black,
    marginBottom: hp(0.3),
  },
  friendStatus: {
    fontSize: hp(1.7),
    color: AppColors.TextGray,
  },
  nowBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.FreeBadge,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 16,
  },
  nowDot: {
    width: hp(1),
    height: hp(1),
    borderRadius: hp(0.5),
    backgroundColor: AppColors.White,
    marginRight: wp(1.5),
  },
  nowText: {
    fontSize: hp(1.5),
    fontWeight: '600',
    color: AppColors.White,
  },
  laterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.OrangePrimary,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 16,
  },
  laterDot: {
    width: hp(1),
    height: hp(1),
    borderRadius: hp(0.5),
    backgroundColor: AppColors.White,
    marginRight: wp(1.5),
  },
  laterText: {
    fontSize: hp(1.5),
    fontWeight: '600',
    color: AppColors.White,
  },
});

export default HomeScreen;
