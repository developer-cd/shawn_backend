import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';
import EventCard from '../components/EventCard';

const AllEventsScreen = ({ navigation }: any) => {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Coffee with Sarah',
      date: '2024-12-01',
      time: '3:00 PM',
      location: 'Starbucks Downtown',
      participants: [
        { name: 'SK', color: '#7B6BA1' },
        { name: 'ME', color: '#D97341' },
      ],
      participantCount: 2,
      messageCount: 5,
    },
    {
      id: 2,
      title: 'Movie Night',
      date: '2024-12-02',
      time: '7:00 PM',
      location: 'AMC Theater',
      participants: [
        { name: 'AC', color: '#5B7DB1' },
        { name: 'ME', color: '#D97341' },
        { name: 'SK', color: '#7B6BA1' },
        { name: 'ES', color: '#D97341' },
      ],
      participantCount: 5,
      messageCount: 12,
      extraCount: 1,
    },
    {
      id: 3,
      title: 'Gym Session',
      date: '2024-12-03',
      time: '7:00 AM',
      location: 'LA Fitness',
      participants: [
        { name: 'AC', color: '#5B7DB1' },
        { name: 'ME', color: '#D97341' },
      ],
      participantCount: 2,
      messageCount: 3,
    },
    {
      id: 4,
      title: 'Lunch Meetup',
      date: '2024-12-04',
      time: '12:30 PM',
      location: 'Downtown Cafe',
      participants: [
        { name: 'SK', color: '#7B6BA1' },
        { name: 'ME', color: '#D97341' },
        { name: 'AC', color: '#5B7DB1' },
      ],
      participantCount: 3,
      messageCount: 7,
    },
    {
      id: 5,
      title: 'Weekend Brunch',
      date: '2024-12-05',
      time: '11:00 AM',
      location: 'Sunny Side Cafe',
      participants: [
        { name: 'ME', color: '#D97341' },
        { name: 'SK', color: '#7B6BA1' },
      ],
      participantCount: 2,
      messageCount: 4,
    },
  ];

  const pastEvents = [
    {
      id: 6,
      title: 'Brunch',
      date: '2024-11-28',
      time: '11:00 AM',
      location: 'The Breakfast Club',
      participants: [
        { name: 'AC', color: '#5B7DB1' },
        { name: 'ME', color: '#D97341' },
      ],
      participantCount: 2,
      status: 'Ended',
    },
  ];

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
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="chevron-left" size={hp(3.5)} color={AppColors.White} />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>All Events</Text>
              <Text style={styles.headerSubtitle}>5 upcoming • 1 past</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Upcoming Events Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>

            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                participants={event.participants}
                participantCount={event.participantCount}
                messageCount={event.messageCount}
                extraCount={event.extraCount}
                variant="default"
                onPress={() => {
                  // Navigate to event details
                }}
              />
            ))}
          </View>

          {/* Past Events Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past Events</Text>

            {pastEvents.map((event) => (
              <TouchableOpacity key={event.id} style={styles.pastEventCard}>
                {/* Event Header */}
                <View style={styles.eventHeader}>
                  <Text style={styles.pastEventTitle}>{event.title}</Text>
                  <View style={styles.endedBadge}>
                    <Text style={styles.endedBadgeText}>{event.status}</Text>
                  </View>
                </View>

                {/* Date/Time */}
                <View style={styles.eventInfoRow}>
                  <Icon name="calendar" size={hp(2)} color={AppColors.TextGray} />
                  <Text style={styles.pastEventInfoText}>
                    {event.date} • {event.time}
                  </Text>
                </View>

                {/* Location */}
                <View style={styles.eventInfoRow}>
                  <Icon name="map-marker" size={hp(2.2)} color={AppColors.TextGray} />
                  <Text style={styles.pastEventInfoText}>{event.location}</Text>
                </View>

                {/* Participants */}
                <View style={styles.eventFooter}>
                  <View style={styles.participantsContainer}>
                    {event.participants.map((participant, index) => (
                      <View
                        key={index}
                        style={[
                          styles.pastParticipantAvatar,
                          { backgroundColor: participant.color, marginLeft: index > 0 ? -hp(1) : 0 },
                        ]}
                      >
                        <Text style={styles.participantAvatarText}>{participant.name}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={styles.pastParticipantCountContainer}>
                    <Icon name="users" size={hp(1.8)} color={AppColors.TextGray} />
                    <Text style={styles.pastParticipantCountText}>{event.participantCount}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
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
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  backButton: {
    width: hp(5),
    height: hp(5),
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: wp(3),
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  headerSubtitle: {
    fontSize: hp(1.8),
    color: AppColors.White,
    opacity: 0.9,
    marginTop: hp(0.5),
  },
  scrollContent: {
    flex: 1,
  },
  section: {
    marginTop: hp(3),
    paddingHorizontal: wp(5),
  },
  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(2),
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  eventInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  // Past Events Styles
  pastEventCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(5),
    marginBottom: hp(2),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    opacity: 0.85,
  },
  pastEventTitle: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.TextGray,
    flex: 1,
  },
  endedBadge: {
    backgroundColor: AppColors.GrayLight,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  endedBadgeText: {
    fontSize: hp(1.6),
    fontWeight: '600',
    color: AppColors.TextGray,
  },
  pastEventInfoText: {
    fontSize: hp(1.8),
    color: AppColors.TextGray,
    marginLeft: wp(2),
  },
  pastParticipantAvatar: {
    width: hp(4.5),
    height: hp(4.5),
    borderRadius: hp(2.25),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: AppColors.White,
    opacity: 0.7,
  },
  pastParticipantCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.GrayLightest,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  pastParticipantCountText: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.TextGray,
    marginLeft: wp(1),
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(1),
  },
  participantsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantAvatarText: {
    fontSize: hp(1.4),
    fontWeight: '600',
    color: AppColors.White,
  },
});

export default AllEventsScreen;
