import React, { useState } from 'react';
import { View, Text, TouchableWithoutFeedback, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming
} from 'react-native-reanimated';
import { AppFonts } from '../config/app-fonts';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWITCH_WIDTH = SCREEN_WIDTH * 0.8;
const SWITCH_HEIGHT = 40;

const options = ['Index', 'Jobs'];

export default function AnimatedSwitch({ onChange }:{onChange:any}) {
  const [selected, setSelected] = useState(0);
  const translateX = useSharedValue(0);

  const handleSwitch = (index) => {
    setSelected(index);
    translateX.value = withTiming(index * (SWITCH_WIDTH / 2), { duration: 300 });
    if (typeof onChange === 'function') {
      onChange(index);
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={{ backgroundColor: '#1e1e1e', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View
        style={{
          width: SWITCH_WIDTH,
          height: SWITCH_HEIGHT,
          backgroundColor: 'white',
          borderRadius: SWITCH_HEIGHT / 1,
          flexDirection: 'row',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: SWITCH_WIDTH / 2,
              height: SWITCH_HEIGHT,
              backgroundColor: '#1e4d87',
              borderRadius: SWITCH_HEIGHT / 2,
              zIndex: 0,
            },
            animatedStyle,
          ]}
        />

        {options.map((option, index) => (
          <TouchableWithoutFeedback key={index} onPress={() => handleSwitch(index)}>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1,
              }}
            >
              <Text
                style={{
                  color: selected === index ? 'white' : '#1e4d87',
                  fontSize: 16,
                  // fontWeight: 'bold',
                  fontFamily:AppFonts.OutfitSemiBold
                }}
              >
                {option}
              </Text>
            </View>
          </TouchableWithoutFeedback>
        ))}
      </View>
    </View>
  );
}
