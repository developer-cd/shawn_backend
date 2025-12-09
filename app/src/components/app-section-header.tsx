import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { hp, wp } from '../utils/constants';
import { AppColors } from '../config/app-colors';
import { AppFonts } from '../config/app-fonts';

interface SectionHeaderProps {
  title: string;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  containerStyle,
  textStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.title, textStyle]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(5),
    borderBottomWidth: 0.5,
    borderBottomColor: AppColors.White,
    paddingBottom: hp(1.2),
  },
  title: {
    color: AppColors.White,
    fontSize: hp(2),
    // fontWeight: 'bold',
    fontFamily:AppFonts.OutfitMedium
  },
});

export default SectionHeader;