import React from 'react';
import { ColorValue, Platform, SafeAreaView, View } from 'react-native';

interface IProps {
    backgroundColor: ColorValue;
    children: any
}

const AppHomeIndicatorBar: React.FC<IProps> = ({  children }) => (
    <>
        {(Platform.OS === 'android') && (
            <View style={{ flex: 1, }}>
                {children}
            </View> 
        )}
        {(Platform.OS === 'ios') && (
            <SafeAreaView style={{ flex: 1,  }}>
                {children}
            </SafeAreaView>
        )}
    </>
);

export default AppHomeIndicatorBar;