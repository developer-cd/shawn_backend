import React from 'react';
import { StyleSheet, View, PanResponder, Animated } from 'react-native';

interface RangeSliderProps {
  min: number;
  max: number;
  minValue: number;
  maxValue: number;
  onMinValueChange: (value: number) => void;
  onMaxValueChange: (value: number) => void;
  step?: number;
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  minValue,
  maxValue,
  onMinValueChange,
  onMaxValueChange,
  step = 1,
}) => {
  const [sliderWidth, setSliderWidth] = React.useState(0);

  const minThumbPosition = new Animated.Value(0);
  const maxThumbPosition = new Animated.Value(0);

  React.useEffect(() => {
    if (sliderWidth > 0) {
      const minPos = ((minValue - min) / (max - min)) * sliderWidth;
      const maxPos = ((maxValue - min) / (max - min)) * sliderWidth;
      minThumbPosition.setValue(minPos);
      maxThumbPosition.setValue(maxPos);
    }
  }, [minValue, maxValue, sliderWidth, min, max]);

  const minPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {
      if (sliderWidth === 0) return;

      let newPosition = ((minValue - min) / (max - min)) * sliderWidth + gestureState.dx;
      newPosition = Math.max(0, Math.min(newPosition, sliderWidth));

      const newValue = Math.round((newPosition / sliderWidth) * (max - min) + min);
      const steppedValue = Math.round(newValue / step) * step;

      if (steppedValue < maxValue && steppedValue >= min) {
        onMinValueChange(steppedValue);
      }
    },
  });

  const maxPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {
      if (sliderWidth === 0) return;

      let newPosition = ((maxValue - min) / (max - min)) * sliderWidth + gestureState.dx;
      newPosition = Math.max(0, Math.min(newPosition, sliderWidth));

      const newValue = Math.round((newPosition / sliderWidth) * (max - min) + min);
      const steppedValue = Math.round(newValue / step) * step;

      if (steppedValue > minValue && steppedValue <= max) {
        onMaxValueChange(steppedValue);
      }
    },
  });

  const minPercent = ((minValue - min) / (max - min)) * 100;
  const maxPercent = ((maxValue - min) / (max - min)) * 100;
  const rangePercent = maxPercent - minPercent;

  return (
    <View
      style={styles.container}
      onLayout={(event) => {
        const { width } = event.nativeEvent.layout;
        setSliderWidth(width - 24); // Subtract thumb size
      }}
    >
      {/* Track */}
      <View style={styles.track}>
        {/* Inactive left */}
        <View style={[styles.trackInactive, { width: `${minPercent}%` }]} />

        {/* Active middle */}
        <View style={[styles.trackActive, { width: `${rangePercent}%` }]} />

        {/* Inactive right */}
        <View style={[styles.trackInactive, { width: `${100 - maxPercent}%` }]} />
      </View>

      {/* Min Thumb */}
      <Animated.View
        style={[
          styles.thumb,
          {
            left: `${minPercent}%`,
          },
        ]}
        {...minPanResponder.panHandlers}
      >
        <View style={styles.thumbInner} />
      </Animated.View>

      {/* Max Thumb */}
      <Animated.View
        style={[
          styles.thumb,
          {
            left: `${maxPercent}%`,
          },
        ]}
        {...maxPanResponder.panHandlers}
      >
        <View style={styles.thumbInner} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  track: {
    height: 6,
    borderRadius: 3,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  trackInactive: {
    backgroundColor: '#E5E5E5',
  },
  trackActive: {
    backgroundColor: '#2C2C2C',
  },
  thumb: {
    position: 'absolute',
    width: 24,
    height: 24,
    marginLeft: -12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
  },
});

export default RangeSlider;
