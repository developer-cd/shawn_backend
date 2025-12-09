import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal, FlatList, ViewStyle, TextStyle } from 'react-native';
import { AppColors } from '../config/app-colors';
import { AppFonts } from '../config/app-fonts';
import { hp } from '../utils/constants';

interface DropdownItem {
  label: string;
  value: string;
}

interface AppDropdownProps {
  label?: string;
  data: DropdownItem[];
  value: string;
  onChange: (item: DropdownItem) => void;
  containerStyle?: ViewStyle;
  style?: ViewStyle;
  labelStyle?: ViewStyle;
  error?: string;
}

const AppDropdown: React.FC<AppDropdownProps> = ({
  label,
  data,
  value,
  onChange,
  containerStyle,
  style,
  error,
  labelStyle
}) => {
  const [visible, setVisible] = useState(false);
  
  const selectedItem = data.find(item => item.value === value);

  const renderItem = ({ item }: { item: DropdownItem }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        onChange(item);
        setVisible(false);
      }}
    >
      <Text style={[styles.itemText, item.value === value && styles.selectedItemText]}>
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label,labelStyle]}>{label}</Text>}
      <TouchableOpacity
        style={[styles.button, style, error && styles.errorBorder]}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.buttonText}>
          {selectedItem ? selectedItem.label : 'Select an option'}
        </Text>
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <Text style={styles.headerText}>{label}</Text>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={item => item.value}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: hp(2),
  },
  label: {
    fontSize: 14,
    fontFamily: AppFonts.OutfitMedium,
    color: AppColors.White,
    marginBottom: hp(2),
  },
  button: {
    backgroundColor: AppColors.PrimaryBlack,
    borderWidth: 1,
    borderColor: AppColors.White,
    borderRadius: 8,
    padding: hp(1.5),
    justifyContent: 'center',
  },
  buttonText: {
    color: AppColors.White,
    fontSize: 16,
    fontFamily: AppFonts.OutfitRegular,
  },
  errorBorder: {
    // borderColor: '#FF3B30',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    fontFamily: AppFonts.OutfitRegular,
    marginTop: 4,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: AppColors.PrimaryBlack,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: AppColors.White,
  },
  headerText: {
    color: AppColors.White,
    fontSize: 18,
    fontFamily: AppFonts.OutfitSemiBold,
  },
  closeText: {
    color: AppColors.secondryBeta,
    fontSize: 16,
    fontFamily: AppFonts.OutfitMedium,
  },
  item: {
    padding: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  itemText: {
    color: AppColors.White,
    fontSize: 16,
    fontFamily: AppFonts.OutfitRegular,
  },
  selectedItemText: {
    color: AppColors.secondryBeta,
    fontFamily: AppFonts.OutfitMedium,
  },
});

export default AppDropdown; 