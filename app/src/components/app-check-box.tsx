 import {GestureResponderEvent, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import CheckBox from 'react-native-check-box'; 
import { AppColors } from '../config/app-colors';
import { hp } from '../utils/constants';

interface AppCheckBoxProps {
  rightTitle?: string;
  isEnabled?:boolean;
  onPress?: (event: GestureResponderEvent) => void;
}

const AppCheckBox: React.FC<AppCheckBoxProps> = ({rightTitle,isEnabled,onPress}) => {
  const [check, setCheck] = useState(false);
  return (
    <CheckBox
      style={styles.container}
      onClick={() => { setCheck(!check)}}
      isChecked={check}
    //   onClick={(newValue) => onPress(newValue)}
    //   isChecked={isEnabled ? true : false} 
      rightText={rightTitle}
      rightTextStyle={styles.rightTitle}
      checkedCheckBoxColor={AppColors.Primary}
      uncheckedCheckBoxColor={AppColors.Primary} 
    />
  );
};

export default AppCheckBox;

const styles = StyleSheet.create({
  container: {
    minHeight: hp(3),
    width: '50%',
    marginVertical: hp(.2), 
     
  },
  rightTitle: {
    color: AppColors.White,
    // borderWidth:3
    // fontFamily: MyFonts.OpenSansRegular,
    // fontSize: RFValue(12),
  },
});
