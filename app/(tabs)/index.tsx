import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import {
  KeyboardAwareFlatList,
  KeyboardAwareScrollView,
} from "react-native-keyboard-aware-scroll-view";
import {
  Appbar,
  Button,
  DataTable,
  Dialog,
  Divider,
  FAB,
  Icon,
  IconButton,
  MD3Colors,
  Modal,
  Portal,
  SegmentedButtons,
  Switch,
  TextInput,
} from "react-native-paper";

import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import axios from "axios";
import * as Haptics from "expo-haptics";
import { Alert, TouchableOpacity } from "react-native";
import Spinner from "react-native-loading-spinner-overlay";
import api from "../components/config";

type TopMessageProps = {
  message: string;
  visible: boolean;
};

const Index = () => {
  type ProductInputs = {
    qty: string;
    free: string;
    amt: string;
    discount: string;
    total?: number;
    isReturn?: boolean;
    returnType?: string | null;
  };

  const [itemInputs, setItemInputs] = useState<{
    [psCode: string]: ProductInputs;
  }>({});

  const [showDropdown, setShowDropdown] = useState(false);
  const [returnModalRowKey, setReturnModalRowKey] = useState<string | null>(
    null,
  );

  const getRowKey = (item: any) => `${item.PSCode}_${item.Price}_${item.Stock}`;

  const fcolor: string = "#E8E7AB";
  const [disType, setDistype] = useState<string>("%");
  const [isFocus, setIsFocus] = useState(false);
  const [paymentType, setPaymentType] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [productSearch, setProductSearch] = useState("");
  const [spinnerView, setSpinnerView] = useState<boolean>(false);
  const [isDiscount, setIsDiscount] = useState<boolean>(false);
  const containerStyle = { padding: 16 };
  const [modelView, setModelView] = useState<boolean>(false);
  const [freeItmModelView, setFreeItemModelView] = useState<boolean>(false);
  const [page, setPage] = React.useState<number>(0);
  const [numberOfItemsPerPageList] = React.useState([5, 15]);
  const [oderModelView, setOderModelView] = useState<boolean>(false);
  const [customerList, setCustomerList] = useState<any>([]);
  const [selectedcustomer, setSelectedCustomer] = useState<any>();
  const [itemsPerPage, onItemsPerPageChange] = React.useState(
    numberOfItemsPerPageList[0],
  );
  const [categoryList, setCategoryList] = useState<any>([
    {
      CategoryCode: 0,
      DepCode: 0,
      Description: "30 DAYS",
      Flag: null,
      SubDepCode: 0,
    },
  ]);
  const [returntypeList, setreturntypeList] = useState<any[]>([]);

  const [category, setCategory] = useState<any>({});
  const [productsList, setProductsList] = useState<any>([]);
  const [productsListCopy, setProductsListCopy] = useState<any>([]);
  const [product, setProduct] = useState<any>({});
  const [isReturnModalVisible, setIsReturnModalVisible] = useState(false);

  const [returntype, setreturntype] = useState(null);

  // product stores the selected id

  const [productByCategory, setProductsBycategory] = useState<any>([]);

  const [isProductSelected, setIsproductSelect] = useState<boolean>(false);
  const [selectedQuantity, setSelkectedQuantity] = useState<string>("");
  const [selectedQuantity2, setSelectedQuantity2] = useState<string>("");

  const [selectedFreeQuantity2, setSelectedFreeQuantity2] =
    useState<string>("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [selectedFreeQuantity, setSelectedFreeQuantity] = useState<string>("");

  const [showConformactions, setShowConformaction] = useState<boolean>(false);
  const [disPresant, setDisPresantage] = useState<string>("");
  const [disAmmount, setDisAmmount] = useState<string>("");
  const [priceLavelList, setPriceLavelList] = useState<any>([]);
  const from = page * itemsPerPage;
  const [priceLavel, setPriceLavel] = useState<any>({});
  const [isReturnItem, setisReturnItem] = useState<any>({});

  const [anyDis, setAnyDis] = useState<string>("");
  const [anyProDis, setAnyProDis] = useState<string>("");
  const [cartItems, setCartItems] = useState<any>([]);
  const [freeItems, setFreeItems] = useState<any>([]);
  const to = Math.min((page + 1) * itemsPerPage, cartItems.length);
  const [visibleError, setVisibleError] = useState<boolean>(false);
  const [alartMsg, setAlertMsg] = useState<string>("");
  const [doneView, setDoneView] = useState<boolean>(false);
  const [doneText, setDoneText] = useState<string>("");
  const [disErrorMsg, setDisErorMsg] = useState<string>("");
  const [disError, setDisEror] = useState<boolean>(false);
  const [cusLock, setCusLock] = useState<boolean>(false);
  const [lockicon, setLockIcon] = useState<string>("lock-open-variant");
  const [isCus, setIsCus] = useState<boolean>(false);
  const [cartTotal, setCarttotal] = useState<number>(0);
  const [cusBtn, setCusBtn] = useState<boolean>(true);
  const [cartProductUnits, setCartProductsUnits] = useState<string>("0");
  const [cartProductCases, setCartProductsCases] = useState<string>("0");
  const [cartDisType, setCartDisType] = useState<string>("%");
  const [cartDisAmount, setCartDisAmount] = useState<string>("0");
  const [cartDisPresantage, setCartDisPresantage] = useState<string>("0");
  const [cartNetTotalAmount, setCartNetTotalAmount] = useState<string>("0");
  const [cartfreeTotalAmount, setCartfreeTotalAmount] = useState<string>("0");
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isProductListVisible, setIsProductListVisible] = useState(false);

  const [prd, setPrd] = useState<string>("0");
  const [cusError, setCusError] = useState<boolean>(false);
  const [isFreeItm, setIsFreeItm] = useState<boolean>(false);
  const [freeItemTotalValue, setFreeItemTotalValue] = useState(0);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [editQuantity, setEditQuantity] = useState("");
  const [editFreeQty, setEditFreeQty] = useState("");
  // const [editAnyDis, setEditAnyDis] = useState('');
  const [editDisAmo, setEditDisAmo] = useState("");
  const [editDisPre, setEditDisPre] = useState("");
  const [isReturn, setIsReturn] = useState(false);
  const [returnValue, setReturnValue] = useState(0); // holds 1 or 0
  const scrollRef = useRef<KeyboardAwareScrollView>(null);

  const paymenttypeRef = useRef("");
  const stockRef = useRef(0);
  const priceRef = useRef<string>();

  const disPreRef = useRef<string>();
  const disPreProRef = useRef<string>();
  const disAmoRef = useRef<string>();
  const disAmoProRef = useRef<string>();
  const totalProductRef = useRef<string>();
  const totalProductDisRef = useRef<string>("0");
  const qunErrorText = useRef<string>("");
  const freequnErrorText = useRef<string>("");

  const isQun = useRef<boolean>(false);
  const isFreeQun = useRef<boolean>(false);

  const isSellingPrice = useRef<boolean>(true);
  const cusOutStanding = useRef<string>("0.00");
  const creditLimit = useRef<string>("0.00");
  const avaiableLimit = useRef<string>("0.00");
  const disErrorRef = useRef<boolean>(false);
  const disErrorAlertRef = useRef<string>("");

  const [freePage, setFreePage] = useState<number>(0);
  const [freeItemsPerPage, setFreeItemsPerPage] = useState<number>(5);
  const freeFrom = freePage * freeItemsPerPage;
  const freeTo = Math.min((freePage + 1) * freeItemsPerPage, freeItems.length);

  const filteredProducts = productByCategory.filter((item: ProductItem) =>
    `${item.ShowName} ${item.PSCode}`
      .toLowerCase()
      .includes(productSearch.toLowerCase()),
  );
  const resetStates = () => {
    setSpinnerView(true);
    setDistype("%");
    setIsFocus(false);
    setPaymentType("");
    setPrice("");
    setSpinnerView(false);
    setIsDiscount(false);
    setModelView(false);
    setPage(0);
    setOderModelView(false);
    setCustomerList([]);
    setSelectedCustomer(undefined);
    onItemsPerPageChange(numberOfItemsPerPageList[0]);
    setCategoryList([
      {
        CategoryCode: 0,
        DepCode: 0,
        Description: "30 DAYS",
        Flag: null,
        SubDepCode: 0,
      },
    ]);
    setCategory({});
    setProductsList([]);
    setProductsListCopy([]);
    setProduct({});
    setProductsBycategory([]);
    setIsproductSelect(false);
    setSelkectedQuantity("");
    setSelectedFreeQuantity("");
    setShowConformaction(false);
    setDisPresantage("");
    setDisAmmount("");
    setPriceLavelList([]);
    setPriceLavel({});
    setAnyDis("");
    setAnyProDis("");
    setCartItems([]);
    setVisibleError(false);
    setAlertMsg("");
    setDoneView(false);
    setDoneText("");
    setDisErorMsg("");
    setDisEror(false);
    setCusLock(false);
    setLockIcon("lock-open-variant");
    setIsCus(false);
    setCarttotal(0);
    setCusBtn(true);
    setCartProductsUnits("0");
    setCartProductsCases("0");
    setCartDisType("%");
    setCartDisAmount("0");
    setCartDisPresantage("0");
    setCartNetTotalAmount("0");
    setPrd("0");
    setFreeItems([]);
    getProducts();
    getCategory();
    getCustomer();
    getPriceLavel();

    // Reset refs
    paymenttypeRef.current = "";
    stockRef.current = 0;
    priceRef.current = undefined;
    disPreRef.current = undefined;
    disPreProRef.current = undefined;
    disAmoRef.current = undefined;
    disAmoProRef.current = undefined;
    totalProductRef.current = undefined;
    totalProductDisRef.current = "0";
    qunErrorText.current = "";
    freequnErrorText.current = "";
    isQun.current = false;
    isFreeQun.current = false;
    isSellingPrice.current = true;
    cusOutStanding.current = "0.00";
    creditLimit.current = "0.00";
    avaiableLimit.current = "0.00";
    disErrorRef.current = false;
    disErrorAlertRef.current = "";

    getCategory();
    getProducts();
    getCustomer();
    getPriceLavel();

    setSpinnerView(false);
  };

  const selectFreeProduct = () => {
    setIsFreeItm(!isFreeItm);
  };

  const onDiscount = () => setIsDiscount(!isDiscount);
  const onCloseeModel = () => {
    setModelView(false);
  };

  const onCloseeFreeModel = () => {
    setFreeItemModelView(false);
  };

  useEffect(() => {
    setAnyProDis("");
    disPreProRef.current = "";
    disAmoProRef.current = "";
    totalProductDisRef.current = "";
  }, [disType]);

  useEffect(() => {
    if (cartItems.length > 0) {
      let cartTotalVal = 0;
      cartItems.forEach((ele: any) => {
        cartTotalVal = cartTotalVal + Number(ele.total);
      });
      setCarttotal(cartTotalVal);
    }
  }, [cartItems]);

  useEffect(() => {
    setFreeItemTotalValue(0);
  }, [freeItems]);

  const clearDis = () => {
    setDisAmmount("");
  };

  const clearPro = () => {
    setProduct("");
  };
  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  useEffect(() => {
    getCategory();

    getProducts();
    getCustomer();
    getPriceLavel();
  }, []);

  useEffect(() => {
    setDisPresantage("");
  }, [disAmmount]);

  useEffect(() => {
    productReset();
  }, [priceLavel]);

  function productReset() {
    // setCategory({});
    setProduct({});
    // setProductsBycategory([]);
    setIsproductSelect(false);
    setPrice("");

    // setProduct('');
    setPaymentType("");
    priceRef.current = "";
    setSelkectedQuantity("");
    setSelectedFreeQuantity("");

    setSelectedQuantity2("");
    setSelectedFreeQuantity2("");

    setDisAmmount("");
    setDisPresantage("");
    setIsDiscount(false);
    disAmoRef.current = "";
    disPreRef.current = "";
    setAnyDis("");
    paymenttypeRef.current = "0";
    stockRef.current = 0;
    setCartProductsUnits("0");
    setCartProductsCases("0");
    setPrd("0");

    setIsReturn(false);
    setreturntype(null);
  }

  const showQunUpdate = () => setShowConformaction(true);
  const hideQunUpdate = () => setShowConformaction(false);
  const showOderModel = () => setOderModelView(true);
  const onCloseOdereModel = () => setOderModelView(false);

  const selectProduct = (item: any) => {
    setProduct(item);

    setPrice("");
    setPaymentType("");
    priceRef.current = "";
    setSelkectedQuantity("");
    setSelectedFreeQuantity("");
    setDisAmmount("");
    setDisPresantage("");
    setIsDiscount(false);
    disAmoRef.current = "";
    disPreRef.current = "";
    setAnyDis("");
  };

  const conformOder = () => {
    setCartDisType("%");
    setCartDisAmount("0");
    setCartDisPresantage("0");
    setCartNetTotalAmount(cartTotal.toString());

    showOderModel();
  };
  const selectedCategory = (selectCategory: any) => {
    setCategory(selectCategory);

    if (priceLavel) {
      const categoryProducts = productsList.filter((itm: any) => {
        return itm.CategoryCode === selectCategory.DepCode;
      });
      const priceTypeProducts = categoryProducts.filter((itm: any) => {
        return itm.PL_No === priceLavel.PL_No;
      });
      setProductsBycategory(priceTypeProducts);
      setSpinnerView(false);
    } else {
      console.log("select price Level");
    }
  };

  const getCategory = async () => {
    await axios
      .get(api() + "findData/getCategorys")
      .then(function (response) {
        setCategoryList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const getReturnTypes = async () => {
    await axios
      .get(api() + "findData/GetReturnTypes")
      .then(function (response) {
        console.log("return types", response);

        setreturntypeList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  useEffect(() => {
    getReturnTypes();
  }, []);

  const getPriceLavel = async () => {
    await axios
      .get(api() + "findData/GetPriceLavel")
      .then(function (response) {
        setPriceLavelList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  interface Product {
    CategoryCode: number;
    ProductCode: string;
    Prd_AppearName: string;
    ShowName: string;
    Price: string;
    Stock: string;
    UnitCost: string;
  }
  const getProducts = async () => {
    try {
      const response = await axios.get<Product[]>(
        api() + "findData/getProducts",
      );

      const uniqueProducts = [
        ...new Map(
          response.data.map((item: Product) => [item.ProductCode, item]),
        ).values(),
      ];

      const sortedProducts = uniqueProducts.sort((a, b) =>
        a.Prd_AppearName.localeCompare(b.Prd_AppearName),
      );
      console.log(sortedProducts);
      setProductsList(sortedProducts);
      setProductsListCopy(sortedProducts);
    } catch (error) {
      console.log(error);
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
    console.log(route.id);
    await axios
      .get(api() + "findData/getCustomers?route=" + route.id)
      .then(function (response) {
        setCustomerList(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const isUnit = (type: any) => {
    console.log("selkected product", product);
    if (Object.keys(product).length > 0) {
      setPaymentType(type);
      setIsproductSelect(false);
      const price = Number(product.Price) || 0;
      const stock = Number(product.Stock) || 0;
      const upc = Number(product.Prd_Upc) || 0;

      switch (type) {
        case "UNIT":
          //  console.log('selected unit');
          paymenttypeRef.current = "UNIT";
          stockRef.current = stock;
          setSelkectedQuantity("1");

          setPrice(price.toFixed(2).toString());

          priceRef.current = price.toFixed(2);

          break;

        case "CASE":
          // console.log('selected case');
          stockRef.current = Number((stock / upc).toFixed());
          paymenttypeRef.current = "CASE";
          let casePrice = price * upc;
          setSelkectedQuantity("1");

          setPrice(casePrice.toFixed(2).toString());
          priceRef.current = casePrice.toFixed(2);
          break;

        default:
          break;
      }

      const searchItm = product.PSCode;
      //  console.log('')

      const findIncart = cartItems.filter(
        (itm: any) => itm.product.PSCode === searchItm,
      );
      // console.log('findIncart', findIncart);

      findIncart.forEach((element: any) => {
        if (element.paymentType === "UNIT") {
          // console.log('arly cart unit qun', element.quantity);
          setCartProductsUnits(element.quantity.toString());
        }

        if (element.paymentType === "CASE") {
          //  console.log('arly cart case qun', element.quantity);
          //   console.log('prd ', element.product.Prd_Upc);
          setCartProductsCases(element.quantity.toString());
          setPrd(element.product.Prd_Upc);
        }
      });
    } else {
      setIsproductSelect(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setPaymentType("");
    }

    console.log("cartItems", cartItems);
    if (cartItems.length > 0) {
      console.log("cartItems is empty");
    } else {
      const searchItmName = product.ShowName;
      const findIncart = cartItems.find(
        (itm: any) => itm.product.ShowName === searchItmName,
      );

      console.log("cartItems", cartItems);
    }
  };

  const handleDiscountAmountChange = (text: string) => {
    setEditDisAmo(text);

    const disAmount = parseFloat(text) || 0;
    const qty = parseInt(editQuantity) || 0;
    const price = parseFloat(selectedItem?.product?.Price || "0");

    const totalPrice = qty * price;

    // 👉 Calculate discount percentage based on new amount
    const newPercent =
      totalPrice > 0 ? ((disAmount / totalPrice) * 100).toFixed(2) : "0";

    // 👉 Calculate new total
    let totalAfterDiscount = totalPrice - disAmount;
    totalAfterDiscount -= (totalAfterDiscount * parseFloat(newPercent)) / 100;

    if (totalAfterDiscount < 0) totalAfterDiscount = 0;

    // 👉 Update states
    setEditDisPre(newPercent); // update the % field too

    setCartNetTotalAmount(totalAfterDiscount.toFixed(2)); // Update total
  };

  const handleQuantityChange = (text: string) => {
    setEditQuantity(text);

    const qty = parseInt(text) || 0;
    const price = parseFloat(selectedItem?.product?.Price || "0");
    const disAmount = parseFloat(editDisAmo || "0");

    const totalPrice = qty * price;

    // 👉 Recalculate discount percentage from amount
    const newDisPercent =
      totalPrice > 0 ? ((disAmount / totalPrice) * 100).toFixed(2) : "0";

    // 👉 Apply both discount amount and new percent to get final total
    let totalAfterDiscount = totalPrice - disAmount;
    totalAfterDiscount -=
      (totalAfterDiscount * parseFloat(newDisPercent)) / 100;

    if (totalAfterDiscount < 0) totalAfterDiscount = 0;

    // 👉 Update states
    setEditDisPre(newDisPercent);
    setCartNetTotalAmount(totalAfterDiscount.toFixed(2)); // Update total
  };

  const calculateRowTotal = (
    item: { product: { Price: string } },
    qty: number,
    disAmo: string | undefined,
    disPre: string | undefined,
  ) => {
    const price = parseFloat(item.product.Price);
    const quantity = qty;

    let baseTotal = price * quantity;

    // Convert discount amount and percent to numbers, default to 0
    const discountAmount = parseFloat(disAmo || "0");
    const discountPercent = parseFloat(disPre || "0");

    // Apply discount amount first
    baseTotal -= discountAmount;

    // Then apply discount percent on the remaining
    // baseTotal -= (baseTotal * discountPercent) / 100;

    // Prevent negative total
    if (baseTotal < 0) baseTotal = 0;

    // Round to 2 decimals
    return baseTotal.toFixed(2);
  };

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setEditQuantity(item.quantity.toString());
    setEditFreeQty(item.freeqty.toString());
    // setEditAnyDis(item.anyDis?.toString() || '');
    setEditDisAmo(item.disAmo?.toString() || "");
    setEditDisPre(item.disPre?.toString() || "");
    setEditModalVisible(true);
  };

  function discount(dis: string) {
    if (Number(priceRef.current) >= 0) {
      //   console.log("priceREf", priceRef.current);

      if (disType === "%") {
        if (Number(dis) <= 100) {
          setAnyDis(dis);
          disPreRef.current = dis;
          let disAmmount =
            (Number(priceRef.current) * Number(dis)) / Number(100);
          //console.log('dis value is', disAmmount);
          disAmoRef.current = disAmmount.toString();

          totalProductRef.current = (
            Number(priceRef.current) - Number(disAmmount)
          ).toFixed(2);
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          console.log("discount ammount can`t over 100%");
        }
      } else {
        if (Number(dis) <= Number(priceRef.current)) {
          setAnyDis(dis);

          setDisAmmount(dis);
          disAmoRef.current = dis;
          let disPresantage =
            (Number(dis) / Number(priceRef.current)) * Number(100);
          // console.log(disPresantage);
          disPreProRef.current = disPresantage.toFixed(2).toString();
          disPreRef.current = disPresantage.toFixed(2).toString();
          totalProductRef.current = (
            Number(priceRef.current) - Number(dis)
          ).toFixed(2);
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          console.log("Discount ammount can`t over total product amount");
        }
      }
    }
  }

  function discountAllProduct(dis: string) {
    if (Number(cartTotal) >= 0) {
      if (cartDisType === "%") {
        if (Number(dis) <= 100) {
          setAnyProDis(dis);
          setCartDisPresantage(dis);
          disPreProRef.current = dis;
          let disAmmount = (Number(cartTotal) * Number(dis)) / Number(100);
          //     console.log('dis value is', disAmmount);

          disAmoProRef.current = disAmmount.toString();
          setCartDisAmount(disAmmount.toString());

          const netTtl = (Number(cartTotal) - Number(disAmmount)).toString();
          setCartNetTotalAmount(netTtl);
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          console.log("discount ammount can`t over 100%");
        }
      } else {
        if (Number(dis) <= Number(cartTotal)) {
          setAnyProDis(dis);

          setCartDisAmount(dis);
          disAmoProRef.current = dis;
          let disPresantage = (Number(dis) / Number(cartTotal)) * Number(100);
          //   console.log(disPresantage);
          setCartDisPresantage(disPresantage.toFixed(2).toString());
          const netAmount = (Number(cartTotal) - Number(dis)).toString();
          totalProductDisRef.current = netAmount;
          setCartNetTotalAmount(netAmount);
        } else {
          setCartDisType("%");
          setCartDisAmount("0");
          setCartDisPresantage("0");
          setAnyProDis("0");
          setCartNetTotalAmount(cartTotal.toString());
          disErrorRef.current = true;
          disErrorAlertRef.current =
            "Discount ammount can`t over total product amount";
          setDisEror(true);
          //   console.log('dis ammount can`t over total product amount');

          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          setVisibleError(true);
        }
      }
    }
  }

  function sellingPriceFromfreeQun(qun: string) {
    setSelectedFreeQuantity(qun);

    // if (qun && Number(qun) >= 0 && Number(price) >= 0) {
    //   if (Number(qun) > Number(stockRef.current)) {
    //     isFreeQun.current = true;

    //     freequnErrorText.current = 'Not enough quantity'
    //     Haptics.notificationAsync(
    //       Haptics.NotificationFeedbackType.Error
    //     )

    //   } else {
    //     // isQun.current = false;
    //     // let proQunPrice = Number(price) * Number(qun);

    //     // priceRef.current = proQunPrice.toFixed(2).toString()
    //   }
    // } else {
    //   // priceRef.current = '';
    // }
  }

  function sellingPriceFromQun(qun: string) {
    setSelkectedQuantity(qun);

    const quantityNum = Number(qun);
    const priceNum = Number(price);

    // Check if input is a valid number
    if (qun && !isNaN(quantityNum) && !isNaN(priceNum)) {
      // If quantity is negative, skip stock check (or handle your own business logic)
      if (quantityNum >= 0) {
        if (quantityNum > Number(stockRef.current)) {
          isQun.current = true;
          qunErrorText.current = "Not enough quantity";
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        } else {
          isQun.current = false;
        }
      } else {
        // For negative quantities, you might want to reset error or add your own logic
        isQun.current = false;
        qunErrorText.current = "";
      }

      // Calculate the price * quantity regardless of positive or negative quantity
      let proQunPrice = priceNum * quantityNum;

      priceRef.current = proQunPrice.toFixed(2);
    } else {
      priceRef.current = "";
      isQun.current = false;
      qunErrorText.current = "";
    }
  }

  function sellingPriceFromQun2(qun: string) {
    setSelectedQuantity2(qun); // store raw user input

    const quantityNum = parseFloat(qun);
    const priceNum = parseFloat(price);

    if (qun.trim() !== "" && !isNaN(quantityNum) && !isNaN(priceNum)) {
      if (quantityNum > Number(stockRef.current)) {
        isQun.current = true;
        qunErrorText.current = "Not enough quantity";
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } else {
        isQun.current = false;
      }
      priceRef.current = (priceNum * quantityNum).toFixed(2);
    } else {
      priceRef.current = "";
      isQun.current = false;
      qunErrorText.current = "";
    }
  }

  const addToCart = () => {
    if (isReturn) {
      if (!returntype || returntype === "") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        setAlertMsg("Please select a valid return type (Damage or Expire)");
        setVisibleError(true);
        return; // Stop here, don't add to cart
      }
    }
    if (selectedcustomer) {
      if (
        priceLavel &&
        product &&
        paymentType &&
        selectedQuantity &&
        priceRef.current
      ) {
        if (
          Number(product.Stock) >= Number(selectedQuantity) &&
          Number(product.Stock) > 0
        ) {
          if (isFreeItm) {
            // const freeitm = {
            //     priceLavel: priceLavel,
            //     product: product,
            //     paymentType: paymenttypeRef.current,
            //     quantity: selectedQuantity,
            //     price: priceRef.current,
            //     disType: "Free Item",
            //     total: 0
            //   }
            // freeItemSet(freeitm);
            //  productReset();
          } else {
            if (isDiscount) {
              if (anyDis) {
                const cartItm = {
                  priceLavel: priceLavel,
                  product: product,
                  paymentType: paymenttypeRef.current,
                  quantity: selectedQuantity,
                  freeqty: selectedFreeQuantity,
                  price: priceRef.current,
                  isDiscount: isDiscount,
                  disType: disType,
                  anyDis: anyDis,
                  disAmo: disAmoRef.current,
                  disPre: disPreRef.current,
                  total: isItemDiscount(priceRef.current),
                  isReturn: isReturn ? 1 : 0,
                  Type: returntype,
                };

                setCart(cartItm);

                productReset();
              } else {
                disErrorRef.current = true;
              }
            } else {
              const cartItm = {
                priceLavel: priceLavel,
                product: product,
                paymentType: paymentType,
                quantity: selectedQuantity,
                freeqty: selectedFreeQuantity,
                price: priceRef.current,
                isDiscount: false,
                disType: "",
                anyDis: "",
                disAmo: "",
                disPre: "",
                total: priceRef.current,
                isReturn: isReturn ? 1 : 0,
                Type: returntype,
              };

              setCart(cartItm);
              productReset();
            }
          }
        } else {
          // isQun.current = true;
          // qunErrorText.current = 'Stock not available'
          // Haptics.notificationAsync(
          //   Haptics.NotificationFeedbackType.Warning)
        }
      } else {
        if (!product) {
          setIsproductSelect(true);
        }

        if (!selectedQuantity) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

          isQun.current = true;
          qunErrorText.current = "Enter Quantity";
        }
      }
    } else {
      setIsCus(true);
    }
  };
  const addToCart2 = (product: any, inputValues: ProductInputs) => {
    // 🔹 Validate Return
    if (
      inputValues.isReturn &&
      (!inputValues.returnType || inputValues.returnType === "")
    ) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setAlertMsg("Please select a valid return type (Damage or Expire)");
      setVisibleError(true);
      return;
    }

    // 🔹 Validate Customer
    if (!selectedcustomer) {
      Alert.alert("⚠️ Warning", "Please Select customer first");
      return;
    }

    const qty = Number(inputValues.qty || 0);
    const freeqty = Number(inputValues.free || 0);
    const price = Number(product?.Price || 0);
    const amtDiscount = Number(inputValues.amt || 0);
    const percentDiscount = Number(inputValues.discount || 0);

    if (!product) {
      setIsproductSelect(true);
      return;
    }
    if (qty <= 0 && freeqty <= 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      isQun.current = true;
      qunErrorText.current = "Enter Quantity or Free Qty";
      return;
    }

    if (inputValues.isReturn && freeqty > 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert(
        "⚠️ Invalid Return",
        "Free items cannot be returned. Please remove Free Qty.",
      );
      return;
    }

    if (!priceLavel || !price) {
      console.log("Missing values: ", { priceLavel, paymentType, price });
      return;
    }

    // 🔹 Stock validation
    // if (Number(product.Stock) < qty || Number(product.Stock) <= 0) {
    //   Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    //   Alert.alert(
    //     "Stock Not Available",
    //     `Requested qty: ${qty}, available: ${product.Stock}`,
    //     [{ text: "OK", onPress: () => console.log("OK pressed") }],
    //   );
    //   return;
    // }

    // if (Number(product.Stock) < freeqty || Number(product.Stock) <= 0) {
    //   Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    //   Alert.alert(
    //     "Stock Not Available",
    //     `Requested qty: ${qty}, available: ${product.Stock}`,
    //     [{ text: "OK", onPress: () => console.log("OK pressed") }],
    //   );
    //   return;
    // }

    // ✅ Calculate total with discount
    // ✅ Calculate total with discount
    let total = 0;

    if (!inputValues.isReturn) {
      total = price * qty;
      total -= amtDiscount;
      // total -= (total * percentDiscount) / 100;  // optional
    }

    const cartItm: any = {
      priceLavel,
      product,
      paymentType: paymenttypeRef.current,
      quantity: qty,
      freeqty,
      price,
      isDiscount: amtDiscount > 0 || percentDiscount > 0,
      disType: percentDiscount > 0 ? "%" : amtDiscount > 0 ? "AMT" : null,
      anyDis: amtDiscount > 0 || percentDiscount > 0,
      disAmo: amtDiscount,
      disPre: percentDiscount,
      total: Number(total.toFixed(2)),
      isReturn: inputValues.isReturn ? 1 : 0, // <-- row-specific
      Type: inputValues.returnType || null,
    };

    // 🔹 Free item
    if (isFreeItm) {
      cartItm.freeqty = freeqty;
    }

    setCart2(cartItm);
    productReset();
  };

  function isItemDiscount(price: string) {
    disType || anyDis;
    const amount = Number(price);
    const dis = Number(anyDis);
    if (isDiscount) {
      if (disType === "%") {
        const disPrasant = Number(anyDis);

        const disAmount = (amount * dis) / 100;
        const discount = (amount - disAmount).toString();
        return discount;
      } else {
        const netAmount = amount - dis;
        return netAmount.toString();
      }
    } else {
      return price;
    }
  }

  function setCart(cartItm: any) {
    setSpinnerView(true);

    if (cartItems.length === 0) {
      // First item in cart
      setCarttotal(cartItm.total);
      setCartItems([cartItm]);
      removeStock();
      setDoneText("Item Add to cart");

      setDoneView(true);
      setTimeout(() => setDoneView(false), 50);
    } else {
      const searchItmName = cartItm.product.ShowName;
      const findIncart = cartItems.find(
        (itm: any) =>
          itm.product.ShowName === searchItmName &&
          itm.paymentType === cartItm.paymentType &&
          itm.isReturn === cartItm.isReturn,
      );

      if (findIncart) {
        // We are updating an existing matching item
        const stock = Number(findIncart.product.Stock);

        const updateCart = cartItems.map((itm: any) => {
          if (
            itm.product.ShowName === cartItm.product.ShowName &&
            itm.paymentType === cartItm.paymentType &&
            itm.isReturn === cartItm.isReturn
          ) {
            const newQuantity = Number(itm.quantity) + Number(cartItm.quantity);

            if (
              itm.isDiscount === cartItm.isDiscount &&
              itm.anyDis === cartItm.anyDis &&
              itm.disAmo === cartItm.disAmo &&
              itm.disPre === cartItm.disPre
            ) {
              if (newQuantity > stock) {
                setAlertMsg("Cannot add more than available stock!");
                setVisibleError(true);
                Haptics.notificationAsync(
                  Haptics.NotificationFeedbackType.Error,
                );
                return itm;
              } else {
                removeStock();
                // ✅ Just update state
                setDoneText("Item Update");
                setDoneView(true);
                setTimeout(() => setDoneView(false), 50);

                const ttl: number = Number(cartTotal) + Number(itm.total);
                setCarttotal(ttl);
                return {
                  ...itm,
                  quantity: newQuantity,
                  total: Number(itm.total) + Number(cartItm.total),
                };
              }
            } else {
              setAlertMsg(
                "Not compatible with previously entered product discounts.",
              );
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Warning,
              );
              setVisibleError(true);
              return itm;
            }
          }
          return itm;
        });

        setCartItems(updateCart);
      } else {
        // No matching item found → Add as new
        removeStock();
        // ✅ Just update state
        setDoneText("Item added to cart");
        setDoneView(true);
        setTimeout(() => setDoneView(false), 50);

        const ttl: number = Number(cartTotal) + Number(cartItm.total);
        setCarttotal(ttl);
        setCartItems([...cartItems, cartItm]);
      }
    }

    setSpinnerView(false);
  }
  function setCart2(cartItm: any) {
    setSpinnerView(true);

    if (cartItems.length === 0) {
      // First item in cart
      setCarttotal(cartItm.total);
      setCartItems([cartItm]);
      removeStock();
      setDoneText("Item Add to cart");

      setDoneView(true);
      setTimeout(() => setDoneView(false), 1000);
    } else {
      const searchItmName = cartItm.product.ShowName;
      const findIncart = cartItems.find(
        (itm: any) =>
          itm.product.ShowName === searchItmName &&
          itm.paymentType === cartItm.paymentType &&
          itm.isReturn === cartItm.isReturn,
      );

      if (findIncart) {
        // We are updating an existing matching item
        const stock = Number(findIncart.product.Stock);

        const updateCart = cartItems.map((itm: any) => {
          if (
            itm.product.ShowName === cartItm.product.ShowName &&
            itm.paymentType === cartItm.paymentType &&
            itm.isReturn === cartItm.isReturn
          ) {
            const newQuantity = Number(itm.quantity) + Number(cartItm.quantity);
            const newFreeQty =
              Number(itm.freeqty || 0) + Number(cartItm.freeqty || 0);
            if (
              itm.isDiscount === cartItm.isDiscount &&
              itm.anyDis === cartItm.anyDis &&
              itm.disAmo === cartItm.disAmo &&
              itm.disPre === cartItm.disPre
            ) {
              if (newQuantity > stock) {
                setAlertMsg("Cannot add more than available stock!");
                setVisibleError(true);
                Haptics.notificationAsync(
                  Haptics.NotificationFeedbackType.Error,
                );
                return itm;
              } else {
                removeStock();
                // ✅ Just update state
                setDoneText("Item Update");
                setDoneView(true);
                setTimeout(() => setDoneView(false), 1000);

                const ttl: number = Number(cartTotal) + Number(itm.total);
                setCarttotal(ttl);
                return {
                  ...itm,
                  quantity: newQuantity,
                  freeqty: newFreeQty,
                  total: Number(itm.total) + Number(cartItm.total),
                };
              }
            } else {
              setAlertMsg(
                "Not compatible with previously entered product discounts.",
              );
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Warning,
              );
              setVisibleError(true);
              return itm;
            }
          }
          return itm;
        });

        setCartItems(updateCart);
      } else {
        // No matching item found → Add as new
        removeStock();
        // ✅ Just update state
        setDoneText("Item added to cart");
        setDoneView(true);
        setTimeout(() => setDoneView(false), 1000);

        const ttl: number = Number(cartTotal) + Number(cartItm.total);
        setCarttotal(ttl);
        setCartItems([...cartItems, cartItm]);
      }
    }

    setSpinnerView(false);
  }
  type ProductItem = {
    PSCode: string;
    ShowName: string;
    Price: number | string;
  };
  const flatListRef = useRef<any>(null);

  const renderRow = ({ item }: { item: ProductItem }) => {
    const rowKey = getRowKey(item);

    const inputValues = itemInputs[rowKey] || {
      qty: "",
      free: "",
      amt: "",
      discount: "",
      isReturn: false,
    };

    const price = Number(item.Price) || 0;
    const qty = Number(inputValues.qty) || 0;
    const free = Number(inputValues.free) || 0;
    const amtDiscount = Number(inputValues.amt) || 0;
    const isReturn = !!inputValues.isReturn;

    // Calculate total
    const total = qty > 0 ? price * qty - amtDiscount : 0;

    // Disable logic
    const isFreeOnly = qty === 0 && free > 0;
    const disableAmt = isFreeOnly || isReturn;
    const disableDiscount = isFreeOnly || isReturn;
    const handlePaste = (e: React.ClipboardEvent) => {
      e.preventDefault();
    };
    return (
      <View key={rowKey} style={styles.itemContainer}>
        <Text style={styles.itemTitle}>{item.ShowName}</Text>

        <View style={styles.inputRow}>
          <View style={styles.leftInputs}>
            <TextInput
              style={styles.smallInput}
              placeholder="Qty"
              keyboardType="number-pad"
              value={inputValues.qty}
              onChangeText={(text) =>
                handleInputChange(rowKey, "qty", text, price)
              }
              contextMenuHidden={true}
            />

            <TextInput
              style={styles.smallInput}
              placeholder="Free"
              keyboardType="number-pad"
              value={inputValues.free}
              onChangeText={(text) =>
                handleInputChange(rowKey, "free", text, price)
              }
              contextMenuHidden={true}
            />

            <TextInput
              style={[
                styles.smallInput,
                disableAmt && { backgroundColor: "#e0e0e0" },
              ]}
              placeholder="Amt"
              keyboardType="number-pad"
              editable={!disableAmt}
              value={inputValues.amt}
              onChangeText={(text) =>
                handleInputChange(rowKey, "amt", text, price)
              }
              contextMenuHidden={true}
            />

            <TextInput
              style={[
                styles.smallInput,
                disableDiscount && { backgroundColor: "#e0e0e0" },
              ]}
              placeholder="%"
              keyboardType="number-pad"
              editable={!disableDiscount}
              value={inputValues.discount}
              onChangeText={(text) =>
                handleInputChange(rowKey, "discount", text, price)
              }
              contextMenuHidden={true}
            />
          </View>

          {/* Return Switch */}
          <View style={{ justifyContent: "center", marginLeft: 20 }}>
            <Switch
              value={isReturn && (qty > 0 || free > 0)}
              onValueChange={(val) => {
                const canReturn = qty > 0 || free > 0;

                setItemInputs((prev) => {
                  const updatedRow = {
                    ...inputValues,
                    isReturn: val && canReturn,
                  };

                  if (val && canReturn) {
                    updatedRow.amt = "";
                    updatedRow.discount = "";
                    setReturnModalRowKey(rowKey);
                  }

                  return { ...prev, [rowKey]: updatedRow };
                });
              }}
            />
            <Text style={{ fontSize: 8, textAlign: "center" }}>Return</Text>
          </View>

          {/* Add Button */}
          <TouchableOpacity
            style={styles.plusButton}
            onPress={() => {
              // if (!qty && !free && !amtDiscount && !inputValues.discount) {
              //   Alert.alert(
              //     '⚠️ Warning',
              //     'Please enter at least one value (Qty, Free, Amt or Discount)'
              //   );
              //   return;
              // }

              addToCart2(item, inputValues);

              setItemInputs((prev) => ({
                ...prev,
                [rowKey]: {
                  qty: "",
                  free: "",
                  amt: "",
                  discount: "",
                  isReturn: false,
                },
              }));
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
              +
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row", marginTop: 5 }}>
          <Text style={{ fontWeight: "bold", marginRight: 10 }}>
            Total: {total.toFixed(2)}
          </Text>
          {/* <Text style={{ fontWeight: 'bold',color :'red' }}>
    Available Stock: {total.toFixed(2)}
  </Text> */}
        </View>
      </View>
    );
  };

  function freeItemSet(freeItm: any) {
    setSpinnerView(true);

    let freeitemsCount = freeItems.length;

    if (freeitemsCount <= 0) {
      setFreeItems([freeItm]);
      removeStock();
      setDoneView(true);
      setSpinnerView(false);
      setDoneText("Item Add to cart");
      setIsFreeItm(false);

      //return;
    }

    console.log("free item yj", freeItems);
    const searchItmName = freeItm.product.ShowName;

    const findIncart = freeItems.find(
      (itm: any) =>
        itm.product.ShowName === searchItmName &&
        itm.paymentType === freeItm.paymentType,
    );
    console.log("free item find in cart", findIncart);

    if (findIncart) {
      const stock = Number(findIncart.product.Stock);
      console.log("free item find in cart", findIncart);
      const updateCart = freeItems.map((itm: any) => {
        if (
          itm.product.ShowName === freeItm.product.ShowName &&
          itm.paymentType === freeItm.paymentType
        ) {
          const newQuantity = Number(itm.quantity) + Number(freeItm.quantity);

          if (newQuantity > stock) {
            setAlertMsg("Cannot add more than available stock!");
            setVisibleError(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            return itm;
          } else {
            removeStock();
            setDoneText("Item Update to cart");
            setDoneView(true);
            setIsFreeItm(false);

            return {
              ...itm,
              quantity: Number(itm.quantity) + Number(freeItm.quantity),
              total: 0,
            };
          }
        }
        return itm;
      });

      setFreeItems(updateCart);
    } else {
      removeStock();
      setDoneView(true);
      setFreeItems([...freeItems, freeItm]);
      setDoneText("Item Add to cart");
      setIsFreeItm(false);
    }

    setSpinnerView(false);
  }

  function removeStock() {
    const cartPSCode = product.PSCode;

    const item = productsList.find((itm: any) => itm.PSCode === cartPSCode);
    if (item) {
      let stock = Number(selectedQuantity);

      const updateStockItems = productsList.map((itm: any) => {
        if (itm.PSCode === cartPSCode) {
          const newStockQun = Number(itm.Stock) - Number(selectedQuantity);

          return { ...itm, Stock: newStockQun };
        } else {
          return itm;
        }
      });
      setProductsList(updateStockItems);
    }
  }

  const showDialog = () => setVisibleError(true);

  const hideDialog = () => setVisibleError(false);

  const onDismiss = () => setDoneView(false);
  function removeFromCart(name: string, paymentType: string, total: string) {
    // 1. Find the item being removed
    const itemToRemove = cartItems.find(
      (itm: any) =>
        itm.product.ShowName === name &&
        itm.priceLavel.PriceLevel === paymentType,
    );

    if (!itemToRemove) return;

    // 2. Restore the stock by adding back the quantity
    const restoredProductsList = productsList.map((product: any) => {
      if (product.PSCode === itemToRemove.product.PSCode) {
        const updatedStock =
          Number(product.Stock) + Number(itemToRemove.quantity);
        return { ...product, Stock: updatedStock };
      }
      return product;
    });

    setProductsList(restoredProductsList);

    // 3. Remove the item from the cart
    const updatedCart = cartItems.filter(
      (itm: any) =>
        !(
          itm.product.ShowName === name &&
          itm.priceLavel.PriceLevel === paymentType
        ),
    );

    // 4. Update cart total and UI
    setCarttotal(Number(cartTotal) - Number(total));
    setCartItems(updatedCart);
    setDoneText("Item removed successfully");
    setDoneView(true);
    productReset();
  }

  function removeFromFreeCart(
    name: string,
    paymentType: string,
    total: string,
  ) {
    const updatedCart = freeItems.filter(
      (itm: any) =>
        !(
          itm.product.ShowName === name &&
          itm.priceLavel.PriceLevel === paymentType
        ),
    );

    setFreeItems(updatedCart);
    setDoneText("Item removed succsfully");
    setDoneView(true);
  }

  function lockCustomer() {
    if (selectedcustomer) {
      setCusError(false);
      setLockIcon("lock");
      setCusLock(true);
      setCusBtn(false);
    } else {
      setCusError(true);
    }
  }

  const updateItem = () => {
    const updatedItems = cartItems.map((item: any) =>
      item === selectedItem
        ? {
            ...item,
            quantity: parseInt(editQuantity) || 0,
            freeqty: parseInt(editFreeQty) || 0, // default to 0 if invalid
            disAmo: editDisAmo,
            disPre: editDisPre,
            total: calculateRowTotal(
              item,
              parseInt(editQuantity) || 0,
              editDisAmo,
              editDisPre,
            ),
          }
        : item,
    );

    setCartItems(updatedItems);
    setEditModalVisible(false);
  };

  const handleInputChange = (
    rowKey: string,
    field: "qty" | "amt" | "discount" | "free",
    value: string,
    price: number,
  ) => {
    setItemInputs((prev) => {
      const prevRow = prev[rowKey] || {
        qty: "",
        free: "",
        amt: "",
        discount: "",
        isReturn: false,
      };
      let updatedRow: any = { ...prevRow, [field]: value };

      const qty = Number(updatedRow.qty) || 0;
      const free = Number(updatedRow.free) || 0;

      // If user types a percentage, update amtDiscount accordingly
      if (field === "discount") {
        const discountPercent = Number(value) || 0;
        updatedRow.amt = ((price * qty * discountPercent) / 100).toFixed(2);
      }

      // If user types amt directly, sync discount percentage
      if (field === "amt") {
        const amt = Number(value) || 0;
        updatedRow.discount =
          qty > 0 ? ((amt / (price * qty)) * 100).toFixed(2) : "0";
      }

      return { ...prev, [rowKey]: updatedRow };
    });
  };
  const sortedProducts = [...productByCategory].sort((a, b) =>
    a.ShowName.localeCompare(b.ShowName),
  );
  const getRepID = async () => {
    const jsonValue = await AsyncStorage.getItem("loginData");
    if (jsonValue) {
      const data = JSON.parse(jsonValue);
      return data.RepID;
    }
    return null;
  };

  async function souldOut() {
    const repID = await getRepID(); // Wait for the async function to resolve

    setSpinnerView(true);
    const rootData = await getRoute();
    const netTotal = cartNetTotalAmount;
    const isActive = 1;
    const location = 1;
    const status = 1;
    const salesPerson = repID;

    let invoiceDis: number = 0;

    if (anyProDis === "") {
      invoiceDis = 0;
    } else {
      invoiceDis = 1;
    }

    if (cartItems.length > 0 || freeItems.length > 0) {
      // ✅ Check if all items are return items
      const allItemsReturned = cartItems.every(
        (item: any) => item.isReturn === 1,
      );

      if (allItemsReturned) {
        setSpinnerView(false);
        setAlertMsg(
          "All items are marked as return. You must have at least one normal item to create an invoice.",
        );
        setVisibleError(true);
        return; // ⛔ stop here
      }

      try {
        NetInfo.fetch()
          .then(async (state) => {
            if (state.isConnected) {
              try {
                console.log("send items", cartItems);
                console.log("Total dis amount", cartDisAmount);
                await axios
                  .post(api() + "findData/saveInvoice", {
                    routeId: rootData.id,
                    customerId: selectedcustomer.CusCode,
                    grossAmount: cartTotal,
                    isInvoiceDiscount: invoiceDis,
                    discountAmount: cartDisAmount,
                    disPresantage: cartDisPresantage,
                    netTotal: cartNetTotalAmount,
                    salesPerson: salesPerson,
                    isActive: isActive,
                    status: status,
                    location: location,
                    productsObj: cartItems,
                    freeItems: freeItems,
                  })
                  .then(function (response) {
                    console.log("response is ", response);

                    if (response.status === 200) {
                      console.log("data saved succefully");
                      getProducts();
                      resetStates();
                      setSpinnerView(false);
                      setDoneText("Order Saved succefully");
                      setDoneView(true);
                    } else {
                      setSpinnerView(false);
                      setAlertMsg("Something went wrong");
                      setVisibleError(true);
                    }
                  });
              } catch (error) {
                console.log(error);
                setSpinnerView(false);
                setAlertMsg("Something went wrong");
                setVisibleError(true);
              }
            } else {
              setSpinnerView(false);
              console.log("no internet");
              setAlertMsg("Check Your Connection");
              setVisibleError(true);
            }
          })
          .catch(() => {
            setSpinnerView(false);
            setAlertMsg("Something went wrong");
            setVisibleError(true);
            return false;
          });
      } catch (error) {
        setSpinnerView(false);
        console.log(error);
        setAlertMsg("Something went wrong");
        setVisibleError(true);
      }
    } else {
      setSpinnerView(false);
      console.log("empty cart");
      setAlertMsg("Empty cart");
      setVisibleError(true);
    }
  }

  return (
    <View className="flex-1 bg-[#E8E7AB]">
      <Appbar.Header elevated={true} style={{ backgroundColor: "#006769" }}>
        <Appbar.Content
          titleStyle={{ color: "#F8DE22", fontWeight: "700" }}
          title="Create Invoice"
        />
        <Appbar.Action
          color="#F8DE22"
          icon="lock-reset"
          onPress={resetStates}
        />
      </Appbar.Header>
      <ScrollView className="p-2">
        <Spinner
          visible={spinnerView}
          textContent={"Plese wait..."}
          textStyle={{ color: "#FFF" }}
          size={"large"}
          animation="fade"
        />
        <SafeAreaView>
          <Portal>
            <Dialog
              style={{ backgroundColor: "#B8001F" }}
              visible={visibleError}
              onDismiss={hideDialog}
            >
              <Dialog.Title style={{ color: "#F5F5F5" }}>
                unsuccessful
              </Dialog.Title>
              <Dialog.Content>
                <Text className="text-white">{alartMsg}</Text>
              </Dialog.Content>
              <Dialog.Actions>
                <Button labelStyle={{ color: "#F5F5F5" }} onPress={hideDialog}>
                  Done
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>

          <Portal>
            <Dialog
              style={{
                backgroundColor: "#117554",
                marginTop: 50, // distance from top
                marginHorizontal: 20,
                borderRadius: 8,
              }}
              visible={doneView}
              onDismiss={onDismiss}
            >
              <Dialog.Title style={{ color: "#F5F5F5" }}>
                Successful
              </Dialog.Title>
              <Dialog.Content>
                <Text style={{ color: "#fff" }}>{doneText}</Text>
              </Dialog.Content>
              <Dialog.Actions>
                <Button labelStyle={{ color: "#F5F5F5" }} onPress={onDismiss}>
                  Done
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>

          <View
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
            }}
            className="w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl pb-1"
          >
            <View className="flex flex-row justify-center items-center p-1">
              {/* <View className='border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]'>
                <Icon source='storefront' size={38} color={fcolor} />
              </View> */}
            </View>
            <View className="px-2">
              <View style={styles.container}>
                <Dropdown
                  disable={cusLock}
                  style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={customerList}
                  search
                  maxHeight={300}
                  labelField="CusName"
                  valueField="CusCode"
                  placeholder={!isFocus ? "Select Customer" : "Select Customer"}
                  searchPlaceholder="Search Customer Name"
                  value={selectedcustomer}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={(item) => {
                    if (item.Customeroutstanding) {
                      cusOutStanding.current = parseInt(
                        item.Customeroutstanding.CusOustandingAmount || "0",
                      ).toString();
                      creditLimit.current = Number(
                        item.Customeroutstanding.OpenOustanding || "0",
                      ).toString();
                      avaiableLimit.current = (
                        Number(item.Customeroutstanding.OpenOustanding || "0") -
                        Number(
                          item.Customeroutstanding.CusOustandingAmount || "0",
                        )
                      ).toString();
                    } else {
                      cusOutStanding.current = "0";
                      creditLimit.current = "0";
                      avaiableLimit.current = "0";
                    }

                    setSelectedCustomer(item);
                    setIsCus(false);
                    setIsFocus(true);
                  }}
                  renderLeftIcon={() => (
                    <Icon color="#006769" source="store" size={25} />
                  )}
                  renderRightIcon={() => (
                    <Icon color="#E52020" source={lockicon} size={25} />
                  )}
                />
              </View>
            </View>
            <View className="py-1 px-2 ">
              {/* <View className='p-2 '>
                <View className="">
                  <TextWithIcons data={{ icoName: 'store-alert', iconColor: '#FF1F5A', fontColor: '#FF1F5A', text: 'Credit Limit', valueColor: '#FF1F5A' }} valueData={creditLimit.current} />
                  <TextWithIcons data={{ icoName: 'bank-transfer-in', iconColor: '#11CBD7', fontColor: '#11CBD7', text: 'Outstanding', valueColor: '#11CBD7' }} valueData={cusOutStanding.current} />
                  <TextWithIcons data={{ icoName: 'account-cash', iconColor: '#96CD39', fontColor: '#96CD39', text: 'Available Limit', valueColor: '#96CD39' }} valueData={avaiableLimit.current} />

                  <TextWithIcons data={{ icoName: 'account-cash', iconColor: '#F9CB43', fontColor: '#F9CB43', text: 'Product Total', valueColor: '#F9CB43' }} valueData={cartTotal.toString()} />


                </View>


              </View> */}
              {/* {cusBtn &&
                <View className='flex flex-row justify-center mb-2'>
                  <Button icon="account-lock" mode="text" onPress={lockCustomer}>
                    Lock Customer
                  </Button>
                </View>
              }
              {cusError &&
                <Text className='text-red-400 '>* Customer Empty.Select Customer First</Text>
              } */}
              <View></View>
            </View>
          </View>

          <View
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px",
            }}
            className="w-full  bg-[#493628] shadow-transparent drop-shadow-2xl elevation-xl rounded-2xl mt-5 mb-10"
          >
            {/* <View className='flex flex-row justify-center items-center p-1'>
              <View className='border border-t-0 border-r-0 border-l-0 border-b-2 border-b-[#E8E7AB]'>
                <Icon source='script-text' size={38} color={fcolor} />
              </View>
            </View> */}

            <View className="py-1 px-2 ">
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View style={[styles.container, { flex: 1, marginRight: 8 }]}>
                  <Dropdown
                    style={[
                      styles.dropdown,
                      isFocus && { borderColor: "blue" },
                    ]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={priceLavelList}
                    search
                    maxHeight={300}
                    labelField="PriceLevel"
                    valueField="PL_No"
                    placeholder="Select Price Level"
                    searchPlaceholder="Search Price Level"
                    value={priceLavel}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item) => {
                      setPriceLavel(item);
                      setIsFocus(true);
                    }}
                    renderLeftIcon={() => (
                      <Icon
                        color="#006769"
                        source="format-list-bulleted-type"
                        size={25}
                      />
                    )}
                  />
                </View>

                <View style={[styles.container, { flex: 1 }]}>
                  <Dropdown
                    style={[
                      styles.dropdown,
                      isFocus && { borderColor: "blue" },
                    ]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={categoryList}
                    search
                    maxHeight={300}
                    labelField="Description"
                    valueField="DepCode"
                    placeholder="Select Category"
                    searchPlaceholder="Search Category"
                    value={category}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item) => {
                      selectedCategory(item);
                      setIsFocus(true);
                    }}
                    renderLeftIcon={() => (
                      <Icon color="#006769" source="sitemap" size={25} />
                    )}
                  />
                </View>
              </View>

              {/* <View>
                  <View className='flex flex-row gap-1 items-center'>
                    <View className='flex flex-row gap-1 items-center w-2/3'>
                      <Icon source='store-check' size={25} color='#FFC700' />
                      <Text className='text-[#FFC700] text-lg font-semibold' >Store Available {paymenttypeRef.current}</Text>
                    </View>
                    <Text className='text-[#FFC700]  text-lg font-semibold' >-  {stockRef.current} </Text>
                  </View>


                  <View className='flex flex-row gap-1 items-center'>
                    <View className='flex flex-row gap-1 items-center w-2/3'>
                      <Icon source='cart' size={25} color='#FFF455' />
                      <Text className='text-[#FFF455] text-lg font-semibold' >Cart Total Units</Text>
                    </View>
                    <Text className='text-[#FFF455]  text-lg font-semibold' >- {((Number(cartProductCases) * Number(prd)) + Number(cartProductUnits)).toFixed(2).toString()} </Text>
                  </View>
                  <Divider className='mb-1' />


                  <View className='flex flex-row gap-1 items-center justify-around mb-1'>
                    <View className='flex flex-row gap-1 items-center w-1/2'>
                      <Icon source='package-variant' size={25} color='#E6FF94' />
                      <Text className='text-[#E6FF94] text-lg font-semibold' >Units - {cartProductUnits}</Text>
                    </View>
                    <View className='flex flex-row gap-1 items-center w-1/2'>
                      <Icon source='package-variant-closed' size={25} color='#E6FF94' />
                      <Text className='text-[#E6FF94] text-lg font-semibold' >Case - {cartProductCases}</Text>
                    </View>
                  </View>



                </View> */}

              <View className="mt-1" style={styles.container}>
                {doneView && (
                  <View style={styles.topMessageContainer}>
                    <Text style={styles.topMessageText}>{doneText}</Text>
                  </View>
                )}
                {/* Dropdown only shows names for selection */}

                <Dropdown
                  style={[
                    styles.dropdown,
                    isProductListVisible && { borderColor: "blue" },
                  ]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={[]} // no normal dropdown items
                  labelField="ShowName"
                  valueField="PSCode"
                  placeholder="Select Product"
                  value={product?.PSCode ?? ""}
                  onFocus={() => setIsProductListVisible((prev) => !prev)} // toggle visibility
                  // onBlur={() => setIsProductListVisible(false)} // optional: hide on outside touch
                  onChange={(item: ProductItem) => {
                    setProduct(item);

                    // scroll FlatList to selected product
                    const index = productByCategory.findIndex(
                      (p: { PSCode: string }) => p.PSCode === item.PSCode,
                    );
                    if (index >= 0 && flatListRef.current) {
                      flatListRef.current.scrollToIndex({
                        index,
                        animated: true,
                      });
                    }

                    // ensure inputs exist for this product
                    const rowKey = getRowKey(item);
                    setItemInputs((prev) => ({
                      ...prev,
                      [rowKey]: prev[rowKey] || {
                        qty: "",
                        free: "",
                        amt: "",
                        discount: "",
                      },
                    }));
                  }}
                  renderLeftIcon={() => (
                    <Icon color="#006769" source="apps-box" size={25} />
                  )}
                />

                {isProductListVisible && (
                  <>
                    <TextInput
                      placeholder="Search product..."
                      value={productSearch}
                      onChangeText={setProductSearch}
                      style={{
                        borderWidth: 1,
                        borderColor: "#421616",
                        borderRadius: 5,
                        padding: 5,
                        marginVertical: 5,
                        backgroundColor: "white",
                        height: 40,
                      }}
                    />
                    <KeyboardAwareFlatList
                      ref={flatListRef}
                      data={filteredProducts} // all products
                      keyExtractor={(item) => getRowKey(item)}
                      renderItem={renderRow} // 4 inputs per item
                      extraScrollHeight={30}
                      enableOnAndroid
                      keyboardShouldPersistTaps="handled"
                      contentContainerStyle={{ paddingBottom: 50 }}
                    />
                  </>
                )}
                <Portal>
                  <Modal
                    visible={returnModalRowKey !== null}
                    onDismiss={() => {}} // prevent outside touch from closing
                    contentContainerStyle={{
                      backgroundColor: "white",
                      padding: 20,
                      borderRadius: 10,
                    }}
                    dismissable={false} // stop modal from closing on outside touch
                  >
                    {/* Close button */}
                    <TouchableOpacity
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        zIndex: 10,
                      }}
                      onPress={() => {
                        if (returnModalRowKey) {
                          // Reset the switch for this row
                          setItemInputs((prev) => ({
                            ...prev,
                            [returnModalRowKey]: {
                              ...prev[returnModalRowKey],
                              isReturn: false, // switch OFF
                            },
                          }));
                        }
                        setReturnModalRowKey(null); // close modal
                      }}
                    >
                      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                        ✕
                      </Text>
                    </TouchableOpacity>

                    <Text style={{ marginBottom: 10 }}>Select Return Type</Text>

                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocus && { borderColor: "blue" },
                      ]}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={returntypeList}
                      search
                      maxHeight={300}
                      labelField="name"
                      valueField="id"
                      value={
                        returnModalRowKey
                          ? itemInputs[returnModalRowKey]?.returnType
                          : null
                      }
                      searchPlaceholder="Return Type"
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={(item) => {
                        setIsFocus(false);
                        if (returnModalRowKey) {
                          setItemInputs((prev) => ({
                            ...prev,
                            [returnModalRowKey]: {
                              ...prev[returnModalRowKey],
                              returnType: item.id,
                            },
                          }));
                        }
                        setReturnModalRowKey(null);
                      }}
                      renderLeftIcon={() => (
                        <Icon
                          color="#006769"
                          source="keyboard-return"
                          size={25}
                        />
                      )}
                      renderItem={(item) => (
                        <View style={{ padding: 10, backgroundColor: "white" }}>
                          <Text style={{ color: "black" }}>{item.type}</Text>
                        </View>
                      )}
                    />
                  </Modal>
                </Portal>
              </View>
              {/* <Divider className='my-4' /> */}

              {/* <View style={{
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
              }} className='p-2 bg-[#006769] rounded-lg '>
                <SegmentedButtons
                  style={{ borderColor: '#11CBD7' }}

                  value={paymentType}
                  onValueChange={(item) => { isUnit(item) }}


                  buttons={[
                    {
                      value: 'UNIT',
                      label: 'Unit',
                      uncheckedColor: '#fff',
                      icon: 'package-variant',



                    },
                    {
                      value: 'CASE',
                      label: 'Case',
                      uncheckedColor: '#fff',
                      icon: 'package-variant-closed',

                    }

                  ]}
                />
                {isProductSelected &&

                  <Text className='text-sm px-2 text-red-400'>Plese select Product first.</Text>
                }


              </View> */}

              <View
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                }}
                className="p-2 bg-[#006769] rounded-lg mt-1"
              >
                {/* <View>


                </View> */}

                {/* <TextInput
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="Quantity"
                  placeholder='0'
                  value={selectedQuantity}
                  onChangeText={text => sellingPriceFromQun(text)}

                  mode='flat' 
                  error={isQun.current}
                  left={<TextInput.Icon color='#006769' icon="beaker-question" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='numeric'

                />

                {isQun.current &&
                  <View>
                    <Text className='text-red-400' >{qunErrorText.current}</Text>
                  </View>
                } */}

                {/* <TextInput
                  style={{ marginTop: 5 }} 
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="Free Qty"
                  placeholder='0'
                  value={selectedFreeQuantity}
                  onChangeText={text => sellingPriceFromfreeQun(text)}
                  mode='flat'
                  error={isFreeQun.current}
                  left={<TextInput.Icon color='#006769' icon="plus-circle" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='numeric'

                />
                
                {isFreeQun.current &&
                  <View>
                    <Text className='text-red-400' >{freequnErrorText.current}</Text>
                  </View>
                } */}
              </View>
              {/* <View style={{
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
              }} className='p-2 bg-[#006769] rounded-lg mt-1'>
                <TextInput
                  outlineStyle={{ borderColor: '#006769' }}
                  outlineColor='#fff'
                  label="Selling Price"
                  placeholder='0'
                  value={priceRef.current}
onChangeText={(text) => {
    setPrice(text);           // update UI
    priceRef.current = text;  // optional: update ref
  }}
                  mode='flat'
                  left={<TextInput.Icon color='#006769' icon="cash-register" />}
                  theme={{ colors: { primary: '#006769', outline: '#006769' } }}
                  keyboardType='numeric'

                />
              </View> */}
              <Divider className="my-4" />
              <View className="p-1">
                {/* <View className="flex flex-row items-center">
        <Text className="text-2xl font-bold text-white mr-5">Is Return</Text> */}
                {/* <Pressable
  onPress={() => {
    const newValue = !isReturn;
    setIsReturn(newValue);
    setReturnValue(newValue ? 1 : 0); // set 1 if checked, else 0
  }}
  style={{
    height: 24,
    width: 24,
    borderWidth: 2,
    borderColor: '#006769',
    backgroundColor: isReturn ? '#006769' : '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  }}
>
  {isReturn && (
    <Text style={{ color: '#fff', fontSize: 16 }}>✓</Text>
  )}
</Pressable> */}

                {/* </View> */}

                {/* Show Dropdown if Checked */}
                {isReturn && (
                  <Dropdown
                    style={[
                      styles.dropdown,
                      isFocus && { borderColor: "blue" },
                    ]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={returntypeList.filter(
                      (item) => item.type !== "Normal",
                    )}
                    search
                    maxHeight={300}
                    labelField="type"
                    value={returntype}
                    valueField="id"
                    searchPlaceholder="Return Type"
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={(item) => {
                      setIsFocus(false);
                      setreturntype(item.id);
                    }}
                    renderLeftIcon={() => (
                      <Icon
                        color="#006769"
                        source="keyboard-return"
                        size={25}
                      />
                    )}
                  />
                )}
              </View>

              {/* <Divider className='my-4' />
                  <View className='flex flex-row items-center'>
                <Text className='text-2xl font-bold text-white '>Product Discount</Text>
                <Switch className='px-2' color='#11CBD7' value={isDiscount} onValueChange={onDiscount} />
              </View> */}

              {/* {isDiscount &&
                <View style={{
                  boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
                }} className='p-2 bg-[#006769] rounded-lg'>


                  <SegmentedButtons
                    style={{ borderColor: '#11CBD7' }}

                    value={disType}
                    onValueChange={(item) => { setDistype(item) }}
                    buttons={[
                      {
                        value: '%',
                        label: '',
                        uncheckedColor: '#fff',
                        icon: 'brightness-percent',

                      },
                      {
                        value: 'Amount',
                        label: 'RS',
                        uncheckedColor: '#fff',
                        icon: 'cash-minus',
                      }

                    ]}
                  />
                  <View className='mt-2 mb-2'>
                    <View className='flex flex-col gap-2 w-full justify-around '>
                      <TextInput
                        label="Discount"
                        left={<TextInput.Icon color='#006769' icon="brightness-percent" />}
                        keyboardType='number-pad'
                        error={disErrorRef.current}


                        value={anyDis}
                        onChangeText={(val) => discount(val)}

                      />
                      {disErrorRef.current &&
                        <Text className='text-sm px-2 text-red-400'>Discount value is 0</Text>
                      }
                      {disError &&

                        <Text className='text-sm px-2 text-red-400'>*{disErrorMsg}</Text>
                      }
                    </View>
                  </View>
                  <View className='px-2'>
                    <View className='flex flex-row gap-2'>
                      <Text className='text-lg text-white w-1/2'>Discount Presantage  </Text>
                      <Text className='text-lg text-white'>- {disPreRef.current}%</Text>
                    </View>
                    <View className='flex flex-row gap-2'>
                      <Text className='text-lg text-white w-1/2'>Discount Amount </Text>
                      <Text className='text-lg text-white'>- {disAmoRef.current}</Text>
                    </View>
                    <View className='flex flex-row gap-2'>
                      <Text className='text-lg text-white w-1/2'>product Total </Text>
                      <Text className='text-lg text-white'>- {totalProductRef.current}</Text>
                    </View>
                  </View>
                </View>
              } */}
              {/* <Divider className='my-4' />
              {isCus &&
                <View>
                  <Text className='text-red-400' >* customer not found</Text>
                </View>
              } */}
              {/* <View className='mb-2'>
                <Button buttonColor='#219C90' style={{
                  boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
                }} icon="truck-plus" mode="contained" onPress={() => addToCart()}>
                  Add To Cart
                </Button>
              </View> */}

              <View className="mb-4">
                <Button
                  buttonColor="#399918"
                  style={{
                    boxShadow:
                      "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                  }}
                  icon="truck"
                  mode="contained"
                  onPress={() => conformOder()}
                >
                  Confirm Order
                </Button>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
      <FAB
        icon="cart"
        style={styles.fab}
        onPress={() => setModelView(true)}
        animated={true}
        mode="elevated"
        size="medium"
        variant="primary"
        color="#6A097D"
      />
      {/* <FAB
        icon="cash-remove"
        style={styles.freeFab}
        onPress={() => setFreeItemModelView(true)


        }

        animated={true}
        mode='elevated'
        size='medium'
        variant='primary'
        color='#6A097D'


      /> */}

      <Modal
        onDismiss={onCloseeModel}
        contentContainerStyle={containerStyle}
        visible={modelView}
      >
        <View className="flex flex-row justify-end items-end">
          <IconButton
            icon="close-circle"
            iconColor="#FF0000"
            size={30}
            onPress={onCloseeModel}
          />
        </View>

        <ScrollView>
          <SafeAreaView>
            <View
              style={{
                boxShadow:
                  "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
              }}
              className="w-full bg-[#E8E7AB] rounded-2xl"
            >
              <View className="p-2">
                <Text className="text-center underline font-bold pt-2 text-xl text-[#006769]">
                  Order Details
                </Text>

                <ScrollView className="h-96 mt-2 rounded-xl">
                  <ScrollView horizontal={true}>
                    <View>
                      <DataTable
                        style={{
                          boxShadow:
                            "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
                        }}
                        className="bg-slate-100 rounded-lg py-2 min-h-96"
                      >
                        <DataTable.Header>
                          <DataTable.Title style={{ width: 50 }}>
                            #
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 300 }}>
                            Name
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 300 }}>
                            Price Level
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Payment Type
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Price
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Stock
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 50 }}>
                            Qty
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 50 }}>
                            Free Qty
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Discount Type
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Any Discount
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Discount Amount
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>
                            Discount %
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Total
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 50 }}>
                            Edit
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 50 }}>
                            Delete
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Is Return
                          </DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>
                            Return Type
                          </DataTable.Title>
                        </DataTable.Header>

                        {cartItems.map((item: any, index: number) => (
                          <DataTable.Row key={index}>
                            <DataTable.Cell style={{ width: 50 }}>
                              {index + 1}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 300 }}>
                              {item.product.ShowName}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 300 }}>
                              {item.priceLavel.PriceLevel}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.paymentType}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.product.Price}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.product.Stock}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 50 }}>
                              {item.quantity}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 50 }}>
                              {item.freeqty}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.disType || "-"}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.anyDis || "-"}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.disAmo || "-"}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>
                              {item.disPre || "-"}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {item.total}
                            </DataTable.Cell>

                            <DataTable.Cell style={{ width: 50 }}>
                              <IconButton
                                icon="pencil"
                                iconColor={MD3Colors.primary50}
                                size={20}
                                onPress={() => handleEdit(item)}
                              />
                            </DataTable.Cell>

                            <DataTable.Cell style={{ width: 50 }}>
                              <IconButton
                                icon="delete"
                                iconColor={MD3Colors.error50}
                                size={20}
                                onPress={() =>
                                  removeFromCart(
                                    item.product.ShowName,
                                    item.priceLavel.PriceLevel,
                                    item.total,
                                  )
                                }
                              />
                            </DataTable.Cell>

                            <DataTable.Cell style={{ width: 150 }}>
                              {item.isReturn}
                            </DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>
                              {item.Type === 1
                                ? "Normal"
                                : item.Type === 2
                                  ? "Damage"
                                  : item.Type === 3
                                    ? "Expired"
                                    : ""}
                            </DataTable.Cell>
                          </DataTable.Row>
                        ))}
                      </DataTable>
                    </View>
                  </ScrollView>
                </ScrollView>

                <View className="p-2">
                  <View className="flex flex-row items-center bg-[#C40C0C] py-2 rounded-xl px-2 mt-1">
                    <View className="flex flex-row w-2/3 items-center">
                      <Icon
                        color="#E2DFD0"
                        source="calculator-variant"
                        size={25}
                      />
                      <Text className="text-lg font-bold text-[#E2DFD0]">
                        Current Amount
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-[#E2DFD0]">
                      - {cartTotal.toString()}
                    </Text>
                  </View>
                </View>

                <View className="flex flex-row justify-center mb-4 gap-2">
                  <Button
                    className="mt-1"
                    textColor="#FCFAEE"
                    buttonColor="#006989"
                    icon="backburger"
                    mode="elevated"
                    onPress={() => onCloseeModel()}
                  >
                    Back
                  </Button>
                </View>
              </View>{" "}
              {/* closes p-2 View */}
            </View>{" "}
            {/* closes bg-[#E8E7AB] View */}
          </SafeAreaView>
        </ScrollView>

        <Dialog
          style={containerStyle}
          dismissable={false}
          visible={showConformactions}
        >
          <Dialog.Content>
            <Text>Please confirm the changes</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={hideQunUpdate}>Cancel</Button>
            <Button>Confirm</Button>
          </Dialog.Actions>
        </Dialog>
      </Modal>

      {/* <Modal onDismiss={onCloseeFreeModel} contentContainerStyle={containerStyle} visible={freeItmModelView}  >
        <View className='flex flex-row justify-end items-end'>
          <IconButton icon='close-circle' iconColor='#FF0000' size={30} onPress={onCloseeFreeModel} />
        </View>
        <ScrollView>
          <SafeAreaView>
            <View style={{
              boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset'
            }} className='w-full  bg-[#E8E7AB] rounded-2xl '>
              <View className='p-2 '>
                <Text className='text-center underline font-bold pt-2 text-xl text-[#006769]'>Free Item Details</Text>
                <ScrollView className='h-96 mt-2 rounded-xl'>
                  <ScrollView horizontal={true}>
                    <View >
                      <DataTable style={{ boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset' }} className='bg-slate-100 rounded-lg py-2 min-h-96'>
                        <DataTable.Header>
                          <DataTable.Title style={{ width: 50 }}>#</DataTable.Title>
                          <DataTable.Title style={{ width: 300 }}>Name</DataTable.Title>
                            <DataTable.Title style={{ width: 180 }}>Price Leval</DataTable.Title>
                          <DataTable.Title style={{ width: 150 }}>Payment Type</DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>Price</DataTable.Title>
                          <DataTable.Title style={{ width: 100 }}>Stock</DataTable.Title>
                                <DataTable.Title style={{ width: 100 }}>Quantity</DataTable.Title>
                     
                          <DataTable.Title style={{ width: 50 }}>{``}</DataTable.Title>
                        </DataTable.Header>

                        {freeItems.slice(freeFrom, freeTo).map((item: any, index: number) => (
                          <DataTable.Row key={index}>
                            <DataTable.Cell style={{ width: 50 }}  >{index + 1}</DataTable.Cell>
                            <DataTable.Cell style={{ width: 300 }} >{item.product.ShowName}</DataTable.Cell>
                            <DataTable.Cell style={{ width: 180 }}>{item.priceLavel.PriceLevel}</DataTable.Cell>
                            <DataTable.Cell style={{ width: 150 }}>{item.paymentType}</DataTable.Cell>

                            <DataTable.Cell style={{ width: 100 }}>{item.product.Price}</DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }}>{item.product.Stock}</DataTable.Cell>
                            <DataTable.Cell style={{ width: 100 }} >{item.quantity}</DataTable.Cell>
                           <DataTable.Cell style={{ width: 50 }}>  <IconButton
                              icon="delete"
                              iconColor={MD3Colors.error50}
                              size={20}
                             onPress={() => removeFromFreeCart(item.product.ShowName, item.priceLavel.PriceLevel, "0")}
                            /></DataTable.Cell>
                          </DataTable.Row>
                        ))}
                          <DataTable.Pagination
      page={freePage}
      numberOfPages={Math.ceil(freeItems.length / freeItemsPerPage)}
      onPageChange={setFreePage}
      label={`${freeFrom + 1}-${freeTo} of ${freeItems.length}`}
      numberOfItemsPerPageList={[5, 15]}
      numberOfItemsPerPage={freeItemsPerPage}
      onItemsPerPageChange={setFreeItemsPerPage}
      showFastPaginationControls
      selectPageDropdownLabel={'Rows per page'}
    />

                   
                      </DataTable>
                    </View>
                  </ScrollView>
                </ScrollView>

              </View>

              <View className='p-2 '>

          
              </View>

              <View className='flex flex-row  justify-center mb-4 gap-2'>
                <Button className='mt-1' textColor='#FCFAEE' buttonColor='#006989' icon="backburger" mode="elevated" onPress={() => onCloseeFreeModel()}>
                  Back
                </Button>

              </View>

            </View>

          </SafeAreaView>
        </ScrollView>
        <Dialog style={containerStyle} dismissable={false} visible={showConformactions} >

          <Dialog.Content>
            <Text >Please confirm the changes</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={hideQunUpdate}>Cansal</Button>
            <Button >Confirm</Button>
          </Dialog.Actions>

        </Dialog>

      </Modal> */}

      <Portal>
        <Dialog
          style={{ backgroundColor: "#006769" }}
          visible={editModalVisible}
          onDismiss={() => setEditModalVisible(false)}
        >
          <Dialog.Title style={{ color: "#f8de22", fontWeight: "bold" }}>
            Edit Item
          </Dialog.Title>
          <Dialog.Content>
            <Text
              style={{
                color: "#f8de22",
                fontWeight: "bold",
                paddingBottom: 10,
              }}
            >
              {selectedItem?.product?.ShowName}
            </Text>

            <TextInput
              label="Quantity"
              value={editQuantity}
              onChangeText={handleQuantityChange}
              keyboardType="numeric"
              style={{ marginBottom: 10 }}
            />
            <TextInput
              label="Free Qty"
              value={editFreeQty}
              onChangeText={setEditFreeQty}
              keyboardType="numeric"
              style={{ marginBottom: 10 }}
            />
            {/* <TextInput
        label="Any Discount"
        value={editAnyDis}
        onChangeText={setEditAnyDis}
        style={{ marginBottom: 10 }}
      />
       */}
            <TextInput
              label="Discount Amount $"
              value={editDisAmo}
              onChangeText={handleDiscountAmountChange}
              keyboardType="numeric"
              style={{ marginBottom: 10 }}
            />
            <TextInput
              label="Discount Percent %"
              value={editDisPre}
              onChangeText={setEditDisPre}
              keyboardType="numeric"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              textColor="#006769"
              labelStyle={{ fontWeight: "bold" }}
              style={{ backgroundColor: "#f8de22" }}
              onPress={() => setEditModalVisible(false)}
            >
              Cancel
            </Button>
            <Button
              textColor="#006769"
              style={{ backgroundColor: "#f8de22" }}
              labelStyle={{ fontWeight: "bold" }}
              onPress={updateItem}
            >
              Update
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Modal
        onDismiss={onCloseOdereModel}
        contentContainerStyle={containerStyle}
        visible={oderModelView}
      >
        <View className="flex flex-row justify-end ">
          <IconButton
            icon="close-circle"
            iconColor="#FF0000"
            size={30}
            onPress={onCloseOdereModel}
          />
        </View>
        <View
          style={{
            boxShadow:
              "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
          }}
          className="bg-[#E8E7AB] w-full  rounded-xl"
        >
          <Text className="text-2xl font-bold text-[#006769] text-center mt-2 underline">
            Confirm Order
          </Text>
          <View className="p-2 w-full">
            <View className="p-2 bg-[#006769] rounded-2xl">
              <View className="flex flex-row items-center  py-1 rounded-xl px-2 ">
                <View className="flex flex-row w-2/3 items-center">
                  <Icon color="#FFC700" source="cart" size={25} />
                  <Text className="text-lg font-bold text-[#FFC700]">
                    Total Amount
                  </Text>
                </View>
                <Text className="text-lg font-bold text-[#FFC700]">
                  - {Math.round(cartTotal)}
                </Text>
              </View>

              <SegmentedButtons
                style={{ borderColor: "#11CBD7" }}
                value={cartDisType}
                onValueChange={(item) => {
                  setCartDisType(item);
                }}
                buttons={[
                  {
                    value: "%",
                    label: "",
                    uncheckedColor: "#fff",
                    icon: "brightness-percent",
                  },
                  {
                    value: "Amount",
                    label: "RS",
                    uncheckedColor: "#fff",
                    icon: "cash-minus",
                  },
                ]}
              />
              <View className="mt-2 mb-2">
                <View className="flex flex-col gap-2 w-full justify-around ">
                  <TextInput
                    label="Discount"
                    left={
                      <TextInput.Icon
                        color="#006769"
                        icon="brightness-percent"
                      />
                    }
                    keyboardType="number-pad"
                    error={disErrorRef.current}
                    value={anyProDis}
                    onChangeText={(val) => discountAllProduct(val)}
                  />
                </View>
              </View>
              <View></View>
              <View className="px-2">
                <View className="flex flex-row gap-2">
                  <Text className="text-lg text-white w-1/2">
                    Discount Presantage{" "}
                  </Text>
                  <Text className="text-lg text-white">
                    - {cartDisPresantage}%
                  </Text>
                </View>
                <View className="flex flex-row gap-2">
                  <Text className="text-lg text-white w-1/2">
                    Discount Amount{" "}
                  </Text>
                  <Text className="text-lg text-white">- {cartDisAmount}</Text>
                </View>
                <View className="flex flex-row gap-2">
                  <Text className="text-lg text-white w-1/2">
                    product Total{" "}
                  </Text>
                  <Text className="text-lg text-white">
                    - {Math.round(Number(cartNetTotalAmount))}
                  </Text>
                </View>
              </View>

              <Divider className="my-2" />
              <View className="flex flex-row items-center  py-1  px-2 mb-4 bg-white rounded-sm ">
                <View className="flex flex-row w-2/3 items-center">
                  <Icon color="#B70404" source="cash-register" size={30} />
                  <Text className="text-xl font-extrabold text-[#B70404]">
                    Net Total Amount
                  </Text>
                </View>
                <Text className="text-xl font-extrabold text-[#B70404]">
                  - {Math.round(Number(cartNetTotalAmount))}
                </Text>
              </View>
              <Button
                buttonColor="#FCE22A"
                className="mt-1 text-lg"
                textColor="#B8001F"
                icon="content-save-edit"
                mode="elevated"
                onPress={() => souldOut()}
              >
                <Text className="text-xl"> Confirm Order</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topMessageContainer: {
    backgroundColor: "#117554",
    padding: 10,
    borderRadius: 6,
    marginBottom: 8, // space between message and dropdown
    alignSelf: "stretch",
  },
  topMessageText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  leftInputs: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    flex: 1,
  },
  topMessage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#117554",
    padding: 12,
    zIndex: 999,
    elevation: 10,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  smallInput: {
    width: 50,
    marginRight: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 6,
    textAlign: "left",
  },

  itemContainer: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  // inputRow: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginTop: 5, // instead of gap
  //   flexWrap: 'nowrap'
  // },
  // smallInput: {
  //   borderWidth: 1,
  //   borderColor: '#ccc',
  //   paddingVertical: 4,
  //   paddingHorizontal: 6,
  //   borderRadius: 4,
  //   fontSize: 12,
  //   width: 45,
  //   textAlign: 'center',
  //   marginRight: 4
  // },
  plusButton: {
    backgroundColor: "#006769",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 4,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 50,
    height: 50,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    borderRadius: 5,
    marginBottom: 5,
    width: 50,
    height: 30,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },

  itemSub: {
    fontSize: 12,
    color: "#666",
  },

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

function setValue(text: string) {
  throw new Error("Function not implemented.");
}
