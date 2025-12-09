// ... existing code ...
import React from 'react';
import Modal from 'react-native-modal'; // <-- Import from react-native-modal
import { StyleSheet, View, ViewStyle } from 'react-native';
import { hp } from '../utils/constants';

interface IProps {
  isOpen: boolean;
  handleOnClose: () => void;
  size?: number;
  containerStyles?: ViewStyle,
  children: JSX.Element;
  modalViewStyle?: ViewStyle;
  mainStyle?: ViewStyle
}

const AppModal: React.FC<IProps> = ({
  isOpen,
  handleOnClose,
  size,
  containerStyles,
  children,
  modalViewStyle,
  mainStyle
}) => {
  return (
    <Modal
      isVisible={isOpen}
      onBackdropPress={handleOnClose}
      onBackButtonPress={handleOnClose}
      style={[styles.centeredView, mainStyle, containerStyles]}
      backdropOpacity={0.85}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      useNativeDriver
    >
      <View style={[styles.modalView, modalViewStyle]}>
        {children}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0, // react-native-modal uses margin for centering
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    height: hp(40),
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
});

export default AppModal;
// ... existing code ...