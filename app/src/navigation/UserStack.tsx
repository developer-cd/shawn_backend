// UserStack.js
import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import HomeScreen from '../features/home/screens/HomeScreen';
import AllEventsScreen from '../features/events/screens/AllEventsScreen';
import CreateEventScreen from '../features/events/screens/CreateEventScreen';
import EventsListScreen from '../features/events/screens/EventsListScreen';
import CalendarScreen from '../features/calendar/screens/CalendarScreen';
import DateDetailsScreen from '../features/calendar/screens/DateDetailsScreen';
import AvailabilitySettingsScreen from '../features/calendar/screens/AvailabilitySettingsScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';
import AlertsScreen from '../features/alerts/screens/AlertsScreen';
import { AppColors } from '../config/app-colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Calendar Stack Navigator
const CalendarStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="CalendarMain" component={CalendarScreen} />
      <Stack.Screen name="DateDetails" component={DateDetailsScreen} />
      <Stack.Screen name="AvailabilitySettings" component={AvailabilitySettingsScreen} />
    </Stack.Navigator>
  );
};

// Events Stack Navigator
const EventsStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="EventsMain" component={EventsListScreen} />
      <Stack.Screen name="CreateEvent" component={CreateEventScreen} />
      <Stack.Screen name="AllEvents" component={AllEventsScreen} />
    </Stack.Navigator>
  );
};

// Home Stack Navigator
const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="AllEvents" component={AllEventsScreen} />
      <Stack.Screen name="CreateEvent" component={CreateEventScreen} />
    </Stack.Navigator>
  );
};

const UserStack = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
            return <Icon name={iconName} size={size} color={color} />;
          } else if (route.name === 'Calendar') {
            iconName = 'calendar';
            return <FontAwesome name={iconName} size={size} color={color} />;
          } else if (route.name === 'Events') {
            iconName = 'add-circle-outline';
            return <Icon name={iconName} size={size} color={color} />;
          } else if (route.name === 'Alerts') {
            iconName = 'notifications';
            return <Icon name={iconName} size={size} color={color} />;
          } else if (route.name === 'Profile') {
            iconName = 'person';
            return <Icon name={iconName} size={size} color={color} />;
          }
        },
        tabBarActiveTintColor: AppColors.GradientBlue,
        tabBarInactiveTintColor: AppColors.Gray,
        tabBarStyle: {
          backgroundColor: AppColors.White,
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: AppColors.Black,
          shadowOffset: {
            width: 0,
            height: -4,
          },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          height: 60 + insets.bottom,
          paddingBottom: Platform.OS === 'android' ? 8 : insets.bottom,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Calendar" component={CalendarStack} />
      <Tab.Screen
        name="Events"
        component={EventsStack}
        options={{
          tabBarBadge: undefined,
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarBadge: 4,
          tabBarBadgeStyle: {
            backgroundColor: AppColors.OrangePrimary,
            color: AppColors.White,
          },
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default UserStack;
