import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { hp, wp } from '../utils/constants';
import { AppColors } from '../config/app-colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.9;

interface ProfileCardProps {
  profile: {
    id: string;
    name: string;
    age: number;
    distance: string;
    images: string[];
    verified?: boolean;
  };
  onSeeMoreInfo?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onSeeMoreInfo }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const handleNextImage = () => {
    if (currentImageIndex < profile.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: profile.images[currentImageIndex] }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Image Navigation Zones */}
      <View style={styles.navigationContainer}>
        <Pressable style={styles.navZoneLeft} onPress={handlePrevImage} />
        <Pressable style={styles.navZoneRight} onPress={handleNextImage} />
      </View>

      {/* Dot Indicators */}
      <View style={styles.dotsContainer}>
        {profile.images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentImageIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>

      {/* Gradient Overlay */}
      <View style={styles.gradientOverlay} />

      {/* Profile Info */}
      <View style={styles.infoContainer}>
        <View style={styles.nameRow}>
          <Text style={styles.nameText}>
            {profile.name}, {profile.age}
          </Text>
          {profile.verified && (
            <View style={styles.verifiedBadge}>
              <Icon name="star" size={16} color={AppColors.White} />
            </View>
          )}
        </View>

        <View style={styles.distanceRow}>
          <MaterialCommunityIcons name="map-marker" size={20} color={AppColors.White} />
          <Text style={styles.distanceText}>{profile.distance}</Text>
        </View>

        <TouchableOpacity style={styles.moreInfoButton} onPress={onSeeMoreInfo}>
          <MaterialCommunityIcons name="information-outline" size={20} color={AppColors.White} />
          <Text style={styles.moreInfoText}>See More Info</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: hp(55),
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: AppColors.White,
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  navigationContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  navZoneLeft: {
    flex: 1,
  },
  navZoneRight: {
    flex: 1,
  },
  dotsContainer: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: '20%',
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  dotActive: {
    backgroundColor: AppColors.White,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'transparent',
    backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))',
  },
  infoContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nameText: {
    fontSize: hp(3.5),
    fontWeight: '700',
    color: AppColors.White,
    marginRight: 8,
  },
  verifiedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: AppColors.BlueVerified,
    justifyContent: 'center',
    alignItems: 'center',
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  distanceText: {
    fontSize: hp(2),
    color: AppColors.White,
    marginLeft: 4,
    fontWeight: '500',
  },
  moreInfoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  moreInfoText: {
    fontSize: hp(2),
    color: AppColors.White,
    marginLeft: 8,
    fontWeight: '600',
  },
});

export default ProfileCard;
