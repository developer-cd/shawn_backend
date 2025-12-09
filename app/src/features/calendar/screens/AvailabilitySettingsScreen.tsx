import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

type VisibilityOption = 'all' | 'close' | 'specific';

interface TimeSlot {
  id: string;
  label: string;
  time: string;
  enabled: boolean;
}

const AvailabilitySettingsScreen = ({ navigation }: any) => {
  const [visibilityOption, setVisibilityOption] = useState<VisibilityOption>('close');
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([
    { id: 'morning', label: 'Morning', time: '8 AM - 12 PM', enabled: false },
    { id: 'afternoon', label: 'Afternoon', time: '12 PM - 6 PM', enabled: false },
    { id: 'evening', label: 'Evening', time: '6 PM - 11 PM', enabled: true },
  ]);

  const handleToggleTimeSlot = (id: string) => {
    setTimeSlots(timeSlots.map(slot =>
      slot.id === id ? { ...slot, enabled: !slot.enabled } : slot
    ));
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
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="chevron-left" size={hp(3.5)} color={AppColors.White} />
            </TouchableOpacity>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.headerTitle}>Availability Settings</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Who can see your availability */}
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Who can see your availability?</Text>

              {/* All Friends */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => setVisibilityOption('all')}
              >
                <View style={styles.optionLeft}>
                  <View style={styles.iconContainer}>
                    <Icon name="users" size={hp(2.8)} color="#BDBDBD" />
                  </View>
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>All Friends</Text>
                    <Text style={styles.optionSubtitle}>Everyone in your friend list</Text>
                  </View>
                </View>
                <View style={[styles.radioButton, visibilityOption === 'all' && styles.radioButtonSelected]}>
                  {visibilityOption === 'all' && <View style={styles.radioButtonInner} />}
                </View>
              </TouchableOpacity>

              {/* Close Friends Only */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => setVisibilityOption('close')}
              >
                <View style={styles.optionLeft}>
                  <View style={styles.iconContainer}>
                    <Icon name="eye" size={hp(2.8)} color="#BDBDBD" />
                  </View>
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>Close Friends Only</Text>
                    <Text style={styles.optionSubtitle}>Limited visibility</Text>
                  </View>
                </View>
                <View style={[styles.radioButton, visibilityOption === 'close' && styles.radioButtonSelected]}>
                  {visibilityOption === 'close' && <View style={styles.radioButtonInner} />}
                </View>
              </TouchableOpacity>

              {/* Specific Friends */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => setVisibilityOption('specific')}
              >
                <View style={styles.optionLeft}>
                  <View style={styles.iconContainer}>
                    <Icon name="user-times" size={hp(2.8)} color="#BDBDBD" />
                  </View>
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>Specific Friends</Text>
                    <Text style={styles.optionSubtitle}>Choose who can see</Text>
                  </View>
                </View>
                <View style={[styles.radioButton, visibilityOption === 'specific' && styles.radioButtonSelected]}>
                  {visibilityOption === 'specific' && <View style={styles.radioButtonInner} />}
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Default Time Slots */}
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Default Time Slots</Text>

              {timeSlots.map((slot, index) => (
                <View
                  key={slot.id}
                  style={[
                    styles.timeSlotRow,
                    index === timeSlots.length - 1 && styles.lastTimeSlotRow
                  ]}
                >
                  <Text style={styles.timeSlotLabel}>
                    {slot.label} ({slot.time})
                  </Text>
                  <Switch
                    value={slot.enabled}
                    onValueChange={() => handleToggleTimeSlot(slot.id)}
                    trackColor={{ false: '#E0E0E0', true: AppColors.Black }}
                    thumbColor={AppColors.White}
                    ios_backgroundColor="#E0E0E0"
                  />
                </View>
              ))}
            </View>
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
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  scrollContent: {
    flex: 1,
  },
  section: {
    paddingHorizontal: wp(5),
    marginTop: hp(3),
  },
  card: {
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
  sectionTitle: {
    fontSize: hp(2.2),
    fontWeight: '700',
    color: AppColors.Black,
    marginBottom: hp(2),
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(2),
    marginBottom: hp(0.5),
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: hp(4),
    height: hp(4),
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: wp(3),
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: hp(2),
    fontWeight: '600',
    color: AppColors.Black,
    marginBottom: hp(0.3),
  },
  optionSubtitle: {
    fontSize: hp(1.7),
    color: AppColors.TextGray,
  },
  radioButton: {
    width: hp(2.8),
    height: hp(2.8),
    borderRadius: hp(1.4),
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.White,
  },
  radioButtonSelected: {
    borderColor: AppColors.Black,
    backgroundColor: AppColors.Black,
  },
  radioButtonInner: {
    width: hp(1.2),
    height: hp(1.2),
    borderRadius: hp(0.6),
    backgroundColor: AppColors.White,
  },
  timeSlotRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(2),
  },
  lastTimeSlotRow: {
    paddingBottom: 0,
  },
  timeSlotLabel: {
    fontSize: hp(2.1),
    fontWeight: '400',
    color: AppColors.Black,
  },
});

export default AvailabilitySettingsScreen;
