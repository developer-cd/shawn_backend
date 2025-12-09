import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { hp, wp } from '../../../utils/constants';
import { AppColors } from '../../../config/app-colors';
import AppInput from '../../../components/app-input';

const CreateEventScreen = ({ navigation }: any) => {
  const [eventName, setEventName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleCreateEvent = () => {
    // Validate and create event
    console.log('Creating event:', { eventName, description, location, date, time });
    navigation.goBack();
  };

  const handleCancel = () => {
    navigation.goBack();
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
              <Text style={styles.headerTitle}>Create Event</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            {/* Event Name */}
            <AppInput
              label="Event Name"
              optional={true}
              placeholder="Coffee meetup, Movie night..."
              value={eventName}
              onChangeText={setEventName}
              inputContainer={styles.inputBox}
              inputStyle={styles.inputText}
              labelSty={styles.labelText}
            />

            {/* Description */}
            <AppInput
              label="Description"
              placeholder="What are you planning?"
              value={description}
              onChangeText={setDescription}
              multiline
              number={4}
              inputContainer={styles.inputBox}
              inputStyle={styles.inputText}
              labelSty={styles.labelText}
            />

            {/* Location */}
            <AppInput
              label="Location"
              placeholder="Where will you meet?"
              value={location}
              onChangeText={setLocation}
              inputLeftElement={
                <MaterialIcons name="location-on" size={hp(2.5)} color={AppColors.GrayLight} />
              }
              inputContainer={styles.inputBox}
              inputStyle={styles.inputText}
              labelSty={styles.labelText}
            />

            {/* Date and Time Row */}
            <View style={styles.dateTimeRow}>
              {/* Date */}
              <View style={styles.halfWidth}>
                <Text style={styles.labelText}>Date *</Text>
                <TouchableOpacity style={styles.dateTimeInput}>
                  <Text style={styles.dateTimePlaceholder}>dd/mm/yyyy</Text>
                </TouchableOpacity>
              </View>

              {/* Time */}
              <View style={styles.halfWidth}>
                <Text style={styles.labelText}>Time *</Text>
                <TouchableOpacity style={styles.dateTimeInput}>
                  <Text style={styles.dateTimePlaceholder}>--:-- --</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Invite Friends */}
            <View style={styles.inviteFriendsContainer}>
              <Text style={styles.labelText}>Invite Friends</Text>
              <TouchableOpacity style={styles.selectFriendsButton}>
                <Icon name="users" size={hp(2.5)} color={AppColors.GrayLight} />
                <Text style={styles.selectFriendsText}>Select Friends</Text>
              </TouchableOpacity>
            </View>

            {/* Create Event Button */}
            <TouchableOpacity style={styles.createButton} onPress={handleCreateEvent}>
              <Text style={styles.createButtonText}>Create Event</Text>
            </TouchableOpacity>

            {/* Cancel Button */}
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: hp(5) }} />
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
  formContainer: {
    paddingHorizontal: wp(5),
    paddingTop: hp(3),
  },
  labelText: {
    fontSize: hp(2),
    fontWeight: '600',
    color: AppColors.Black,
  },
  inputBox: {
    backgroundColor: AppColors.White,
    borderRadius: 12,
    borderWidth: 0,
    minHeight: hp(6.5),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputText: {
    fontSize: hp(2),
    color: AppColors.Black,
  },
  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(2),
  },
  halfWidth: {
    width: '48%',
  },
  dateTimeInput: {
    backgroundColor: AppColors.White,
    borderRadius: 12,
    paddingHorizontal: wp(4),
    height: hp(6.5),
    justifyContent: 'center',
    marginTop: hp(1),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dateTimePlaceholder: {
    fontSize: hp(1.9),
    color: AppColors.TextGray,
  },
  inviteFriendsContainer: {
    marginBottom: hp(2),
  },
  selectFriendsButton: {
    backgroundColor: AppColors.White,
    borderRadius: 12,
    paddingHorizontal: wp(4),
    height: hp(6.5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(1),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  selectFriendsText: {
    fontSize: hp(1.9),
    color: AppColors.Black,
    marginLeft: wp(2),
    fontWeight: '500',
  },
  createButton: {
    backgroundColor: AppColors.GradientBlue,
    borderRadius: 12,
    height: hp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(3),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  createButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.White,
  },
  cancelButton: {
    backgroundColor: AppColors.White,
    borderRadius: 12,
    height: hp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cancelButtonText: {
    fontSize: hp(2.2),
    fontWeight: '600',
    color: AppColors.Black,
  },
});

export default CreateEventScreen;
