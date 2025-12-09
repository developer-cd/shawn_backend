import React from 'react';
import { StyleSheet, View, PanResponder, Animated } from 'react-native';

interface SingleSliderProps {
  min: number;
  max: number;
  value: number;
  onValueChange: (value: number) => void;
  step?: number;
}

const SingleSlider: React.FC<SingleSliderProps> = ({
  min,
  max,
  value,
  onValueChange,
  step = 1,
}) => {
  const [sliderWidth, setSliderWidth] = React.useState(0);

  const thumbPosition = new Animated.Value(0);

  React.useEffect(() => {
    if (sliderWidth > 0) {
      const pos = ((value - min) / (max - min)) * sliderWidth;
      thumbPosition.setValue(pos);
    }
  }, [value, sliderWidth, min, max]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {
      if (sliderWidth === 0) return;

      let newPosition = ((value - min) / (max - min)) * sliderWidth + gestureState.dx;
      newPosition = Math.max(0, Math.min(newPosition, sliderWidth));

      const newValue = Math.round((newPosition / sliderWidth) * (max - min) + min);
      const steppedValue = Math.round(newValue / step) * step;

      if (steppedValue >= min && steppedValue <= max) {
        onValueChange(steppedValue);
      }
    },
  });

  const percent = ((value - min) / (max - min)) * 100;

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
        {/* Active left */}
        <View style={[styles.trackActive, { width: `${percent}%` }]} />

        {/* Inactive right */}
        <View style={[styles.trackInactive, { width: `${100 - percent}%` }]} />
      </View>

      {/* Thumb */}
      <Animated.View
        style={[
          styles.thumb,
          {
            left: `${percent}%`,
          },
        ]}
        {...panResponder.panHandlers}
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

export default SingleSlider;
