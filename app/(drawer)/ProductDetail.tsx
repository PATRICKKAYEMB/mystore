import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import React from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';
import { deleteProduct, getProductById } from '@/service/produitService';

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const queryClient = useQueryClient();

  // 1. Récupération des données du produit
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(Number(id)),
  });

  // 2. Logique de suppression avec Mutation
  const { mutate: executerSuppression, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteProduct(Number(id)),
    onSuccess: () => {
      // On informe TanStack Query que la liste des produits doit être rafraîchie
      queryClient.invalidateQueries({ queryKey: ['produits'] });
      Alert.alert("Supprimé", "Le produit a été retiré de l'inventaire");
      router.back(); // Retour à la liste
    },
    onError: () => {
      Alert.alert("Erreur", "Impossible de supprimer le produit");
    }
  });

  const confirmerSuppression = () => {
    Alert.alert(
      "Confirmation",
      "Voulez-vous vraiment supprimer ce produit ? Cette action est irréversible.",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Supprimer", 
          style: "destructive", 
          onPress: () => executerSuppression() 
        }
      ],
      { cancelable: true }
    );
  };

  if (isLoading) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color="#16a34a" />
      </View>
    );
  }

  if (!product) return null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* HEADER */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-50">
        <TouchableOpacity onPress={() => router.back()} className="p-2 rounded-full bg-gray-50">
          <Ionicons name="chevron-back" size={24} color="#374151" />
        </TouchableOpacity>
        
        <Text className="text-lg font-bold text-gray-800">Fiche Produit</Text>
        
        <View className="flex-row gap-x-2">
          <TouchableOpacity 
            onPress={confirmerSuppression}
            disabled={isDeleting}
            className="p-2 rounded-full bg-red-50"
          >
            {isDeleting ? <ActivityIndicator size="small" color="#ef4444" /> : <Ionicons name="trash-outline" size={22} color="#ef4444" />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => router.push({ pathname: "/ProductEditor", params: { id: product.id } })}
            className="p-2 rounded-full bg-green-50"
          >
            <Ionicons name="create-outline" size={22} color="#16a34a" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IMAGE DU PRODUIT */}
        <View className="items-center p-4 bg-white shadow-sm">
          <Image 
            source={{ uri: product.image || "https://cdn-icons-png.flaticon.com/512/1170/1170577.png" }} 
            className="w-64 h-64 rounded-3xl"
            resizeMode="contain"
          />
        </View>

        {/* INFOS PRINCIPALES */}
        <View className="p-6">
          

          <Text className="mb-2 text-3xl font-extrabold text-gray-900">{product.name}</Text>
          
          <View className="flex-row items-center mb-6">
            <Ionicons name="time-outline" size={16} color="#9ca3af" />
            <Text className="ml-1 text-sm italic text-gray-400">Ajouté le {product.date_ajout}</Text>
          </View>

          {/* GRILLE D'INFOS */} 
          <View className="flex-row justify-between mb-8">
            <View className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm w-[48%] items-center">
              <View className="p-2 mb-2 rounded-full bg-blue-50">
                <Ionicons name="cash-outline" size={24} color="#3b82f6" />
              </View>
              <Text className="text-xs text-gray-500">Prix Unitaire</Text>
              <Text className="text-xl font-bold text-gray-900">{product.prix} $</Text>
            </View>

            <View className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm w-[48%] items-center">
              <View className={`p-2 rounded-full mb-2 ${product.quantite > 0 ? 'bg-orange-50' : 'bg-red-50'}`}>
                <Ionicons name="cube-outline" size={24} color={product.quantite > 0 ? "#f97316" : "#ef4444"} />
              </View>
              <Text className="text-xs text-gray-500">Stock disponible</Text>
              <Text className={`text-xl font-bold ${product.quantite > 0 ? 'text-gray-900' : 'text-red-600'}`}>
                {product.quantite}
              </Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View className="gap-y-3">
            <TouchableOpacity onPress={()=>router.push({pathname:"/SellProduct", params:{id:product.id}})} className="flex-row items-center justify-center p-4 bg-green-600 shadow-lg rounded-xl shadow-green-200">
              <Ionicons name="cart-outline" size={22} color="white" />
              <Text className="ml-2 text-lg font-bold text-white">Vendre ce produit</Text>
            </TouchableOpacity>

            <TouchableOpacity 
            onPress={() => router.push({ pathname: "/AddStock", params: { id: product.id } })}
            className="flex-row items-center justify-center p-4 bg-white border border-gray-200 rounded-xl">
              <Ionicons name="refresh-outline" size={22} color="#4b5563" />
              <Text className="ml-2 font-bold text-gray-600">Réapprovisionner</Text>
            </TouchableOpacity>
            
           
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetail;