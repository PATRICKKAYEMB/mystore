import Ionicons from "@expo/vector-icons/Ionicons";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { View, Text } from "react-native";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#25292e' },
        headerTintColor: '#fff',
        drawerStyle: { backgroundColor: '#25292e', width: 280 },
        drawerActiveTintColor: '#ffd33d',
        drawerInactiveTintColor: '#fff',
      }}
      drawerContent={(props) => (
        <DrawerContentScrollView {...props}>
          <View className="p-5 mb-4 border-b border-gray-700">
            <Text className="text-[#ffd33d] text-xl font-bold"> MY Store </Text>
          </View>

          <DrawerItem
            label="Tableau de bord"
            labelStyle={{ color: '#fff' }}
            onPress={() => router.push("/(drawer)/(tabs)")}
            icon={({ size }) => <Ionicons name="home-outline" color="#fff" size={size} />}
          />
          
          <DrawerItem
            label="Historique Achats"
            labelStyle={{ color: '#fff' }}
            onPress={() => router.push("/(drawer)/HistoriqueAchat")}
            icon={({ size }) => <Ionicons name="school-outline" color="#ffd33d" size={size} />}
          />

          <DrawerItem
            label="Historique des ventes"
            labelStyle={{ color: '#fff' }}
            onPress={() => router.push("/(drawer)/HistoriqueVente")}
            icon={({ size }) => <Ionicons name="layers-outline" color="#ffd33d" size={size} />}
          />
        </DrawerContentScrollView>
      )}
    >
      <Drawer.Screen name="(tabs)" options={{ title: "Dashboard", headerShown: false }} />
      <Drawer.Screen name="HistoriqueAchat" options={{ title: "Historique Achat" }} />
      <Drawer.Screen name="HistoriqueVente" options={{ title: "Historique Vente" }} />
    </Drawer>
  );
}