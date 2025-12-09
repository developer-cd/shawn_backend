import React from 'react';
import SelectDropdown from 'react-native-select-dropdown';
import { View, StyleSheet, Text, ViewStyle, ColorValue, TextStyle } from 'react-native'; 
import { AppColors } from '../config/app-colors';
import GlobalIcon from '../config/app-icons';
import { hp } from '../utils/constants';
import { AppFonts } from '../config/app-fonts';

export type AppDropdownData = {
    value: string;
    isValid: () => boolean;
    setValue: (val: string) => void;
};

export type ResponseType = {  
    id: number;
    status: string;
    created_at: string;
    updated_at: string;
};

interface IProps {
    dropdownName?: string;
    placeholder?: ResponseType[] | any;
    _backGroundColor?: string;
    options: any[];
    isRequired?: boolean;
    defaultIndex?: number;
    _color?: ColorValue;
    rowSelect?: (item: any) => string;
    onSelect?: (selectedItem: any, index: number) => void;
    ref?: React.Ref<AppDropdownData>;
    style?: { input: ViewStyle; inputContainer: ViewStyle };
    container?: ViewStyle;
    optional?: boolean;
    buttonStyle?: ViewStyle;
    buttonTextStyle?: TextStyle;
    labelText?: TextStyle;
    error?: string;
    defaultValue?: any;
    disabled?: boolean;
}

const AppSelectDropdown: React.FC<IProps> = React.forwardRef(({
    options, container, placeholder, optional, defaultValue, onSelect, rowSelect, 
    isRequired = false, style, dropdownName, _color, _backGroundColor, buttonStyle,buttonTextStyle, labelText, error, disabled = false }, ref) => {

    return (
        <View style={[styles.container, container]}>
            {dropdownName && (
                <View style={styles.dropdownHeading}>
                    <Text style={[styles.dropdownText, labelText, { color: _color }]}>
                        {dropdownName} {isRequired && <Text style={{ color: 'red' }}>*</Text>}
                    </Text>
                </View>
            )}
            <View style={[
                styles.inputContainer, 
                style?.inputContainer, 
                !!error && { borderColor: AppColors.RedPrimary, borderWidth: 0.8 }
            ]}>
                <SelectDropdown 
                    statusBarTranslucent={true}
                    data={options}
                    defaultValue={defaultValue}
                    onSelect={onSelect}
                    renderDropdownIcon={(isOpened:boolean) => (
                        <GlobalIcon 
                            color={AppColors.Black} 
                            size={hp(1.3)} 
                            name={isOpened ? 'caretup' : 'caretdown'} 
                            library={'AntDesign'} 
                        />
                    )}
                    dropdownIconPosition={'right'}
                    defaultButtonText={placeholder}
                    dropdownOverlayColor={'transparent'}
                    rowTextForSelection={rowSelect}
                    buttonTextAfterSelection={rowSelect}
                    buttonStyle={{ ...styles.buttonStyle, ...buttonStyle }}
                    buttonTextStyle={{...styles.buttonTextStyle,...buttonTextStyle}}
                    rowStyle={{ width: '90%' }}
                    rowTextStyle={styles.rowTextStyle}
                    selectedRowTextStyle={styles.selectedRowTextStyle}
                    disabled={disabled}
                />
            </View>

            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
});

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        marginVertical: 12,  // Adjust as necessary
    },
    dropdownHeading: {
        marginHorizontal: 0,
        paddingVertical: 10,
    },
    dropdownText: {
        fontSize: 14,  // Adjust font size
        color: AppColors.Black,
        // fontFamily: AppFonts.OpenSansSemiBold,
    },
    inputContainer: {
        // borderRadius: 8,  // Increased border radius for a more modern look
        // backgroundColor: '#f2f2f2',
        // padding: 10,  // Padding for better spacing
    },
    input: {
        // fontFamily: AppFonts.OpenSansRegular,
        color: AppColors.Black,
    },
    error: {
        color: AppColors.RedPrimary,
        fontSize: 12,
        marginTop: 5,
    },
    buttonStyle: {
        width: '100%',
        backgroundColor: '#fff',  // White background to match the dropdown button
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ECECEC',
        height: 44,  // Adjusted height to match the screenshot style
        justifyContent: 'center',
        paddingHorizontal: 16,  // Padding inside the dropdown button
    },
    buttonTextStyle: {
        width: '100%',
        fontSize: 14,  // Adjusted font size
        textAlign: 'left',
        color: AppColors.Black,
        textTransform: 'capitalize',
    },
    rowTextStyle: {
        width: '90%',
        fontSize: 15,
        textAlign: 'left',
        marginLeft: 20,
        textTransform: 'capitalize',
    },
    selectedRowTextStyle: {
        width: '100%',
        fontSize: 15,
    },
});

export default AppSelectDropdown;
