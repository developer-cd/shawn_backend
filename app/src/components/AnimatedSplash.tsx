import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';


const AnimatedSplash = ({ onFinish }: { onFinish: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 5000); // Show GIF for 2 seconds
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <FastImage
        source={require('../assets/gif/splash.gif')}
        style={styles.image}
        resizeMode={FastImage.resizeMode.contain}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
     justifyContent: 'center', 
    alignItems: 'center', 
    // backgroundColor: 'red' 
    },
  image: { 
    width: '100%', 
    height: '100%',
    alignItems:'center'
    },
});

export default AnimatedSplash;