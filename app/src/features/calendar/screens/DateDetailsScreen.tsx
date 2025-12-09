import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface TimeSlot {
  id: string;
  title: string;
  time: string;
  emoji: string;
}

interface Friend {
  id: number;
  name: string;
  initials: string;
  color: string;
  availability: string[];
}

const DateDetailsScreen = ({ navigation }: any) => {
  const [selectedSlot, setSelectedSlot] = useState<string>('afternoon');

  const timeSlots: TimeSlot[] = [
    { id: 'morning', title: 'Morning', time: '8 AM - 12 PM', emoji: '🌅' },
    { id: 'afternoon', title: 'Afternoon', time: '12 PM - 6 PM', emoji: '☀️' },
    { id: 'evening', title: 'Evening', time: '6 PM - 11 PM', emoji: '🌙' },
  ];

  const friends: Friend[] = [
    {
      id: 1,
      name: 'Alex Chen',
      initials: 'AC',
      color: '#5B7DB1',
      availability: ['evening'],
    },
    {
      id: 2,
      name: 'Sarah Kim',
      initials: 'SK',
      color: '#7B6BA1',
      availability: ['afternoon', 'evening'],
    },
  ];

  const handleTimeSlotPress = (slotId: string) => {
    setSelectedSlot(slotId);
  };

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
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="chevron-left" size={hp(3.5)} color={AppColors.White} />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.dayText}>Wednesday</Text>
              <Text style={styles.dateText}>December 17, 2025</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Select Your Free Time Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Your Free Time</Text>

            {timeSlots.map((slot) => {
              const isSelected = selectedSlot === slot.id;
              return (
                <TouchableOpacity
                  key={slot.id}
                  style={[styles.timeSlotCard, isSelected && styles.selectedTimeSlot]}
                  onPress={() => handleTimeSlotPress(slot.id)}
                >
                  <View style={styles.timeSlotLeft}>
                    <Text style={styles.emojiIcon}>{slot.emoji}</Text>
                    <View style={styles.timeSlotInfo}>
                      <Text style={styles.timeSlotTitle}>{slot.title}</Text>
                      <Text style={styles.timeSlotTime}>{slot.time}</Text>
                    </View>
                  </View>
                  {isSelected && (
                    <View style={styles.selectedBadge}>
                      <Text style={styles.selectedBadgeText}>Selected</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Friends Available Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Friends Available</Text>

            {friends.map((friend) => (
              <View key={friend.id} style={styles.friendCard}>
                <View style={[styles.friendAvatar, { backgroundColor: friend.color }]}>
                  <Text style={styles.friendAvatarText}>{friend.initials}</Text>
                </View>
                <View style={styles.friendInfo}>
                  <Text style={styles.friendName}>{friend.name}</Text>
                  <View style={styles.availabilityTags}>
                    {friend.availability.map((time, index) => (
                      <View key={index} style={styles.availabilityTag}>
                        <Text style={styles.availabilityTagText}>{time}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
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
  headerTop: {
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
  headerContent: {
    flex: 1,
    justifyContent: 'center',
  },
  dayText: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  dateText: {
    fontSize: hp(2),
    color: AppColors.White,
    opacity: 0.9,
    marginTop: hp(0.5),
  },
  scrollContent: {
    flex: 1,
  },
  section: {
    paddingHorizontal: wp(5),
    marginTop: hp(3),
  },
  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(2),
  },
  timeSlotCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(4),
    marginBottom: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedTimeSlot: {
    borderColor: AppColors.GradientBlue,
    backgroundColor: '#F0F4FF',
  },
  timeSlotLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emojiIcon: {
    fontSize: hp(4),
    marginRight: wp(3),
  },
  timeSlotInfo: {
    justifyContent: 'center',
  },
  timeSlotTitle: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.Black,
    marginBottom: hp(0.3),
  },
  timeSlotTime: {
    fontSize: hp(1.8),
    color: AppColors.TextGray,
  },
  selectedBadge: {
    backgroundColor: AppColors.GradientBlue,
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  selectedBadgeText: {
    fontSize: hp(1.6),
    fontWeight: '600',
    color: AppColors.White,
  },
  friendCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(4),
    marginBottom: hp(2),
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  friendAvatar: {
    width: hp(7),
    height: hp(7),
    borderRadius: hp(3.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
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
    marginBottom: hp(0.8),
  },
  availabilityTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(2),
  },
  availabilityTag: {
    backgroundColor: AppColors.AppBackground,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    borderRadius: 8,
  },
  availabilityTagText: {
    fontSize: hp(1.6),
    color: AppColors.Black,
    fontWeight: '500',
  },
});

export default DateDetailsScreen;
