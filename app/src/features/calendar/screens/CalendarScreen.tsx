import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';

const CalendarScreen = ({ navigation }: any) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 11, 1)); // December 2025
  const [selectedDates, setSelectedDates] = useState<Set<number>>(new Set([17]));

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDatePress = (day: number) => {
    // Navigate to date details screen
    navigation.navigate('DateDetails', {
      date: day,
      month: currentMonth.getMonth(),
      year: currentMonth.getFullYear()
    });
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = selectedDates.has(day);
      days.push(
        <TouchableOpacity
          key={day}
          style={[styles.dayCell, isSelected && styles.selectedDay]}
          onPress={() => handleDatePress(day)}
        >
          <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>{day}</Text>
        </TouchableOpacity>
      );
    }

    return days;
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
            <Text style={styles.headerTitle}>My Availability</Text>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => navigation.navigate('AvailabilitySettings')}
            >
              <MaterialIcons name="settings" size={hp(3.2)} color={AppColors.White} />
            </TouchableOpacity>
          </View>

          <View style={styles.monthNavigator}>
            <TouchableOpacity onPress={handlePreviousMonth} style={styles.navButton}>
              <Icon name="chevron-left" size={hp(3)} color={AppColors.White} />
            </TouchableOpacity>
            <Text style={styles.monthText}>
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </Text>
            <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
              <Icon name="chevron-right" size={hp(3)} color={AppColors.White} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Calendar Card */}
          <View style={styles.calendarCard}>
            {/* Days of Week Header */}
            <View style={styles.daysOfWeekContainer}>
              {daysOfWeek.map((day, index) => (
                <View key={index} style={styles.dayOfWeekCell}>
                  <Text style={styles.dayOfWeekText}>{day}</Text>
                </View>
              ))}
            </View>

            {/* Calendar Grid */}
            <View style={styles.calendarGrid}>
              {renderCalendar()}
            </View>
          </View>

          {/* Legend */}
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendBox, styles.freeBox]} />
              <Text style={styles.legendText}>Free</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendBox, styles.notSetBox]} />
              <Text style={styles.legendText}>Not set</Text>
            </View>
          </View>
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2.5),
  },
  headerTitle: {
    fontSize: hp(3.2),
    fontWeight: '700',
    color: AppColors.White,
  },
  settingsButton: {
    width: hp(5),
    height: hp(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthNavigator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    width: hp(5),
    height: hp(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthText: {
    fontSize: hp(2.8),
    fontWeight: '600',
    color: AppColors.White,
  },
  content: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: hp(3),
  },
  calendarCard: {
    backgroundColor: AppColors.White,
    borderRadius: 20,
    padding: wp(4),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  daysOfWeekContainer: {
    flexDirection: 'row',
    marginBottom: hp(2),
  },
  dayOfWeekCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: hp(1),
  },
  dayOfWeekText: {
    fontSize: hp(1.8),
    fontWeight: '600',
    color: AppColors.TextGray,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  selectedDay: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
  },
  dayText: {
    fontSize: hp(2),
    fontWeight: '500',
    color: AppColors.Black,
  },
  selectedDayText: {
    color: AppColors.White,
    fontWeight: '600',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(3),
    gap: wp(6),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendBox: {
    width: hp(3),
    height: hp(3),
    borderRadius: 6,
    marginRight: wp(2),
  },
  freeBox: {
    backgroundColor: AppColors.GradientBlue,
  },
  notSetBox: {
    backgroundColor: AppColors.GrayLight,
  },
  legendText: {
    fontSize: hp(1.9),
    fontWeight: '500',
    color: AppColors.Black,
  },
});

export default CalendarScreen;
