import { View, Text, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';
import InputText from '@/components/InputText';
import Button from '@/components/Button';
import { addVente, getProductById } from '@/service/produitService';

const SellProduct = () => {
  const { id } = useLocalSearchParams();
  const queryClient = useQueryClient();
  
  const [quantity, setQuantity] = useState("1");
  const [sellingPrice, setSellingPrice] = useState(""); 

  const { data: product } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(Number(id)),
  });

  // Load default price from product data
  useEffect(() => {
    if (product) setSellingPrice(product.prix.toString());
  }, [product]);

  const { mutate, isPending } = useMutation({
    mutationFn: () => addVente(Number(id), Number(quantity), Number(sellingPrice)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produits'] });
      Alert.alert("Success", "Sale recorded successfully!");
      router.back();
    },
    onError: () => Alert.alert("Error", "Insufficient stock or database error")
  });

  // Validation function before mutation
  const handleConfirmSale = () => {
    const qty = Number(quantity);
    const price = Number(sellingPrice);

    if (qty <= 0 || isNaN(qty)) {
      return Alert.alert("Error", "Please enter a valid quantity.");
    }
    
    if (price <= 0 || isNaN(price)) {
      return Alert.alert("Error", "Please enter a valid price.");
    }
    
    if (qty > (product?.quantite || 0)) {
      return Alert.alert("Warning", "Not enough stock available!");
    }
    
    mutate();
  };

  const totalAmount = (Number(quantity) || 0) * (Number(sellingPrice) || 0);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      className="flex-1 bg-white"
    >
      <ScrollView className="p-6">
        <View className="items-center mt-8 mb-6">
          <View className="p-4 mb-3 bg-orange-100 rounded-full">
            <Ionicons name="cart-outline" size={40} color="#f97316" />
          </View>
          <Text className="text-2xl font-black text-gray-900">New Sale</Text>
          <Text className="text-lg font-bold text-green-700">{product?.name}</Text>
          <Text className="text-gray-400">Current Stock: {product?.quantite}</Text>
        </View>

        <View className="bg-gray-50 p-6 rounded-[30px] border border-gray-100">
          <InputText 
            label="Quantity to sell" 
            value={quantity} 
            onChangeText={setQuantity} 
            keyboardType="numeric"
            icon="layers-outline" 
          />

          <InputText 
            label="Unit Price (FC)" 
            value={sellingPrice} 
            onChangeText={setSellingPrice} 
            keyboardType="numeric"
            icon="cash-outline" 
          />

          {/* TOTAL RECAP */}
          <View className="flex-row items-center justify-between p-5 mt-6 bg-orange-600 shadow-lg rounded-2xl shadow-orange-200">
            <Text className="font-bold text-white uppercase">Total Amount</Text>
            <Text className="text-2xl font-black text-white">{totalAmount} FC</Text>
          </View>

          <View className="mt-8">
            <Button 
              title={isPending ? "Processing..." : "Confirm Sale"} 
              onPress={handleConfirmSale} 
              icon="checkmark-done-circle-outline" 
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SellProduct;