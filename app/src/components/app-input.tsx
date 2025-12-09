import React, { useState, forwardRef, JSX } from 'react';
import { Text, View, TextInput, StyleSheet, StyleProp, ViewStyle, TextStyle, TouchableOpacity } from 'react-native'; 
import { AppColors } from '../config/app-colors'; 
import { hp } from '../utils/constants';
import { AppFonts } from '../config/app-fonts';
import GlobalIcon from '../config/app-icons';

interface AppInputProps {
  label?: string;
  optional?: boolean;
  placeholder?: string;
  number?:number;
  multiline?: boolean;
  value?: string | any;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  onSubmitEditing?: () => void;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  labelSty?: StyleProp<TextStyle>;
  inputLeftElement?: JSX.Element;
  inputRightElement?: JSX.Element;
  editable?: boolean;
  type?: string;
  showPasswordIcon?: boolean;
  inputContainer?: ViewStyle;
  error?: any;
  onBlur?:any
}

const AppInput = forwardRef<TextInput, AppInputProps>(({
  label,
  optional = false,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  returnKeyType,
  onSubmitEditing,
  style = {},
  inputStyle = {}, 
  labelSty = {}, 
  inputLeftElement, inputRightElement,
  number,
  multiline,
  editable,
  type,
  showPasswordIcon = false,
  inputContainer,
  error,
  onBlur
}, ref) => {
  const [isFocused, setIsFocused] = useState<boolean>(false); 
  const [secured, setIsSecured] = useState<boolean>(false)

  const togglePasswordVisibility = () => {
    setIsSecured(!secured)
  }
  return (
    <>
    <View style={[styles.container, style]}>

      <View style={styles.labelContainer}>
        <Text style={[styles.label,labelSty]}>{label}{optional && <Text style={{ color: 'red' }}>*</Text>}</Text>
      </View>
      <View style={[
        styles.inputBox,
        inputContainer,
        multiline && { minHeight: 100, alignItems: 'flex-start', paddingVertical: 12 }
      ]}>
      {inputLeftElement && <View style={multiline ? { marginTop: 4 } : {}}>{inputLeftElement}</View>}
      <TextInput
        style={[
          styles.input,
          inputStyle,
          {width: showPasswordIcon ? '90%' : '85%'},
          multiline && { minHeight: 80, textAlignVertical: 'top' }
        ]}
        placeholder={placeholder}
        placeholderTextColor={AppColors.TextPlaceholder}
        value={`${value}`}
        onChangeText={onChangeText}
        secureTextEntry={!secured && type == 'password'}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        numberOfLines={number}
        multiline={multiline}
        editable={editable}
        selectionColor={AppColors.GreenPrimary}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        ref={ref}
        />
       {type === 'password' && showPasswordIcon && (
          <TouchableOpacity onPress={togglePasswordVisibility} style={{right:30}}>
            {!secured ? (
              <GlobalIcon library="Feather" name="eye-off" size={hp(2.5)} color={AppColors.GrayLight} />
            ) : (
              <GlobalIcon library="Feather" name="eye" size={hp(2.5)} color={AppColors.GreenPrimary} />
            )}
          </TouchableOpacity>
        )}
          {inputRightElement && <>{inputRightElement}</>}
      </View>
    </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 20,
  },
  labelContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: AppColors.GrayLightest,
    fontWeight: '600',
    // fontFamily: AppFonts.OpenSansSemiBold,
    marginBottom: 4,
  },
  labelFocused: {
    color: AppColors.GreenPrimary,
  },
  inputBox: {
    width: '100%',
    flexDirection: 'row',
    alignContent: 'center',
    minHeight: hp(6),
    borderColor: AppColors.BorderLight,
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: 'rgba(55, 65, 81, 0.5)',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  input: {
    width: '100%',
    fontSize: 15,
    // fontFamily: AppFonts.OpenSansRegular,
    paddingLeft: 12,
    paddingVertical: 12,
    color: AppColors.TextPrimary,
  },
  errorText: {
    color: AppColors.RedDark,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});

export default AppInput;
