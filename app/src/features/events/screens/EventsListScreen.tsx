import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  participants: { name: string; color: string }[];
  participantCount: number;
  messageCount?: number;
  daysUntil: number;
  isHighlighted?: boolean;
}

const EventsListScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingEvents: Event[] = [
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
      daysUntil: 5,
      isHighlighted: false,
    },
    {
      id: 2,
      title: 'Movie Night',
      date: '2024-12-02',
      time: '7:00 PM',
      location: 'AMC Theater',
      participants: [
        { name: 'AC', color: '#5B7DB1' },
        { name: 'MR', color: '#D97341' },
        { name: 'SK', color: '#7B6BA1' },
        { name: 'ES', color: '#6B4E9D' },
      ],
      participantCount: 5,
      messageCount: 12,
      daysUntil: 12,
      extraCount: 1,
      isHighlighted: false,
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
      daysUntil: 3,
      isHighlighted: true,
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
      daysUntil: 7,
      isHighlighted: false,
    },
  ];

  const pastEvents: Event[] = [
    {
      id: 5,
      title: 'Weekend Brunch',
      date: '2024-11-28',
      time: '11:00 AM',
      location: 'The Breakfast Club',
      participants: [
        { name: 'AC', color: '#5B7DB1' },
        { name: 'ME', color: '#D97341' },
      ],
      participantCount: 2,
      daysUntil: 0,
    },
  ];

  const renderEventCard = (event: Event) => (
    <TouchableOpacity
      key={event.id}
      style={[
        styles.eventCard,
        event.isHighlighted && styles.eventCardHighlighted,
      ]}
    >
      {/* Event Title and Days Badge */}
      <View style={styles.eventHeader}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <View style={styles.daysBadge}>
          <Text style={styles.daysBadgeText}>{event.daysUntil}</Text>
        </View>
      </View>

      {/* Date and Time */}
      <Text style={styles.eventDateTime}>
        {event.date} • {event.time}
      </Text>

      {/* Location */}
      <View style={styles.locationRow}>
        <Icon name="location-outline" size={18} color={AppColors.Gray} />
        <Text style={styles.locationText}>{event.location}</Text>
      </View>

      {/* Footer with Participants and Message Icon */}
      <View style={styles.eventFooter}>
        <View style={styles.participantsContainer}>
          {event.participants.map((participant, index) => (
            <View
              key={index}
              style={[
                styles.participantAvatar,
                { backgroundColor: participant.color, marginLeft: index > 0 ? -10 : 0 },
              ]}
            >
              <Text style={styles.participantAvatarText}>{participant.name}</Text>
            </View>
          ))}
          {event.extraCount && (
            <View style={[styles.participantAvatar, { backgroundColor: AppColors.Gray, marginLeft: -10 }]}>
              <Text style={styles.participantAvatarText}>+{event.extraCount}</Text>
            </View>
          )}
        </View>
        {event.messageCount && (
          <TouchableOpacity style={styles.messageButton}>
            <Icon name="chatbubble-outline" size={22} color={AppColors.GradientBlue} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Gradient Header */}
      <LinearGradient
        colors={[AppColors.GradientBlue, AppColors.GradientPurple, AppColors.GradientOrange]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Events</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CreateEvent')}
        >
          <Icon name="add" size={28} color={AppColors.GradientBlue} />
        </TouchableOpacity>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'past' && styles.tabActive]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}>
            Past
          </Text>
        </TouchableOpacity>
      </View>

      {/* Events List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'upcoming'
          ? upcomingEvents.map(renderEventCard)
          : pastEvents.map(renderEventCard)}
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
  },
  headerTitle: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.White,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: AppColors.White,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: wp(4),
    marginTop: hp(2),
    marginBottom: hp(2),
    gap: wp(3),
  },
  tab: {
    flex: 1,
    paddingVertical: hp(1.5),
    borderRadius: 25,
    backgroundColor: AppColors.White,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabActive: {
    backgroundColor: AppColors.White,
    borderColor: 'transparent',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tabText: {
    fontSize: hp(2),
    fontWeight: '600',
    color: AppColors.Gray,
  },
  tabTextActive: {
    color: AppColors.TextDark,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(2),
  },
  eventCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(4),
    marginBottom: hp(2),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  eventCardHighlighted: {
    borderColor: AppColors.GradientBlue,
    borderWidth: 2,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  eventTitle: {
    fontSize: hp(2.5),
    fontWeight: '700',
    color: AppColors.TextDark,
    flex: 1,
  },
  daysBadge: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  daysBadgeText: {
    fontSize: hp(2.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  eventDateTime: {
    fontSize: hp(1.9),
    color: AppColors.Gray,
    marginBottom: hp(1.5),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2),
    gap: 6,
  },
  locationText: {
    fontSize: hp(1.9),
    color: AppColors.Gray,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  participantsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: AppColors.White,
  },
  participantAvatarText: {
    fontSize: hp(1.4),
    fontWeight: '700',
    color: AppColors.White,
  },
  messageButton: {
    padding: 8,
  },
});

export default EventsListScreen;
