import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";

import axios from "axios";
import * as Network from "expo-network";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { Button, Dialog, Icon, Portal, Text } from "react-native-paper";
import islogin from "../utils/isLogin";
import api from "./components/config";

const fcolor: string = "#E8E7AB";

const Index = () => {
  const [selectRoute, setSelectRoute] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [rootList, setRouteList] = useState<any>([]);
  const [visible, setVisible] = useState(false);
  const [alertData, setAlertData] = useState<any>({
    title: "",
    massage: "",
    callBackProcess: "exit",
  });

  const hideDialog = () => {
    if (alertData.callBackProcess === "exit") {
      setVisible(false);
      BackHandler.exitApp();
    } else {
      setVisible(false);
    }
  };

  const getRoute = async () => {
    const isConnected = await Network.getNetworkStateAsync();
    const isReachable = isConnected.isInternetReachable;
    if (isReachable) {
      setVisible(false);
      try {
        const response = await axios.get(api() + "findData/getRoutes");
        setRouteList(response.data);
      } catch (error) {
        console.log(error);
      }
    } else {
      setAlertData({
        title: "Not Connected",
        massage: "NO internet connection. Try again",
        callBackProcess: "exit",
      });
      setVisible(true);
    }
  };

  const storeRoute = async (value: any) => {
    try {
      const jsonValue = JSON.stringify(value);
      console.log("selected", jsonValue);
      await AsyncStorage.setItem("route", jsonValue);
      router.replace("/(tabs)");
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    log();
  }, []);

  const log = async () => {
    if (await islogin()) {
      getRoute();
    } else {
      router.navigate("/login");
    }
  };

  const changeRoute = () => {
    if (selectRoute) {
      storeRoute(selectRoute);
    } else {
      console.log("No route selected");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ flex: 1, backgroundColor: "#006769", padding: 8 }}>
          <Portal>
            <Dialog visible={visible} onDismiss={hideDialog}>
              <Dialog.Title>{alertData.title}</Dialog.Title>
              <Dialog.Content>
                <Text variant="bodyMedium">{alertData.massage}</Text>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={hideDialog}>Done</Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>

          <View
            style={{
              flex: 10,
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: "100%",
                backgroundColor: "#493628",
                borderRadius: 20,
                marginVertical: 20,
                padding: 10,

                elevation: 5,
              }}
            >
              <View style={{ alignItems: "center", padding: 5 }}>
                <Icon source="routes" size={38} color={fcolor} />
              </View>

              {/* Dropdown Container */}
              <View style={{ width: "100%", zIndex: 999 }}>
                <Dropdown
                  style={[
                    styles.dropdown,
                    isFocus && { borderColor: "#006769" },
                  ]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={rootList}
                  search
                  maxHeight={300}
                  labelField="name"
                  valueField="id"
                  placeholder={!isFocus ? "Select Route" : "Select Route"}
                  searchPlaceholder="Search Route"
                  confirmSelectItem={true}
                  value={selectRoute}
                  dropdownPosition="top"
                  keyboardAvoiding={false}
                  onFocus={() => setIsFocus(true)}
                  onChange={(item) => {
                    setSelectRoute(item);
                    setIsFocus(false);
                  }}
                  renderLeftIcon={() => (
                    <AntDesign
                      style={styles.icon}
                      color={isFocus ? "#006769" : "black"}
                      name="Safety"
                      size={20}
                    />
                  )}
                  flatListProps={{
                    contentContainerStyle: { paddingTop: 0 },
                    keyboardShouldPersistTaps: "handled",
                  }}
                  itemContainerStyle={{ marginTop: 10 }}
                  // ✅ add adjustFrame to control the dropdown list position
                />
              </View>

              <View style={{ alignItems: "center", marginTop: 10 }}>
                <Button
                  style={{ width: "50%" }}
                  textColor="#074799"
                  buttonColor="#FCC737"
                  icon="routes"
                  mode="contained"
                  elevation={4}
                  compact={true}
                  onPress={changeRoute}
                >
                  Change Route
                </Button>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Index;

const styles = StyleSheet.create({
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: "white",
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
});
