import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { DataTable } from "react-native-paper";
import Ionicons from "react-native-vector-icons/Ionicons";
import api from "./config";

interface Customer {
  CusName: string;
  MobileNo: string;
}

interface CustomerRoute {
  id: number;
  name: string;
}

interface Invoice {
  tempInvNo: string;
  routeId: number;
  netTotal: string;
  Customer: Customer;
  CustomerRoute: CustomerRoute;
}

interface InvoiceDetail {
  id: number;
  productName: string;
  productCode: string;
  saleQuantity: number;
  unitPrice: string;
  totalAmount: string;
  disAmount: string;
  disPresantage: string;
  IsReturn: number;
  // Add other fields as needed
}

interface GroupedData {
  [key: string]: {
    invoices: Invoice[];
    total: number;
  };
}

interface InvoiceListProps {
  data: Invoice[];
}

const InvoiceList: React.FC<InvoiceListProps> = ({ data }) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;
  const [groupedData, setGroupedData] = useState<GroupedData>({});
  const [selectedInvoiceDetails, setSelectedInvoiceDetails] = useState<
    InvoiceDetail[] | null
  >(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (!Array.isArray(data)) return;

    const grouped: GroupedData = data.reduce((acc, invoice) => {
      const routeName = invoice?.CustomerRoute?.name || "Unknown Route";
      const netTotal = parseFloat(invoice?.netTotal) || 0;

      if (!acc[routeName]) {
        acc[routeName] = { invoices: [], total: 0 };
      }
      acc[routeName].invoices.push(invoice);
      acc[routeName].total += netTotal;
      return acc;
    }, {} as GroupedData);

    setGroupedData(grouped);
  }, [data]);

  // Fetch invoice details and show modal
  const handleViewInvoice = async (tempInvNo: string): Promise<void> => {
    setLoadingDetails(true);
    try {
      
      const response = await axios.get(
        api() + `findData/getInvoiceDetails?tempinv=${tempInvNo}`,
      );
      const details = response.data;
      setSelectedInvoiceDetails(details);
      setIsModalVisible(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Axios error:", error.message);
        Alert.alert("Error", "Failed to load invoice: " + error.message);
      } else {
        console.error("Unknown error:", error);
        Alert.alert("Error", "An unknown error occurred.");
      }
    } finally {
      setLoadingDetails(false);
    }
  };

  const handlePrint = () => {
    // Implement your print functionality here
    Alert.alert("Print", "Print functionality is not implemented yet.");
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <DataTable>
        <DataTable.Header>
          <DataTable.Title style={{ width: 140 }}>Invoice No</DataTable.Title>
          <DataTable.Title style={{ width: 200 }}>Customer</DataTable.Title>
          <DataTable.Title numeric style={{ width: 100 }}>
            Net Total
          </DataTable.Title>
          <DataTable.Title numeric style={{ width: 100 }}>
            View
          </DataTable.Title>
        </DataTable.Header>

        {Object.entries(groupedData).map(([routeName, routeData], index) => (
          <View key={index} style={{ marginBottom: 20 }}>
            <View
              style={{
                backgroundColor: "#94a3b8",
                borderRadius: 6,
                padding: 8,
                marginBottom: 8,
              }}
            >
              <Text
                style={{ fontSize: 18, fontWeight: "bold", color: "white" }}
              >
                {routeName}
              </Text>
            </View>

            {routeData.invoices
              .slice(page * itemsPerPage, (page + 1) * itemsPerPage)
              .map((invoice, i) => (
                <DataTable.Row key={i}>
                  <DataTable.Cell style={{ width: 140 }}>
                    {invoice?.tempInvNo || "N/A"}
                  </DataTable.Cell>
                  <DataTable.Cell style={{ width: 200 }}>
                    {invoice?.Customer?.CusName || "Unknown Customer"}
                  </DataTable.Cell>
                  <DataTable.Cell numeric style={{ width: 100 }}>
                    {Number(invoice?.netTotal).toFixed(2) || "0.00"}
                  </DataTable.Cell>
                  <DataTable.Cell style={{ width: 80 }}>
                    <TouchableOpacity
                      onPress={() => handleViewInvoice(invoice.tempInvNo)}
                      style={{
                        backgroundColor: "#FF8C00",
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                        borderRadius: 4,
                        marginLeft: 10,
                      }}
                    >
                      <Text style={{ color: "white", textAlign: "center" }}>
                        View
                      </Text>
                    </TouchableOpacity>
                  </DataTable.Cell>
                </DataTable.Row>
              ))}

            <View
              style={{
                marginTop: 8,
                backgroundColor: "#e5e7eb",
                padding: 10,
                borderRadius: 6,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Route Balance: {routeData.total.toFixed(2)}
              </Text>
            </View>
          </View>
        ))}

        <DataTable.Pagination
          page={page}
          numberOfPages={Math.ceil(data.length / itemsPerPage)}
          onPageChange={(page) => setPage(page)}
          label={`${page * itemsPerPage + 1}-${Math.min((page + 1) * itemsPerPage, data.length)} of ${data.length}`}
        />
      </DataTable>

      {/* Modal to show invoice details */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Invoice Details</Text>

            {loadingDetails ? (
              <Text>Loading...</Text>
            ) : selectedInvoiceDetails && selectedInvoiceDetails.length > 0 ? (
              <ScrollView style={{ maxHeight: 300 }}>
                {selectedInvoiceDetails.map((item) => (
                  <View key={item.id} style={styles.detailItem}>
                    <Text style={{ fontWeight: "bold" }}>
                      {item.productName} ({item.productCode})
                    </Text>
                    <Text>Quantity: {item.saleQuantity}</Text>
                    <Text>Unit Price: {item.unitPrice}</Text>
                    <Text>Total Amount: {item.totalAmount}</Text>
                    <Text>
                      Discount: {item.disAmount} ({item.disPresantage}%)
                    </Text>
                    <Text>Return: {item.IsReturn ? "Yes" : "No"}</Text>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <Text>No invoice details available.</Text>
            )}

            <View style={styles.modalButtonRow}>
              {/* <Button title="Print" onPress={handlePrint} /> */}
              <TouchableOpacity
                onPress={() => setIsModalVisible(false)}
                style={{
                  backgroundColor: "transparent",
                  padding: 8,
                  borderRadius: 20,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="close-circle" size={32} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default InvoiceList;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  detailItem: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingBottom: 10,
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
  },
});
