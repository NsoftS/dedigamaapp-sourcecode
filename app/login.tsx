import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import { Button, Icon, TextInput } from "react-native-paper";

import axios from "axios";

const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem("loginData");
    return jsonValue ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Error reading AsyncStorage:", e);
    return null;
  }
};

const login = () => {
  const router = useRouter();
  const [userName, setUserName] = useState<string>("");
  const [password, setPssword] = useState<string>("");
  const [errorText, setErrorText] = useState<string>("");
  const [loarding, setLoarding] = useState<boolean>(false);
  const [errorFeild, setErrorFeild] = useState<boolean>(false);

  useEffect(() => {
    data();
  }, []);

  const data = async () => {
    const loginData = await getData();

    if (loginData && Object.keys(loginData).length > 0) {
      console.log("Login data:", loginData);
      router.navigate("/");
    }
  };

  async function log() {
    setLoarding(true);
    if (userName && password) {
      setErrorText("");
      setErrorFeild(false);
      try {
        // const logRes = await axios.get(`http://192.168.8.104:3001/findData/login?un=${userName}&pw=${password}`).then(async (res) => {
        const logRes = await axios
          .get(
            `https://api.dedigama.nsoftsoft.com/findData/login?un=${userName}&pw=${password}`,
          )
          .then(async (res) => {
            console.log("res", res.status);
            if (res.status === 202) {
              setLoarding(false);
              try {
                const { SalesPerson, isActive, password, spId, username } =
                  res.data;
                const { ContactNo, Email, IsSalesPerson, RepID, RepName } =
                  SalesPerson;

                if (IsSalesPerson == 1 && isActive == 1) {
                  const salesObj = {
                    SalesPerson: SalesPerson,
                    password: password,
                    spId: spId,
                    username: username,
                    ContactNo: ContactNo,
                    Email: Email,
                    RepID: RepID,
                    RepName: RepName,
                  };
                  console.log("sales obj", salesObj);
                  const jsonValue = JSON.stringify(salesObj);
                  await AsyncStorage.setItem("loginData", jsonValue).then(
                    () => {
                      router.navigate("/");
                    },
                  );
                } else {
                  setLoarding(false);
                  setErrorText(
                    "your account not active status.please contact administrator",
                  );
                  setErrorFeild(true);
                }
              } catch (e) {
                // saving error
              }
            } else if (res.status === 203) {
              console.log("username", userName);
              console.log("password", password);
              setLoarding(false);
              setErrorText("User name and password not match");
              setErrorFeild(true);
            } else {
              setLoarding(false);
              setErrorText("try again");
              setErrorFeild(true);
            }
          });
      } catch (error) {
        setLoarding(false);
        setErrorText("some error");
        setErrorFeild(true);
        console.log(error);
      }
    } else {
      setErrorText("Enter User Name And Password");
      setErrorFeild(true);
    }

    try {
      const jsonValue = JSON.stringify("");
      await AsyncStorage.setItem("my-key", jsonValue);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <View className="flex flex-1 h-full  ">
      <View className="h-full flex-col justify-center bg-white">
        <View className=" h-2/5 rounded-3xl">
          <View className=" h-full justify-end">
            <Image
              className="w-screen h-4/5 justify-center items-baseline drop-shadow-2xl"
              source={require("../assets/images/login.jpeg")}
            />
          </View>
        </View>
        <View className=" h-3/5 mt-2">
          <View className="px-4">
            <Text className="text-center py-2 text-3xl font-bold text-[#006769]">
              Login
            </Text>
            <TextInput
              error={errorFeild}
              outlineColor="#006769"
              mode="outlined"
              label="User name"
              value={userName}
              onChangeText={(text) => setUserName(text)}
            />
            <TextInput
              error={errorFeild}
              outlineColor="#006769"
              mode="outlined"
              label="system Code"
              value={password}
              secureTextEntry
              onChangeText={(text) => setPssword(text)}
              right={<Icon size={20} source={"account"} />}
              keyboardType="number-pad"
            />
            {errorFeild && (
              <View className="mt-4 flex justify-center ">
                <Text className="text-md text-red-500 font-bold items-center justify-center">
                  <Icon color="red" size={20} source="account-question" />
                  {errorText}{" "}
                </Text>
              </View>
            )}
            <Button
              buttonColor="#006769"
              loading={loarding}
              className="mt-4"
              icon="login"
              mode="contained"
              onPress={() => log()}
            >
              Login
            </Button>
            <Text>* if you have't account? plese contact your HR team.</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default login;
