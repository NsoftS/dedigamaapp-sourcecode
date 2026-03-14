import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { Appbar, Button, Icon } from "react-native-paper";

import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import axios from "axios";

import api from "../components/config";
import InvoiceList from "../components/invoiceList";

const Recents = () => {
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [value, setValue] = useState(null);

  const fcolor: string = "#E8E7AB";
  const [page, setPage] = React.useState<number>(0);
  const [numberOfItemsPerPageList] = React.useState([5, 10, 15]);
  const [invData, setInvData] = useState<any>([]);
  const [itemsPerPage, onItemsPerPageChange] = React.useState(
    numberOfItemsPerPageList[0],
  );

  const from = page * itemsPerPage;
  const to = Math.min((page + 1) * itemsPerPage, invData.length);

  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const onChange = (event: any, selectedDate: any) => {
    setShow(false);
    if (selectedDate) {
      setDate(selectedDate);
      loadData(selectedDate); // ✅ use the new selected date
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showMode = (currentMode: any) => {
    setShow(true);
  };

  const showDatepicker = () => {
    setShow(true);
  };
  async function loadData(selectedDate: Date = date) {
    try {
      // Format date as YYYY-MM-DD
      const formattedDate = `${selectedDate.getFullYear()}-${String(
        selectedDate.getMonth() + 1,
      ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;

      // 🔽 Retrieve and parse the stored route
      const storedRoute = await AsyncStorage.getItem("route");
      const route = storedRoute ? JSON.parse(storedRoute) : null;
      const routeId = route?.id;
      if (!routeId) {
        console.log("No route ID found. Make sure a route is selected.");
        return;
      }
      console.log(
        "Fetching invoices for date:",
        formattedDate,
        "and route ID:",
        routeId,
      );
      const res = await axios.get(
        `${api()}findData/getResentInv?date=${formattedDate}&uid=1&routeId=${routeId}`,
      );

      if (res && res.data) {
        setInvData(res.data);
      } else {
        console.log("No data received.");
      }
    } catch (error) {
      console.log("Error fetching invoice data:", error);
    }
  }

  const totalAmount = invData.reduce(
    (sum: any, invoice: any) => sum + parseFloat(invoice.netTotal),
    0,
  );

  return (
    <View style={{ flex: 1 }} className=" bg-[#E8E7AB]">
      <SafeAreaView>
        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            display="inline"
            onChange={onChange}
          />
        )}
      </SafeAreaView>
      <Appbar.Header elevated={true} style={{ backgroundColor: "#006769" }}>
        <Appbar.Content
          titleStyle={{ color: "#F8DE22", fontWeight: "700" }}
          title="Recents Invoices"
        />
        <Appbar.Action
          color="#F8DE22"
          icon="web-refresh"
          onPress={() => loadData(date)} // ✅ pass current selected date
        />
      </Appbar.Header>

      <SafeAreaView className="p-2" style={{ flex: 1 }}>
        <View
          style={{
            boxShadow:
              "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
          }}
          className="w-full h-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl"
        >
          <View className="flex flex-row justify-center items-center p-1">
            <View className="border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]">
              <Icon source="file-clock" size={38} color={fcolor} />
            </View>
          </View>

          <View className="flex flex-row justify-center items-center px-4 mt-1">
            <View className="w-full">
              <Button icon="calendar" mode="outlined" onPress={showDatepicker}>
                Date:{date.toLocaleDateString()}
              </Button>
            </View>
          </View>
        </View>
      </SafeAreaView>
      <SafeAreaView className="p-2" style={{ flex: 3 }}>
        <View
          style={{
            boxShadow:
              "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
          }}
          className="w-full h-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl p-2"
        >
          <View className="bg-slate-100 rounded-xl">
            <ScrollView>
              <ScrollView horizontal>
                <InvoiceList data={invData} />
              </ScrollView>
            </ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Recents;

const styles = StyleSheet.create({
  surface: {
    padding: 8,
    width: 100,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    backgroundColor: "#006769",
    padding: 4,
    borderRadius: 5,
    boxShadow:
      "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: "white",
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    borderRadius: 5,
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
  menu: {
    boxShadow:
      "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    borderRadius: 100,
    backgroundColor: "#FFD700",
  },
  selectedButton: {
    backgroundColor: "#FFAC41",
  },
  unselectedButton: {
    backgroundColor: "#fff",
  },
  selectedLabel: {
    color: "#ffffff",
  },
  unselectedLabel: {
    color: "#000",
  },
});
