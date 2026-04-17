import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import CategoryCard from '@/components/CategoryCard';
import { ScrollView } from 'react-native-gesture-handler';
import { router } from 'expo-router';
import { useCategories } from '@/hooks/useCategories';

const Categorie = () => {

  const { data: categories, isLoading, error, } = useCategories();
 
  

  return (
    <View className="flex-1">

   
      <Text className='px-3 mt-4 mb-3 text-2xl font-bold text-green-900'>
        Categorie
      </Text>

    
      {isLoading && (
        <View className="items-center mt-10">
          <ActivityIndicator size="large" color="#16a34a" />
        </View>
      )}

   
      {error && (
        <Text className="text-center text-red-500">
          Erreur de chargement
        </Text>
      )}

      <ScrollView className="gap-3 px-3 mb-2">

        {categories?.map((cat:any) => (
          <CategoryCard
            key={cat.id}
            id={cat.id}
            title={cat.name}
            image={cat.image}
          />
        ))}

      </ScrollView>

  
      <TouchableOpacity
        onPress={() => router.push('/(drawer)/CreateCategory')}
        className="absolute p-4 bg-green-500 rounded-full bottom-5 right-5"
      >
        <Ionicons name="add" size={26} color="white" />
      </TouchableOpacity>

    </View>
  );
};

export default Categorie;