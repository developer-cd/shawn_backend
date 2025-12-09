import React from 'react';
import {Text, StyleSheet, View, TextStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {AppColors} from '../config/app-colors';

interface FadingTextProps {
  text: string;
  maxLines?: number;
  fadeWidth?: number;
  fadeColor?: string;
  style?: TextStyle;
}

const FadingText: React.FC<FadingTextProps> = ({
  text,
  maxLines = 1,
  fadeWidth = 20,
  fadeColor = AppColors.PrimaryAlpha,
  style,
}) => {
  return (
    <View style={styles.container}>
      <Text
        numberOfLines={maxLines}
        ellipsizeMode="tail"
        style={[styles.text, style]}>
        {text}
      </Text>
      <LinearGradient
        colors={[`${fadeColor}00`, fadeColor]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={[styles.gradientOverlay, {width: fadeWidth}]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
    position: 'relative',
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
    flex: 1,
    textTransform:'capitalize'
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
  },
});

export default FadingText;
