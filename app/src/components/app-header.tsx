import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors } from '../config/app-colors';
import GlobalIcon from '../config/app-icons';
import { hp, wp } from '../utils/constants';
import { AppFonts } from '../config/app-fonts';
import { useAppSelector } from '../services/store';
import FileSvg from '../assets/svgs/file';
 

interface IProps {
    headerTitle?:string;
    showBackIcon?:boolean;
    showRight?:boolean;
    showHome?:boolean;
    showDriverdoc?:boolean;
    showCalender?:boolean;
    onPressRight?: (() => void) | any;
    onBack?: boolean;
    onBackPress?: (() => void) | any;
  }
const AppHeader: React.FC<IProps> = ({headerTitle,showBackIcon ,showRight,onPressRight, onBack, onBackPress,showHome,showDriverdoc,showCalender}) => {  
    const navigation:any = useNavigation(); 
    const role = useAppSelector((state) => state.auth.role);
    // console.log('role',role)
    // console.log('user==>>>>>>>>>>.',user)

  return (
    <SafeAreaView style={[styles.container]}> 
        <Pressable  
        onPress={()=>  {
           navigation.goBack()
        }} 
        style={styles.leftIcon}>
        <GlobalIcon color={AppColors.White} size={hp(5)} name={'keyboard-arrow-left'} library={'MaterialIcons'}/>
        </Pressable> 
        {showHome && 
        <Pressable
        onPress={()=>  {
          if(role =='driver'){
            navigation.reset({
              index: 0,
              routes: [{ name: 'driverScreen' }],
            });
          }else{
            navigation.reset({
              index: 0,
              routes: [{ name: 'home' }],
            }); 
          } 
      }}
      style={[
        styles.homeIcon, 
      ]}
        >
        <GlobalIcon color={AppColors.White} size={hp(4)} name={'home'} library={'MaterialCommunityIcons'}/>
        </Pressable>
        }  
      <View style={{flexDirection:'row'}}> 
        <TouchableOpacity style={styles.heading}><Text style={[styles.headerText,showHome && { left: wp(-11) }]}>{headerTitle}</Text></TouchableOpacity>
      </View>
      <View style={styles.rightIcon}>
      {showDriverdoc && 
      <Pressable 
      onPress={onPressRight} 
      // onPress={()=>{navigation.navigate('driverDocuments')}} 
      style={{marginHorizontal:5,marginTop:2}}> 
        <FileSvg/>
      </Pressable>
      }
      {showCalender && 
      <Pressable onPress={()=>{navigation.navigate('schedule')}} > 
        <GlobalIcon color={AppColors.White} size={hp(4)} name={'calendar-month'} library={'MaterialCommunityIcons'}/>
      </Pressable>
      }
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flexDirection:'row',
    backgroundColor:AppColors.Primary,
    width:'100%',
    // justifyContent:'space-around',
    justifyContent:'space-between', 
    alignItems:'center',   
    paddingVertical:hp(1),  
    height:hp(10), 
    paddingTop:hp(3)
  },
  leftIcon:{
    width: '10%',
    // flexDirection:'row', 
    // alignItems: 'center', 
  },
  heading:{
    // backgroundColor:AppColors.black,
    // marginRight:hp(1.5), 
    // alignItems: 'center',
    // width: '70%'
    // paddingLeft:wp(5)
  },
  rightIcon:{  
    paddingRight:wp(5),
    flexDirection:'row',
    justifyContent:'space-around'
  },
  headerText:{
    fontSize:hp(3),
    // left:-wp(11),
    color:AppColors.White,
    fontFamily:AppFonts.OutfitSemiBold
  },
  dateText:{
    fontSize:hp(2),
    color:AppColors.Primary,
  },
  homeIcon: {
    left:-wp(11),
  },
});

export default AppHeader;