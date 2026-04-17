import { View, Text, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import InputText from '@/components/InputText';
import Button from '@/components/Button';
import { getCategories } from '@/service/inventaireService';
import { createProduct } from '@/service/produitService';


const CreateProduct = () => {
  const queryClient = useQueryClient();
  
  // États du formulaire
  const [name, setName] = useState<string>("");
  const [prix, setPrix] = useState<string>("");
  const [quantite, setQuantite] = useState<string>("");
  const [image, setImage] = useState <string | null>(null);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);

  // Récupérer les catégories pour le choix dynamique
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories
  });

  // Mutation directe
  const { mutate, isPending } = useMutation({
    mutationFn: (vars: any) => createProduct(vars.name, vars.prix, vars.quantite, vars.image, vars.date, vars.catId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produits'] });
      Alert.alert("Succès", "Produit enregistré");
      setName("");
      setPrix("");
      setQuantite("")
      setImage(null)
      router.back();
    },
    onError: () => Alert.alert("Erreur", "Impossible d'enregistrer le produit")
  });

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const onSubmit = () => {
    if (!name || !prix || !quantite || !selectedCat) {
      return Alert.alert("Attention", "Veuillez remplir tous les champs");
    }

    mutate({
      name,
      prix: Number(prix),
      quantite: Number(quantite),
      image: image || "https://cdn-icons-png.flaticon.com/512/1170/1170577.png",
      date: new Date().toLocaleDateString(),
      catId: selectedCat
    });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <ScrollView>
        <View className="flex-row items-center justify-center mt-16 mb-4">
          <Ionicons name="cube-outline" size={28} color="#16a34a" />
          <Text className="ml-2 text-xl font-bold text-green-700">Nouveau Produit</Text>
        </View>

        <View className="p-6 mx-4 bg-white border border-gray-100 shadow-sm rounded-2xl">
        
          <InputText label="Nom du produit" value={name} onChangeText={setName} icon="basket-outline" />
          
          <View className="flex-row justify-between">
            <View className="w-[48%]">
              <InputText label="Prix" keyboardType="numeric" value={prix} onChangeText={setPrix} icon="cash-outline" />
            </View>
            <View className="w-[48%]">
              <InputText label="Quantité" keyboardType="numeric" value={quantite} onChangeText={setQuantite} icon="layers-outline" />
            </View>
          </View>

          <Text className="mb-2 font-semibold text-gray-600">Catégorie</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            {categories?.map((cat: any) => (
              <TouchableOpacity 
                key={cat.id}
                onPress={() => setSelectedCat(cat.id)}
                className={`mr-3 p-3 rounded-2xl items-center border ${selectedCat === cat.id ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
              >
                
                <Text className="text-[10px] font-bold">{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity onPress={pickImage} className="flex-row items-center p-4 mb-8 border border-gray-300 border-dashed bg-gray-50 rounded-xl">
            <View className="items-center justify-center bg-white border border-gray-200 rounded-lg w-14 h-14">
              {image ? <Image source={{uri: image}} className="w-full h-full rounded-lg" /> : <Ionicons name="camera" size={24} color="#16a34a" />}
            </View>
            <Text className="ml-4 text-gray-500">Ajouter une photo</Text>
          </TouchableOpacity>

          <Button title={isPending ? "Enregistrement..." : "Valider"} onPress={onSubmit} icon="checkmark-done" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CreateProduct;