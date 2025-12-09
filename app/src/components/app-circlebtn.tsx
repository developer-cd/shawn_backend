import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { hp, wp } from '../utils/constants';
import GlobalIcon from '../config/app-icons';

interface CircularButtonProps {
  iconName: string; // Name of the icon
  iconLibrary?: string; // Icon library (e.g., 'AntDesign')
  onPress?: () => void; // Button press handler
  backgroundColor?: string; // Background color of the button
  size?: number; // Size of the button (width and height)
  iconSize?: number; // Size of the icon
  iconColor?: string; // Color of the icon
}

const CircularButton: React.FC<CircularButtonProps> = ({
  iconName,
  iconLibrary = 'AntDesign',
  onPress,
  backgroundColor = '#4A90E2', // Default background color
  size = wp(18), // Default size
  iconSize = hp(4), // Default icon size
  iconColor = '#FFFFFF', // Default icon color
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2, // Make it circular
          backgroundColor,
        },
      ]}
    >
      <GlobalIcon
        name={iconName}
        library={iconLibrary}
        size={iconSize}
        color={iconColor}
      />
    </TouchableOpacity>
  );
};

export default CircularButton;

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});