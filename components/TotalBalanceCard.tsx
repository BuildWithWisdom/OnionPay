import Entypo from '@expo/vector-icons/Entypo'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Dimensions, StyleSheet, Text, View } from 'react-native'

export default function TotalBalanceCard() {
  return (
    <View style={styles.totalBalance}>
      <View>
        <View style={styles.balance}>
          <Text style={styles.balanceDescript}>Total balance</Text>
          <Entypo name="dots-three-horizontal" size={24} color="white" />
        </View>
          <Text style={styles.balanceAmount}>$2,548.00</Text>  
      </View>

      <View style={styles.incomeExpenseContainer}>
        <View style={styles.spendingContainer}>

          <View style={styles.textContainer}>
            <View style={styles.incomeExpenseIconContainer}>
              <Ionicons name='arrow-down' size={16} color="white"/>
            </View>
            <Text style={styles.incomeDescription}>Income</Text>
          </View>

          <View style={styles.textContainer}>
            <View style={styles.incomeExpenseIconContainer}>
              <Ionicons name='arrow-up' size={16} color="white"/>
            </View>
            <Text style={styles.incomeDescription}>Expense</Text>
          </View>
        </View>
        <View style={styles.spendingContainer}>
          <Text style={styles.incomeAmount}>$1,200.00</Text>
          <Text style={styles.incomeAmount}>$284.00</Text>
        </View>
      </View>
  </View>
  )
}
const {height} = Dimensions.get('window')
const styles = StyleSheet.create({
    totalBalance: {
    backgroundColor: "#1B5C58",
    height: 200,
    marginHorizontal: 15,
    paddingHorizontal: 20,
    paddingVertical: 20,
    position: "absolute",
    top: 180,
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 20,
    boxShadow: '5px 10px 70px rgba(4, 73, 64, 0.47)',
    justifyContent: "center"
  },
  balance: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  balanceDescript: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "white",
  },

  balanceAmount: {
    fontSize: 25,
    fontFamily: "Inter_400Regular",
    color: "white",
  },

  incomeExpenseContainer: {
    paddingTop: 30,
  },
  spendingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
    textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", 
    gap: 5,
    paddingBottom: 5,
  },
  incomeExpenseIconContainer: {
    backgroundColor: "#327571ff",
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.8,
    borderRadius: 15,
  },

  incomeDescription: {
    color: "white",
    fontSize: 14,
    fontFamily: "Inter_400Regular"
  },
  incomeAmount: {
    color: "white",
    fontSize: 19,
    fontFamily: "Inter_400Regular"
  },
})