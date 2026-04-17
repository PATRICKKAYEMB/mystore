import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';

import InputText from '@/components/InputText';
import Button from '@/components/Button';
import { getProductById ,addApprovisionnement} from '@/service/produitService';


const AddStock = () => {
  
  const { id } = useLocalSearchParams();
  const queryClient = useQueryClient();
  
  const [quantite, setQuantite] = useState("");
  const [prixAchatTotal, setPrixAchatTotal] = useState("");

  // Charger les infos du produit pour afficher le nom
  const { data: product } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(Number(id)),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: () => addApprovisionnement(Number(id), Number(quantite), Number(prixAchatTotal)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produits'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      Alert.alert("Succès", `Le stock de ${product?.name} a été mis à jour.`);
      router.back();
    },
    onError: () => Alert.alert("Erreur", "Impossible de mettre à jour le stock")
  });

  const handleValidation = () => {
    if (!quantite || Number(quantite) <= 0) {
      return Alert.alert("Erreur", "Veuillez saisir une quantité valide");
    }
    mutate();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <ScrollView className="p-6">
        <View className="items-center mt-10 mb-8">
          <View className="p-4 mb-4 bg-green-100 rounded-full">
            <Ionicons name="refresh-outline" size={40} color="#16a34a" />
          </View>
          <Text className="text-2xl font-bold text-gray-800">Réapprovisionnement</Text>
          <Text className="mt-2 text-center text-gray-500">
            Ajouter du stock pour : {"\n"}
            <Text className="font-bold text-green-700">{product?.name}</Text>
          </Text>
        </View>

        <View className="p-6 border border-gray-100 bg-gray-50 rounded-3xl">
          <InputText 
            label="Quantité reçue" 
            placeholder="Ex: 50" 
            value={quantite} 
            onChangeText={setQuantite} 
            keyboardType="numeric"
            icon="layers-outline" 
          />

          <InputText 
            label="Coût total d'achat (Optionnel)" 
            placeholder="Ex: 15000" 
            value={prixAchatTotal} 
            onChangeText={setPrixAchatTotal} 
            keyboardType="numeric"
            icon="cash-outline" 
          />

          <View className="p-4 mt-4 border border-blue-100 bg-blue-50 rounded-xl">
            <Text className="text-xs italic text-blue-700">
              Note : Cette action augmentera le stock actuel de {product?.quantite} unités.
            </Text>
          </View>

          <View className="mt-8">
            <Button 
              title={isPending ? "Mise à jour..." : "Valider l'entrée en stock"} 
              onPress={handleValidation} 
              icon="checkmark-circle-outline" 
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddStock;