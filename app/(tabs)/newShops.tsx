import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native'
import { Appbar, Avatar, Button, Dialog, Divider, Icon, Portal, SegmentedButtons, TextInput } from 'react-native-paper';
import { SafeAreaFrameContext, SafeAreaView } from 'react-native-safe-area-context';
import api from '../components/config';
import Spinner from 'react-native-loading-spinner-overlay';
import * as Haptics from 'expo-haptics';



const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('loginData');
    return jsonValue ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error reading AsyncStorage:', e);
    return null;
  }
};

const NewShops = () => {

  const [userObj, setUserObg] = useState({
    ContactNo: "07x-xxxxxxx",
    Email: "", RepID: "EMPxxxx", RepName: "_______________________",
    SalesPerson: {
      ContactNo: "07x-xxxxxxx", Email: "", EmpNo: "",
      IsAccount: 0,
      IsActive: 1,
      IsSalesPerson: 1,
      IsTec: 0,
      LocationCode: 1,
      Remark: "",
      RepID: "___________",
      RepImage: null,
      RepName: "____________________________",
      RepType: 6, Skill: 1
    },
    password: "___",
    spId: "__________",
    username: "_____________"
  });

  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [isError, setIserror] = useState<boolean>(false);
  const [errorAlert, setErrorAlert] = useState<string>('');
  const [reTypePassword, setRetypePassword] = useState<string>('');
  const [spinnerView, setSpinnerView] = useState<boolean>(false);

  const [doneView, setDoneView] = useState<boolean>(false);
  const [doneText, setDoneText] = useState<string>('');

  const [cusName, setCusName] = useState<string>('');
  const [shopName, setShopName] = useState<string>('');
  const [cusMobile, setcusMobile] = useState<string>('');
  const [shopMobile, setShopMobile] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [type, setType] = useState<string>('');

  const [cusNameError, setCusNameError] = useState<boolean>(false);
  const [shopNameError, setShopNameError] = useState<boolean>(false);
  const [cusMobileError, setcusMobileError] = useState<boolean>(false);
  const [shopMobileError, setShopMobileError] = useState<boolean>(false);
  const [addressError, setAddressError] = useState<boolean>(false);
  const [typeError, setTypeError] = useState<boolean>(false);


  useEffect(() => {
    data()

  }, []);

  const data = async () => {
    const loginData = await getData();

    if (loginData && Object.keys(loginData).length > 0) {
      console.log('Login data:', loginData);
      setUserObg(loginData);
    } else {
      console.log('Login data empty');
      router.navigate('/login');
    }
  };

  const changeRoute = () => {
    console.log('ffbfbfbfbb');
    router.navigate('/login');
  }

  async function logout() {
    try {
      await AsyncStorage.clear();
      router.navigate('/login');
    } catch (e) {
      // clear error
    }

  }
  


  const validate = (val: string, statemethord: any, errormethord: any) => {

    if (val !== '') {
      type == '' ? setTypeError(true) : setTypeError(false)
      errormethord(false);
      statemethord(val);
    } else {
      statemethord('');
      errormethord(true)
    }
  }





  const getFirstTwoLetters = (name: any) => {
    return name ? name.substring(0, 2) : '';
  }
  const onDismiss = () => setDoneView(false);


  const changePassword = async () => {
    const pw = String(userObj.password).trim();
    setSpinnerView(true);
    if (currentPassword && newPassword && reTypePassword) {
      if (currentPassword == pw) {
        if (newPassword == reTypePassword) {
          setIserror(false);

          try {
            const res = await axios.get(
              api() + `findData/changepassword?un=${userObj.username}&pw=${userObj.password}&spid=${userObj.spId}&newpw=${newPassword}`
            );
            console.log('res is', res.data);
            if (res.data[0]) {
              console.log('Password changed successfully');
              setDoneText('Password changed successfully');
              setSpinnerView(false);


              setDoneView(true);


              setSpinnerView(true);
              logout();

            } else {
              console.log('Something went wrong. Try again.');
              setSpinnerView(false);
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Error
              )

              setErrorAlert('Something went wrong. Try again.');
              setIserror(true);

            }
          } catch (error) {
            console.error('Error changing password:', error);
            setSpinnerView(false);
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Error
            )

            setErrorAlert('Error changing password');
            setIserror(true);
          }
        } else {
          setErrorAlert('New Password and Retype Password do not match');
          setSpinnerView(false);
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Error
          )

          setIserror(true);
        }
      } else {
        setErrorAlert('Current Password does not match');
        setSpinnerView(false);
        Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Error
        )

        setIserror(true);
      }
    } else {
      Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Error
      )

      console.log('Password fields are empty');
      setSpinnerView(false);
      setErrorAlert('Password fields cannot be empty');
      setIserror(true);
    }
  };


  return (

    <View className='flex-1 bg-[#E8E7AB]'>
      <Spinner

        visible={spinnerView}
        textContent={'Plese wait...'}
        textStyle={{ color: '#FFF' }}
        size={'large'}
        animation='fade'

      />


      <Portal>
        <Dialog style={{ backgroundColor: '#117554' }} visible={doneView} onDismiss={onDismiss} >
          <Dialog.Title style={{ color: '#F5F5F5' }}>successful</Dialog.Title>
          <Dialog.Content>
            <Text className='text-white' >{doneText}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button labelStyle={{ color: '#F5F5F5' }} onPress={onDismiss}>Done</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
      <Appbar.Header
        elevated={true}
        style={{ backgroundColor: '#006769' }}>
        <Appbar.Content titleStyle={{ color: '#F8DE22', fontWeight: '700' }} title="Profile" />
      </Appbar.Header>
      <ScrollView>
        <SafeAreaView style={{ flex: 1 }}>
          <View className='flex-1 bg-[#E8E7AB] p-2'>

            <View style={{
              boxShadow: 'rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px'
            }} className='w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl pb-2 '>

              <View className='flex flex-row justify-center mt-4'>
                <Avatar.Text size={100} label={getFirstTwoLetters(userObj.username)} color='#E8E7AB' style={{ backgroundColor: '#FFB200', boxShadow: 'rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px' }} />
              </View>
              <View className='flex flex-row mt-1 w-full'>
                <Text className='text-center w-full font-bold text-2xl text-[#E8E7AB] '>Hi,{userObj.username}</Text>
              </View>

              <View className='p-2'>
                <View className='flex flex-row items-baseline '>
                  <Icon source='card-account-details' size={25} color='#E8E7AB' />
                  <Text className='font-semibold text-xl text-[#E8E7AB] pl-1'>{userObj.RepID}</Text>
                </View>

                <View className='flex flex-row items-baseline '>
                  <Icon source='account-circle' size={25} color='#E8E7AB' />
                  <Text className='font-semibold text-xl text-[#E8E7AB] pl-1'>{userObj.RepName}</Text>
                </View>


                <View className='flex flex-row items-baseline'>
                  <Icon source='email' size={25} color='#E8E7AB' />
                  <Text className='font-semibold text-xl text-[#E8E7AB] pl-1'>{userObj.Email}</Text>
                </View>

                <View className='flex flex-row items-baseline '>
                  <Icon source='card-account-phone' size={25} color='#E8E7AB' />
                  <Text className='font-semibold text-xl text-[#E8E7AB] pl-1'>{userObj.ContactNo}</Text>
                </View>
              </View>
            </View>

            <View style={{
              boxShadow: 'rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px'
            }} className='w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl pb-2 mt-2 p-2'>

              <View className='flex flex-row justify-center items-center p-1'>
                <View className='border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]'>
                  <Icon source='form-textbox-password' size={38} color='#E8E7AB' />
                </View>
              </View>


              <View style={{
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
              }} className='p-2 bg-[#006769] rounded-lg mt-1'>
                <TextInput
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="Current Password"
                  placeholder='0'
                  value={currentPassword}
                  secureTextEntry={true}
                  mode='flat'
                  left={<TextInput.Icon color='#006769' icon="lastpass" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='number-pad'
                  onChangeText={(text) => setCurrentPassword(text)}
                  error={isError}

                />
              </View>

              <View style={{
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
              }} className='p-2 bg-[#006769] rounded-lg mt-1'>
                <TextInput
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="New Password"
                  placeholder='0'
                  value={newPassword}
                  secureTextEntry={true}
                  mode='flat'
                  left={<TextInput.Icon color='#006769' icon="onepassword" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='number-pad'
                  onChangeText={(text) => setNewPassword(text)}
                  error={isError}

                />
              </View>

              <View style={{
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
              }} className='p-2 bg-[#006769] rounded-lg mt-1'>
                <TextInput
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="Type again New Password"
                  placeholder='0'
                  value={reTypePassword}
                  secureTextEntry={true}
                  mode='flat'
                  left={<TextInput.Icon color='#006769' icon="autorenew" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='number-pad'
                  onChangeText={(text) => setRetypePassword(text)}
                  error={isError}

                />
              </View>
              {isError &&
                <Text style={{ color: '#E52020' }} >* {errorAlert}</Text>
              }

              <View className='mt-2 flex  flex-row justify-center'>

                <Button style={{ width: 150 }} elevation={5} compact={true} buttonColor='#15B392' icon="key-change" mode="contained" onPress={() => changePassword()}>
                  Change
                </Button>


              </View>
            </View>

            <View style={{
              boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
            }} className='p-2 bg-[#006769] rounded-lg mt-2'>
              <Button elevation={5} buttonColor='#FD841F' icon="routes" mode="contained" onPress={() => changeRoute()}>
                Change Route
              </Button>
            </View>

            <View style={{
              boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
            }} className='p-2 bg-[#006769] rounded-lg mt-2'>
              <Button elevation={5} buttonColor='#E52020' icon="location-exit" mode="contained" onPress={() => logout()}>
                Logout
              </Button>
            </View>
          </View>

        </SafeAreaView>
      </ScrollView>
    </View>
  )
}

export default NewShops;