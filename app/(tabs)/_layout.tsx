import { Inter_400Regular, Inter_600SemiBold, useFonts } from '@expo-google-fonts/inter';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Fontisto from '@expo/vector-icons/Fontisto';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SplashScreen, Tabs } from "expo-router";
import { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

SplashScreen.preventAutoHideAsync()
export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
  return <Tabs screenOptions={{
    headerShown: false, 
    tabBarShowLabel: false,
    
    }}>
    <Tabs.Screen name="index" options={{
      title: "Home", 
      tabBarIcon: ({ color, focused }) => <Fontisto size={28} name="home" color={focused ? "#1B5C58" : "#333"} />,
      }}/>
    <Tabs.Screen name="statistics" options={{
      title: "Statistic",
      tabBarIcon: ({ color, focused }) => <FontAwesome6 size={28} name="chart-simple" color={focused ? "#1B5C58" : "#333"} />,
      }}/>
      <Tabs.Screen name="spacer" options={{
      title: "",
      tabBarButton: (props) => (
        <CustomTabBarButton {...props}>
        <FontAwesome6 name="plus" size={30} color="#fff" />
      </CustomTabBarButton>
      ),
      }}/>
    <Tabs.Screen name="wallet" options={{
      title: "Wallet",
      tabBarIcon: ({ color, focused }) => <Ionicons size={28} name="wallet" color={focused ? "#1B5C58" : "#333"} />,
      }}/>
    <Tabs.Screen name="profile" options={{
      title: "Home",
      tabBarIcon: ({ color, focused }) => <Ionicons size={28} name="person-sharp" color={focused ? "#1B5C58" : "#333"} />,
      }}/>
  </Tabs>;
}

function CustomTabBarButton({children, onPress}:any) {
  return (
    <TouchableOpacity
  style={{
    top: -30,
    justifyContent: 'center',
    alignItems: 'center',
    ...styles.shadow,
    }}
    onPress={onPress}
    >
      <View style={{
      width: 70,
      height: 70,
      borderRadius: 35, 
      backgroundColor: '#1F615C',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      {children}
    </View>
  </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  shadow: {
    borderRadius: 35,
    boxShadow: '5px 20px 55px rgba(4, 73, 64, 0.47)',
  }
})