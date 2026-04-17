import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#ffd33d',
        tabBarInactiveTintColor: '#9ca3af',
        headerStyle: {
          backgroundColor: '#25292e',
        },
        headerShadowVisible: false,
        headerTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#25292e',
          borderTopWidth: 1,
          borderTopColor: '#3b3f44',
          height: 80,
          paddingBottom: 10,
        },
      
        headerLeft: () => (
          <DrawerToggleButton tintColor="#fff"  />
        ),
      }}
    >
      {/* Onglet Accueil (Dashboard) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
          ),
        }}
      />

      {/* Onglet À Propos */}
      <Tabs.Screen
        name="produit"
        options={{
          title: 'Produit',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'cube' : 'cube-outline'} 
              color={color} 
              size={24}
            />
          ),
        }}
      />

     

      <Tabs.Screen   
        name='Categorie' 
        options={{
          title: 'Catégorie',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
                name={focused ? 'grid' : 'grid-outline'} 
                size={24} 
                color={color} 
              />
          ),
        }}
      />
    </Tabs>
  );
}