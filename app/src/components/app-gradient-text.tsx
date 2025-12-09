import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
export const GradientText = ({
    text,
    x = 0, // Default x position
    y = 50, // Default y position
    fontSize = 24, // Default font size
    fontWeight = 'bold', // Default font weight
    gradientColors = ['#FF0099', '#FF6600'], // Default gradient colors
  }) => {
    return ( 
       <Svg height="100" width="100%">
    <Defs>
    <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            {gradientColors.map((color, index) => (
              <Stop
                key={index}
                offset={index / (gradientColors.length - 1)}
                stopColor={color}
              />
            ))}
          </LinearGradient>
    </Defs>
    <SvgText
          x={x}
          y={y}
          fontSize={fontSize}
          fontWeight={fontWeight}
          fill="url(#gradient)"
    >
      {text}
    </SvgText>
  </Svg> 
    );
  };