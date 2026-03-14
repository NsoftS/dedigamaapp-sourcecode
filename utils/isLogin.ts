
import AsyncStorage from '@react-native-async-storage/async-storage';
export default async function islogin(){
    try {
        const value = await AsyncStorage.getItem('loginData');
        if (value !== null) {
       return true;
        }else{
            return false;
        }
      } catch (e) {
     return false
      }
}