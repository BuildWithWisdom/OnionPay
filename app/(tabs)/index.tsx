import TotalBalanceCard from '@/components/TotalBalanceCard';
import Transactions from '@/components/Transactions';

import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.mainHeader}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Afternoon,</Text>
            <Text style={styles.name}>Wisdom Dev</Text>
          </View>

          <View style={styles.iconContainer}>
            <Ionicons name="notifications-outline" size={26} color={"white"}/>
          </View>
        </View>
        <TotalBalanceCard />
        <ScrollView style={styles.history} contentContainerStyle={{ paddingBottom: 20 }}>
          <View style={styles.transactionHistoryContainer}>
            <Text style={styles.transactionHistoryText}>Transaction History</Text>
            <Text style={styles.seeAll}>see all</Text>
          </View>

          <Transactions />
        </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  transactionHistoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
  },
  transactionHistoryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
  },
  seeAll: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
  },
  mainHeader: {
    flex: 1,
    position: "relative",
  },
  header: {
    height: 300,
    backgroundColor: "#2F7E79",
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
    paddingTop: 80,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  greeting: {
    color: "white",
    fontSize: 14,
    fontFamily: "Inter_400Regular"
  },
  name: {
    color: "white",
    fontSize: 20,
    fontFamily: "Inter_400Regular"
  },

  iconContainer: {
    backgroundColor: "#3f8883ff",
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.8,
    borderRadius: 6,
  },

  history: {
    marginTop: 130,
    paddingHorizontal: 20
  },
})
