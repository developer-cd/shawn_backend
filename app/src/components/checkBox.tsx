import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { AppColors } from '../config/app-colors';
import { hp, wp } from '../utils/constants';
import GlobalIcon from '../config/app-icons';

interface AppCustomeCheckBoxProps {
  isEnabled: boolean;
  onPress: (checked: boolean) => void;
  label: string;
}

const AppCustomeCheckBox: React.FC<AppCustomeCheckBoxProps> = ({ isEnabled, onPress, label }) => {
  const handlePress = () => {
    onPress(!isEnabled);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.wrapper,
        {
          backgroundColor: isEnabled ? 'rgba(178, 34, 34, 0.1)' : 'transparent',
          borderColor: isEnabled ?'#FFD700': '#B22222',
        },
      ]}
    >
      <View
        style={[
          styles.checkbox,
          {
            backgroundColor: isEnabled ?'#FFD700': '#B22222',
            borderColor: isEnabled ? '#FFD700': '#B22222',
          },
        ]}
      >
        {isEnabled && (
          <GlobalIcon
            name="check"
            library="MaterialIcons"
            size={wp(3.2)}
            color="#fff"
          />
        )}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default AppCustomeCheckBox;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: wp(1.5), // small radius as in your image
    paddingVertical: hp(0.5),
    paddingHorizontal: wp(3),
    marginRight: wp(2),
  },
  checkbox: {
    width: wp(4.5),
    height: wp(4.5),
    borderRadius: wp(1),
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  label: {
    color: AppColors.White,
    fontSize: wp(3.5),
    fontWeight: '500',
  },
});
