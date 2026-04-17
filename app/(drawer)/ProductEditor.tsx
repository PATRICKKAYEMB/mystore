import { View, Text, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import InputText from '@/components/InputText';
import Button from '@/components/Button';
import { getCategories } from '@/service/inventaireService';
import { getProductById, updateProduct } from '@/service/produitService';

const ProductEditor = () => {
  const queryClient = useQueryClient();
  const { id } = useLocalSearchParams();

  // États du formulaire
  const [name, setName] = useState<string>("");
  const [prix, setPrix] = useState<string>("");
  const [quantite, setQuantite] = useState<string>("");
  const [image, setImage] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);

  // 1. Charger les catégories pour le sélecteur horizontal
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories
  });

  // 2. Charger les données actuelles du produit
  const { data: product, isLoading: isLoadingProduct } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(Number(id)),
    enabled: !!id
  });

  // 3. Remplir les champs dès que les données du produit sont chargées
  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrix(String(product.prix));
      setQuantite(String(product.quantite));
      setImage(product.image);
      setSelectedCat(product.categorie_id);
    }
  }, [product]);

  // 4. Mutation pour la mise à jour
  const { mutate, isPending } = useMutation({
    mutationFn: (vars: any) => updateProduct(
      Number(id),
      vars.name,
      vars.prix,
      vars.quantite,
      vars.image,
      new Date().toLocaleDateString(), // ou garder la date initiale si tu préfères
      vars.catId
    ),
    onSuccess: () => {
      // On rafraîchit les listes pour voir les changements
      queryClient.invalidateQueries({ queryKey: ['produits'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      Alert.alert("Succès", "Produit mis à jour");
      router.back();
    },
    onError: () => Alert.alert("Erreur", "Impossible de modifier le produit")
  });

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const onUpdate = () => {
    if (!name || !prix || !quantite || !selectedCat) {
      return Alert.alert("Attention", "Veuillez remplir tous les champs");
    }

    mutate({
      name,
      prix: Number(prix),
      quantite: Number(quantite),
      image: image || "https://cdn-icons-png.flaticon.com/512/1170/1170577.png",
      catId: selectedCat
    });
  };

  // Petit état de chargement si les données ne sont pas encore là
  if (isLoadingProduct) {
    return (
      <View className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator size="large" color="#16a34a" />
        <Text className="mt-2 text-gray-500">Chargement du produit...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <ScrollView>
        {/* HEADER - Style identique à CreateProduct */}
        <View className="flex-row items-center justify-center mt-16 mb-4">
          <Ionicons name="create-outline" size={28} color="#16a34a" />
          <Text className="ml-2 text-xl font-bold text-green-700">Modifier le Produit</Text>
        </View>

        {/* CONTAINER DU FORMULAIRE */}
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

          <Text className="mt-2 mb-2 font-semibold text-gray-600">Catégorie</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            {categories?.map((cat: any) => (
              <TouchableOpacity 
                key={cat.id}
                onPress={() => setSelectedCat(cat.id)}
                className={`mr-3 p-3 rounded-2xl items-center border ${selectedCat === cat.id ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
              >
                <Text className={`text-[10px] font-bold ${selectedCat === cat.id ? 'text-green-700' : 'text-gray-500'}`}>
                    {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* SÉLECTEUR D'IMAGE */}
          <TouchableOpacity onPress={pickImage} className="flex-row items-center p-4 mb-8 border border-gray-300 border-dashed bg-gray-50 rounded-xl">
            <View className="items-center justify-center bg-white border border-gray-200 rounded-lg w-14 h-14">
              {image ? <Image source={{uri: image}} className="w-full h-full rounded-lg" /> : <Ionicons name="camera" size={24} color="#16a34a" />}
            </View>
            <Text className="ml-4 text-gray-500">Changer la photo</Text>
          </TouchableOpacity>

          {/* BOUTON DE VALIDATION */}
          <Button 
            title={isPending ? "Mise à jour..." : "Enregistrer les modifications"} 
            onPress={onUpdate} 
            icon="save-outline" 
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ProductEditor;