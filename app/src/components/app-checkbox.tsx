import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Import the icon library
import { AppColors } from '../config/app-colors';
import { hp, wp } from '../utils/constants';
import GlobalIcon from '../config/app-icons';

interface AppCustomeCheckBoxProps {
  isEnabled?: boolean;
  onPress?: (checked: boolean) => void;
  label?: string;
}

const AppCustomeCheckBox: React.FC<AppCustomeCheckBoxProps> = ({ isEnabled, onPress }) => {
  const [checked, setChecked] = useState(false);

  const handlePress = () => {
    const newValue = !checked; // Toggle the checked state
    // setChecked(newValue);
    // if (onPress) {
    //   onPress(newValue); 
    // }
  };

  return (
    <View style={styles.container}> 
      <TouchableOpacity onPress={handlePress} style={styles.checkboxContainer}>
        <View style={[ styles.checkbox, checked ? styles.checked : styles.unchecked, ]}> 
          {checked && (
            <View style={styles.checkMarked}>
            <GlobalIcon color={AppColors.White} size={wp(4)} name={'check'} library={'MaterialIcons'}/> 
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default AppCustomeCheckBox;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', // Align checkbox and text horizontally
    alignItems: 'center', // Center items vertically
    minHeight: hp(3),
    width: '50%',
    marginVertical: hp(0.2),
  },
  checkboxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkbox: {
    width: wp(7), // Size of the checkbox
    height: wp(7), // Make it a square
    borderRadius: wp(7) / 2, // Make it circular
    borderWidth: 1, // Border for the checkbox
    borderColor: AppColors.Primary, // Border color
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: AppColors.Secondry, // Background color when checked
  },
  checkMarked:{
    borderWidth:2,
    borderColor:AppColors.White,
    borderRadius:50,
    // margin:2,
    justifyContent:'center',
    alignItems:'center'
    },
  unchecked: {
    backgroundColor: AppColors.White, // Background color when unchecked
  },
});