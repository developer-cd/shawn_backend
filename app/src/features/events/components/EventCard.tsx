import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

interface Participant {
  name: string;
  color: string;
}

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location?: string;
  participants: Participant[];
  participantCount: number;
  messageCount?: number;
  extraCount?: number;
  onPress?: () => void;
  variant?: 'default' | 'compact';
}

const EventCard: React.FC<EventCardProps> = ({
  title,
  date,
  time,
  location,
  participants,
  participantCount,
  messageCount,
  extraCount,
  onPress,
  variant = 'default',
}) => {
  if (variant === 'compact') {
    // Compact version for HomeScreen
    return (
      <TouchableOpacity style={styles.eventCardCompact} onPress={onPress}>
        <View style={styles.eventContent}>
          <Text style={styles.eventTitle}>{title}</Text>
          <View style={styles.eventTimeContainer}>
            <Icon name="calendar" size={hp(2)} color={AppColors.TextGray} />
            <Text style={styles.eventTime}>
              {date}, {time}
            </Text>
          </View>
        </View>
        <View style={styles.eventParticipants}>
          <Icon name="users" size={hp(2)} color={AppColors.GradientBlue} />
          <Text style={styles.participantCount}>{participantCount}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  // Full version for AllEventsScreen
  return (
    <TouchableOpacity style={styles.eventCard} onPress={onPress}>
      {/* Event Header */}
      <View style={styles.eventHeader}>
        <Text style={styles.eventTitle}>{title}</Text>
        {messageCount !== undefined && (
          <View style={styles.messageBadge}>
            <Icon name="comment" size={hp(1.8)} color={AppColors.White} />
            <Text style={styles.messageBadgeText}>{messageCount}</Text>
          </View>
        )}
      </View>

      {/* Date/Time */}
      <View style={styles.eventInfoRow}>
        <Icon name="calendar" size={hp(2)} color={AppColors.GradientBlue} />
        <Text style={styles.eventInfoText}>
          {date} • {time}
        </Text>
      </View>

      {/* Location */}
      {location && (
        <View style={styles.eventInfoRow}>
          <MaterialIcons name="location-on" size={hp(2.2)} color={AppColors.OrangePrimary} />
          <Text style={styles.eventInfoText}>{location}</Text>
        </View>
      )}

      {/* Participants */}
      <View style={styles.eventFooter}>
        <View style={styles.participantsContainer}>
          {participants.slice(0, 4).map((participant, index) => (
            <View
              key={index}
              style={[
                styles.participantAvatar,
                { backgroundColor: participant.color, marginLeft: index > 0 ? -hp(1) : 0 },
              ]}
            >
              <Text style={styles.participantAvatarText}>{participant.name}</Text>
            </View>
          ))}
          {extraCount && extraCount > 0 && (
            <View
              style={[
                styles.participantAvatar,
                { backgroundColor: AppColors.GrayMedium, marginLeft: -hp(1) },
              ]}
            >
              <Text style={styles.participantAvatarText}>+{extraCount}</Text>
            </View>
          )}
        </View>
        <View style={styles.participantCountContainer}>
          <Icon name="users" size={hp(1.8)} color={AppColors.GradientBlue} />
          <Text style={styles.participantCountText}>{participantCount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Full version styles
  eventCard: {
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(5),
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
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  eventTitle: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.Black,
    flex: 1,
  },
  messageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.OrangePrimary,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  messageBadgeText: {
    fontSize: hp(1.6),
    fontWeight: '600',
    color: AppColors.White,
    marginLeft: wp(1),
  },
  eventInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  eventInfoText: {
    fontSize: hp(1.8),
    color: AppColors.TextGray,
    marginLeft: wp(2),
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
  participantAvatar: {
    width: hp(4.5),
    height: hp(4.5),
    borderRadius: hp(2.25),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: AppColors.White,
  },
  participantAvatarText: {
    fontSize: hp(1.4),
    fontWeight: '600',
    color: AppColors.White,
  },
  participantCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.ClockIconBg,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  participantCountText: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.GradientBlue,
    marginLeft: wp(1),
  },

  // Compact version styles (for HomeScreen)
  eventCardCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: AppColors.White,
    borderRadius: 16,
    padding: wp(5),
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
  eventContent: {
    flex: 1,
  },
  eventTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventTime: {
    fontSize: hp(1.7),
    color: AppColors.TextGray,
    marginLeft: wp(2),
  },
  eventParticipants: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.ClockIconBg,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: 12,
  },
  participantCount: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.GradientBlue,
    marginLeft: wp(1),
  },
});

export default EventCard;
