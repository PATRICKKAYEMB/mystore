import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import React, { use, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';


import ProductCard from '@/components/ProductCard';
import { useQuery } from '@tanstack/react-query';
import { getProduits } from '@/service/produitService';
import { router } from 'expo-router';
import { getCategories } from '@/service/inventaireService';

const Produits = () => {

 const [searchMode, setSearchMode] = useState("name");
  const [search, setSearch] = useState("");

  const { data: cat } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories
  });

  const { data: products } = useQuery({
    
    queryKey: ['produits', searchMode, search], 
    queryFn: () => getProduits(searchMode, search)
  });

  const categories = cat || [];
  const produits = products || [];
  return (
    <View className="flex-1 bg-white">
      {/* 🔍 SEARCH BAR */}
      <View className="flex-row items-center px-3 py-2 mx-3 mt-12 bg-gray-100 border border-gray-200 rounded-full">
        <TextInput
          placeholder={searchMode === "name" ? "Nom du produit..." : "Code barre..."}
          value={search}
          onChangeText={setSearch}
          className="flex-1 h-10 px-2"
        />
        <TouchableOpacity onPress={() => setSearchMode("name")} className="p-1">
          <Ionicons name="text" size={20} color={searchMode === "name" ? "#16a34a" : "#9ca3af"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSearchMode("code")} className="p-1 ml-2">
          <Ionicons name="barcode" size={20} color={searchMode === "code" ? "#16a34a" : "#9ca3af"} />
        </TouchableOpacity>
      </View>

      {/* 🏷️ CATEGORIES */}
      <Text className="px-4 mt-5 text-lg font-bold text-gray-800">Catégories</Text>
      
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={{ paddingHorizontal: 15, paddingBlock: 10 }}
        >
          {categories.map((item: any) => (
            <TouchableOpacity 
              key={item.id} 
              className="items-center p-2 mr-4 border border-green-100 bg-green-50 rounded-2xl"
              style={{ width: 85 }}
            >
              {item.image ? (
                <Image source={{ uri: item.image }} className="w-12 h-12 mb-1 rounded-full" />
              ) : (
                <View className="items-center justify-center w-12 h-12 mb-1 bg-green-200 rounded-full">
                  <Ionicons name="pricetag" size={20} color="green" />
                </View>
              )}
              <Text numberOfLines={1} className="text-[10px] font-bold text-green-700 text-center">
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 📦 PRODUITS */}
      <Text className="px-4 mt-3 text-lg font-bold text-gray-800">Produits ({produits.length})</Text>
      <ScrollView className="flex-1 mt-2">
        {produits.map((prod: any) => (

         
            <ProductCard 
            key={prod.id} 
            id={prod.id} 
            name={prod.name} 
            prix={prod.prix} 
            image={prod.image} 
            quantity={prod.quantite}
          />
            
         
          
        ))}
      </ScrollView>

      {/* ➕ FLOATING BUTTON */}
      <TouchableOpacity
        style={{ elevation: 5 }}
        className="absolute p-4 bg-green-600 rounded-full shadow-lg bottom-6 right-6" 
        onPress={() => router.push('/(drawer)/CreateProduct')}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Produits;