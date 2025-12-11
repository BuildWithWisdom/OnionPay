import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Transactions() {
const transactions = [
  {
    id: '1',
    name: 'Upwork',
    date: 'Today',
    amount: '+$892.00',
    image: require('../assets/images/upwork.png'),
    type: 'credit' // Optional: helpful if you want to change text color later
  },
  {
    id: '2',
    name: 'Netflix',
    date: 'Yesterday',
    amount: '-$14.00',
    image: require('../assets/images/netflix-logo-icon.svg'), // Make sure you have this image or reuse upwork
    type: 'debit'
  },
  {
    id: '3',
    name: 'Amazon',
    date: 'Dec 24',
    amount: '-$59.99',
    image: require('../assets/images/logo-amazon.svg'), 
    type: 'debit'
  },
  {
    id: '4',
    name: 'Fiverr',
    date: 'Dec 22',
    amount: '+$350.00',
    image: require('../assets/images/fiverr-1.svg'),
    type: 'credit'
  },
  {
    id: '5',
    name: 'Uber',
    date: 'Dec 20',
    amount: '-$22.50',
    image: require('../assets/images/uber-2.svg'),
    type: 'debit'
  },
  {
    id: '6',
    name: 'Spotify',
    date: 'Dec 18',
    amount: '-$9.99',
    image: require('../assets/images/spotify-2.svg'),
    type: 'debit'
  },
];
  return (
    <>
    {transactions.map(transaction => {
       return <View key={transaction.id} style={styles.transactionContainer}>
        <View style={styles.transactionPlace}>
            <View style={styles.imageContainer}>
                <Image contentFit = "contain" style={styles.image} source={transaction.image}/>
            </View>
            <View>
                <Text style={styles.placeName}>{transaction.name}</Text>
                <Text style={styles.when}>{transaction.date}</Text>
            </View>
        </View>
        <Text style={{
            color: transaction.type === 'credit' ? "#25A969" : '#cf0000ff',
            fontSize: 17,
            }}>{transaction.amount}</Text>
    </View>
    })}
    </>
  )
}

const styles = StyleSheet.create({
      transactionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 15,
  },
  transactionPlace: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  placeName: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 17,
  },
  when: {
    fontFamily: "Inter_400Regular",
  },

  image: {
    width: 40,
    height: 40, 
  },

  imageContainer: {
    height: 60,
    width: 60,
    backgroundColor: "#e6e6e6ff",
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: "center",
  }
})