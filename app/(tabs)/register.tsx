import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import AntDesign from "@expo/vector-icons/AntDesign";
import { Dropdown } from "react-native-element-dropdown";
import Spinner from "react-native-loading-spinner-overlay";
import {
    Appbar,
    Button,
    DataTable,
    Dialog,
    Icon,
    Portal,
    Searchbar,
    SegmentedButtons,
    TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../components/config";

const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem("loginData");
    return jsonValue ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Error reading AsyncStorage:", e);
    return null;
  }
};

const Register = () => {
  const [userObj, setUserObg] = useState({
    ContactNo: "07x-xxxxxxx",
    Email: "",
    RepID: "EMPxxxx",
    RepName: "_______________________",
    SalesPerson: {
      ContactNo: "07x-xxxxxxx",
      Email: "",
      EmpNo: "",
      IsAccount: 0,
      IsActive: 1,
      IsSalesPerson: 1,
      IsTec: 0,
      LocationCode: 1,
      Remark: "",
      RepID: "___________",
      RepImage: null,
      RepName: "____________________________",
      RepType: 6,
      Skill: 1,
    },
    password: "___",
    spId: "__________",
    username: "_____________",
  });

  const [spinnerView, setSpinnerView] = useState<boolean>(false);
  const [customerList, setCustomerList] = useState<any>([]);
  const [doneView, setDoneView] = useState<boolean>(false);
  const [doneText, setDoneText] = useState<string>("");
  const [errorView, setErrorView] = useState<boolean>(false);

  const [cusName, setCusName] = useState<string>("");
  const [shopName, setShopName] = useState<string>("");
  const [cusMobile, setcusMobile] = useState<string>("");
  const [shopMobile, setShopMobile] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [creditlimit, setcreditlimit] = useState<string>("0");

  const [type, setType] = useState<string>("");
  const [searchType, setSearchType] = useState<string>("name");

  const [cusNameError, setCusNameError] = useState<boolean>(false);
  const [shopNameError, setShopNameError] = useState<boolean>(false);
  const [cusMobileError, setcusMobileError] = useState<boolean>(false);
  const [shopMobileError, setShopMobileError] = useState<boolean>(false);
  const [addressError, setAddressError] = useState<boolean>(false);
  const [typeError, setTypeError] = useState<boolean>(false);
  const [mainError, setMainError] = useState<boolean>(false);
  const [mainErrorText, setMainErrorText] = useState<string>("");

  const [searchQuery, setSearchQuery] = useState("");
  const [allCustomers, setAllcustomers] = useState([]);
  const [saveCustomerList, setSaveCustomerList] = useState<any>([]);

  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  const [isEditing, setIsEditing] = useState(false); // true when editing
  const [selectptype, setSelectPtype] = useState("");
  const [ptypeList, setPtypeList] = useState([]);
  const [currentRoute, setCurrentRoute] = useState<any>(null);

  useEffect(() => {
    data();
    getCustomer();
    getPaymentType();

    // getAllCustomer();
  }, []);

  const represh = () => {
    setCusName("");
    setShopName("");
    setcusMobile("");
    setShopMobile("");

    setAddress("");
    setType("");
    setcreditlimit("0");
    setSelectPtype("");
    getCustomer();
    setIsEditing(false);
  };
  const [page, setPage] = useState<number>(0);
  const [numberOfItemsPerPageList] = useState([10, 15, 20]);
  const [itemsPerPage, onItemsPerPageChange] = useState(
    numberOfItemsPerPageList[0],
  );

  const from = page * itemsPerPage;
  const to = Math.min((page + 1) * itemsPerPage, allCustomers.length);

  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  const getPaymentType = async () => {
    await axios
      .get(api() + "findData/GetPayment")
      .then(function (response) {
        console.log("PayType", response);
        setPtypeList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  // const getAllCustomer = async () => {

  //     await axios.get(api() + 'findData/getAllCustomers')
  //         .then(function (response) {
  //             setAllcustomers(response.data);
  //             //  console.log('customers', response.data);
  //         })
  //         .catch(function (error) {

  //             console.log(error);
  //         })
  //         ;
  // }

  const data = async () => {
    const loginData = await getData();

    if (loginData && Object.keys(loginData).length > 0) {
      //  console.log('Login data:', loginData);
      setUserObg(loginData);
    } else {
      //  console.log('Login data empty');
      router.navigate("/login");
    }
  };

  const validate = (
    val: string,
    setValue: (v: string) => void,
    setError: (e: boolean) => void,
  ) => {
    // Remove non-digit characters and limit to 10 digits
    const cleaned = val.replace(/[^0-9]/g, "").slice(0, 10);

    setValue(cleaned);

    if (cleaned.length === 10) {
      setError(false); // valid
    } else {
      setError(true); // invalid
    }
  };

  const updateShop = async () => {
    if (!selectedCustomer) {
      setMainError(true);
      setMainErrorText("No customer selected to update.");
      return;
    }

    // Basic field validation (you can expand as needed)
    if (!cusName || !cusMobile || !address) {
      setMainError(true);
      setMainErrorText("Please fill all required fields.");
      return;
    }

    try {
      const route = await getRoute(); // fetch current route if needed

      const payload = {
        CusCode: selectedCustomer.CusCode,
        CusName: cusName,
        MobileNo: cusMobile,
        Address01: address,
        LanLineNo: shopMobile || "", // optional
        RouteId: route?.id, // fallback if route not found
        RespectSign: type,
        haddleBy: userObj.RepID,
      };

      console.log("Updating with payload:", payload);

      await axios.post(api() + "findData/updatecustomer", payload);

      setDoneText("Customer updated successfully");
      setDoneView(true);
      represh(); // reload customer list
    } catch (err) {
      console.error("Update Error:", err);
      setErrorView(true);
      setDoneText("Update failed, try again");
    }
  };

  const registerShop = async () => {
    setSpinnerView(true);

    // Check if the Pay Type is selected
    if (!selectptype) {
      setMainErrorText("*Please select Pay Type");
      setMainError(true);
      setSpinnerView(false);
      return; // Exit the function early if Pay Type is not selected
    }
    if (
      cusName &&
      cusMobile &&
      shopMobile &&
      address &&
      type &&
      userObj.RepID &&
      creditlimit
    ) {
      setMainError(false);

      const arlyCus = customerList.filter((itm: any) => {
        if (itm.CusName === cusName) {
          setMainErrorText(
            "*Shop Name found.can not add same name for two shops",
          );
          setMainError(true);
          return itm;
        } else {
          return null;
        }
      });
      console.log("fdkjbndkjb", arlyCus);
      if (arlyCus.length === 0) {
        console.log("save shop");

        const route = await getRoute();

        const payload = {
          cusName: cusName,
          cusMobile: cusMobile,
          LanLineNo: shopMobile,
          address: address,
          type: type,
          routeId: route.id,
          haddleBy: userObj.RepID,
          creditLimit: creditlimit,
          PayType: selectptype,
        };

        console.log("🚀 Sending payload to API:", payload);
        try {
          await axios.post(api() + "findData/savecustomer", {
            cusName: cusName,
            cusMobile: cusMobile,
            LanLineNo: shopMobile,
            address: address,
            type: type,
            routeId: route.id,
            haddleBy: userObj.RepID,
            creditLimit: creditlimit,
            PayType: selectptype,
          });
          setErrorView(false);
          represh();
          setSpinnerView(false);
          setDoneText("Customer saved Succefull");
          setDoneView(true);
        } catch (error) {
          console.log("Eroors 1", error);

          setSpinnerView(false);
          setErrorView(true);
          setDoneText("try again");
        }
      } else {
        setMainErrorText("*customer early added");
        setMainError(true);
        setSpinnerView(false);
        setErrorView(true);
        setDoneText("*customer erly added");
      }
    } else {
      setMainErrorText("*Check All Feilds");
      setMainError(true);
      setSpinnerView(false);
      setErrorView(true);
      setDoneText("*Check All Feilds");
    }
  };
  const getRoute = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("route");
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.log(e);
    }
  };
  const getCustomer = async () => {
    const route = await getRoute();
    setCurrentRoute(route);
    await axios
      .get(api() + "findData/getCustomers?route=" + route.id)
      .then(function (response) {
        setCustomerList(response.data);
        setSaveCustomerList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const getFirstTwoLetters = (name: any) => {
    return name ? name.substring(0, 2) : "";
  };
  const onDismiss = () => {
    setDoneView(false);
    setErrorView(false);
  };

  function searchVal(val: string) {
    setSearchQuery(val);
    if (val !== "") {
      let data: any = [];

      switch (searchType) {
        case "code":
          data = saveCustomerList.filter((itm: any) => {
            return itm.CusCode == val;
          });
          break;
        case "name":
          data = saveCustomerList.filter((itm: any) => {
            return itm.CusName.toLowerCase().includes(val.toLowerCase());
          });
          break;
        case "mobile":
          data = saveCustomerList.filter((itm: any) => {
            return itm.MobileNo.toLowerCase().includes(val.toLowerCase());
          });
          break;
      }

      console.log("search data is", data);
      setAllcustomers(data);
    } else {
      console.log("empty data");

      setAllcustomers(saveCustomerList);
    }
  }

  return (
    <View className="flex-1 bg-[#E8E7AB]">
      <Spinner
        visible={spinnerView}
        textContent={"Plese wait..."}
        textStyle={{ color: "#FFF" }}
        size={"large"}
        animation="fade"
      />

      <Portal>
        <Dialog
          style={{ backgroundColor: "#117554" }}
          visible={doneView}
          onDismiss={onDismiss}
        >
          <Dialog.Title style={{ color: "#F5F5F5" }}>successful</Dialog.Title>
          <Dialog.Content>
            <Text className="text-white">{doneText}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button labelStyle={{ color: "#F5F5F5" }} onPress={onDismiss}>
              Done
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Portal>
        <Dialog
          style={{ backgroundColor: "#D84040" }}
          visible={errorView}
          onDismiss={onDismiss}
        >
          <Dialog.Title style={{ color: "#F5F5F5" }}>try again</Dialog.Title>
          <Dialog.Content>
            <Text className="text-white">{doneText}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button labelStyle={{ color: "#F5F5F5" }} onPress={onDismiss}>
              Done
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
      <Appbar.Header elevated={true} style={{ backgroundColor: "#006769" }}>
        <Appbar.Content
          titleStyle={{ color: "#F8DE22", fontWeight: "700" }}
          title="Shops"
        />
      </Appbar.Header>
      <ScrollView>
        <SafeAreaView style={{ flex: 1 }}>
          <View className="flex-1 bg-[#E8E7AB] p-2">
            <View
              style={{
                boxShadow:
                  "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
              }}
              className="w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl pb-2 mt-2 p-2"
            >
              <View className="flex flex-row justify-center items-center p-1">
                <View className="border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]">
                  <Icon source="store-plus" size={38} color="#E8E7AB" />
                </View>
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <SegmentedButtons
                  style={{ borderColor: "#11CBD7", marginBottom: 2 }}
                  value={type}
                  onValueChange={(item) => {
                    setType(item);
                  }}
                  buttons={[
                    {
                      value: "Mr",
                      label: "Mr",
                      uncheckedColor: "#fff",
                      icon: "human-male",
                    },
                    {
                      value: "Mis",
                      label: "Mis",
                      uncheckedColor: "#fff",
                      icon: "human-female",
                    },
                    {
                      value: "Miss",
                      label: "Miss",
                      uncheckedColor: "#fff",
                      icon: "human-female-girl",
                    },
                  ]}
                />
                {typeError && (
                  <Text style={{ color: "#E52020" }}>*Please select Title</Text>
                )}
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <TextInput
                  outlineStyle={{ borderColor: "#006769" }}
                  outlineColor="#fff"
                  label="Shop Name"
                  value={cusName}
                  mode="flat"
                  left={<TextInput.Icon color="#006769" icon="store" />}
                  theme={{ colors: { primary: "#006769", outline: "#006769" } }}
                  keyboardType="name-phone-pad"
                  onChangeText={setCusName}
                  error={cusNameError}
                />
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <TextInput
                  outlineStyle={{ borderColor: "#006769" }}
                  outlineColor="#fff"
                  label="Customer Mobile"
                  value={cusMobile}
                  mode="flat"
                  left={<TextInput.Icon color="#006769" icon="cellphone" />}
                  theme={{ colors: { primary: "#006769", outline: "#006769" } }}
                  keyboardType="phone-pad"
                  onChangeText={(text) =>
                    validate(text, setcusMobile, setcusMobileError)
                  }
                  error={cusMobileError}
                />
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <TextInput
                  outlineStyle={{ borderColor: "#006769" }}
                  outlineColor="#fff"
                  label="Shop Contact No"
                  value={shopMobile}
                  mode="flat"
                  left={<TextInput.Icon color="#006769" icon="deskphone" />}
                  theme={{ colors: { primary: "#006769", outline: "#006769" } }}
                  keyboardType="phone-pad"
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, "").slice(0, 10);
                    setShopMobile(cleaned);
                  }}
                />
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <TextInput
                  outlineStyle={{ borderColor: "#006769" }}
                  outlineColor="#fff"
                  label="Address"
                  value={address}
                  mode="flat"
                  left={<TextInput.Icon color="#006769" icon="store-marker" />}
                  theme={{ colors: { primary: "#006769", outline: "#006769" } }}
                  keyboardType="name-phone-pad"
                  onChangeText={setAddress}
                  error={addressError}
                />
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <TextInput
                  label="Credit Limit"
                  value={creditlimit}
                  onChangeText={setcreditlimit}
                  mode="flat"
                  keyboardType="numeric"
                  left={<TextInput.Icon color="#006769" icon="currency-usd" />}
                  outlineColor="#fff"
                  outlineStyle={{ borderColor: "#006769" }}
                  editable={false}
                  theme={{ colors: { primary: "#006769", outline: "#006769" } }}
                />
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <Dropdown
                  style={[styles.dropdown, { borderColor: "#006769" }]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={ptypeList} // Assuming ptypeList is set correctly
                  search
                  maxHeight={300}
                  labelField="payType" // Changed from 'name' to 'payType'
                  valueField="payTypeId" // Changed from 'id' to 'payTypeId'
                  placeholder={"Pay Type"}
                  searchPlaceholder="Payment Type"
                  confirmSelectItem={true}
                  value={selectptype}
                  onChange={(item) => {
                    setSelectPtype(item.payTypeId);
                  }}
                  renderLeftIcon={() => (
                    <AntDesign
                      style={styles.icon}
                      color={"#006769"}
                      name="Safety"
                      size={20}
                    />
                  )}
                />
              </View>

              {mainError && (
                <Text style={{ color: "#E52020" }}>{mainErrorText}</Text>
              )}

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-2"
              >
                <Button
                  elevation={5}
                  buttonColor={isEditing ? "#2196F3" : "#E9762B"}
                  icon={isEditing ? "update" : "store-plus"}
                  mode="contained"
                  onPress={() => {
                    if (isEditing) {
                      updateShop(); // call update function
                    } else {
                      registerShop(); // your existing add function
                    }
                  }}
                >
                  {isEditing ? "Update Shop" : "Register Shop"}
                </Button>
                <Button
                  elevation={5}
                  buttonColor={"#E9762B"}
                  style={{ marginTop: 5 }}
                  icon={"close-circle-outline"}
                  mode="contained"
                  onPress={() => {
                    represh();
                  }}
                >
                  Clear
                </Button>
              </View>
            </View>

            <View
              style={{
                boxShadow:
                  "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
              }}
              className="w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl pb-2 mt-2 p-2"
            >
              <View className="flex flex-row justify-center items-center p-1">
                <View className="border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]">
                  <Icon source="storefront" size={38} color="#E8E7AB" />
                </View>
              </View>

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                <View>
                  <SegmentedButtons
                    style={{ borderColor: "#11CBD7", marginBottom: 4 }}
                    density="small"
                    value={searchType}
                    onValueChange={(item) => {
                      setSearchType(item);
                    }}
                    buttons={[
                      {
                        value: "code",
                        label: "Code",
                        uncheckedColor: "#fff",
                        icon: "barcode",
                      },
                      {
                        value: "name",
                        label: "Name",
                        uncheckedColor: "#fff",
                        icon: "account",
                      },
                      {
                        value: "mobile",
                        label: "Mobile",
                        uncheckedColor: "#fff",
                        icon: "cellphone",
                      },
                    ]}
                  />
                </View>
                <Searchbar
                  placeholder="Search"
                  value={searchQuery}
                  onChangeText={(text) => searchVal(text)}
                  elevation={1}
                  showDivider={true}
                />
              </View>
              <ScrollView className="">
                <ScrollView className="flex flex-row" horizontal={true}>
                  <View
                    style={{
                      boxShadow:
                        "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                    }}
                    className="p-2 bg-slate-50  rounded-lg mt-1 "
                  >
                    <View>
                      <DataTable>
                        <DataTable.Header>
                          <DataTable.Title style={{ width: 100 }}>
                            RespectSign
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Code
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 200 }}>
                            Customer Name
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Mobile No
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Shop Mobile No
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Address
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Route
                          </DataTable.Title>
                        </DataTable.Header>

                        {allCustomers.slice(from, to).map((item: any) => (
                          <DataTable.Row
                            key={item.CusCode}
                            onPress={() => {
                              setSelectedCustomer(item);
                              setCusName(item.CusName); // or DisplayName if preferred
                              setcusMobile(item.MobileNo);
                              setShopMobile(item.LanLineNo); // or LanLineNo if that’s what you're using
                              setAddress(item.Address01);
                              setIsEditing(true);
                            }}
                          >
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.RespectSign}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.CusCode}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 200 }}>
                              {item.DisplayName}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {item.MobileNo}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {item.LanLineNo}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {item.Address01}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {currentRoute?.name}
                            </DataTable.Cell>
                          </DataTable.Row>
                        ))}
                        <DataTable.Pagination
                          page={page}
                          numberOfPages={Math.ceil(
                            allCustomers.length / itemsPerPage,
                          )}
                          onPageChange={(page) => setPage(page)}
                          label={`${from + 1}-${to} of ${allCustomers.length}`}
                          numberOfItemsPerPageList={numberOfItemsPerPageList}
                          numberOfItemsPerPage={itemsPerPage}
                          onItemsPerPageChange={onItemsPerPageChange}
                          showFastPaginationControls
                          selectPageDropdownLabel={"Rows per page"}
                        />
                      </DataTable>
                    </View>
                  </View>
                </ScrollView>
              </ScrollView>
              {mainError && (
                <Text style={{ color: "#E52020" }}>{mainErrorText}</Text>
              )}
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
};

export default Register;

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
  spinnerTextStyle: {
    color: "#FFF",
  },

  // freeFab: {
  //   position: 'absolute',
  //   margin: 16,
  //   right: 0,
  //   bottom: 75,
  // }
});
