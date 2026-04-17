import React, { useState, useEffect } from 'react';
import { View, Text, Alert, Image, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';

import InputText from '@/components/InputText';
import Button from '@/components/Button';
import { getCategoryById, updateCategory } from '@/service/inventaireService';

const CategoryEditor = () => {
  const { id } = useLocalSearchParams();
  const queryClient = useQueryClient();
  
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);

  // 1. Récupérer les données existantes
  const { data: category, isLoading } = useQuery({
    queryKey: ['category', id],
    queryFn: () => getCategoryById(Number(id)),
    enabled: !!id,
  });

  // 2. Remplir le formulaire quand les données arrivent
  useEffect(() => {
    if (category) {
      setName(category.name);
      setImage(category.image);
    }
  }, [category]);

  // 3. Mutation pour la mise à jour
  const { mutate, isPending } = useMutation({
    mutationFn: (data:{ name: string; image: string }) => 
      updateCategory(Number(id), data.name, data.image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      Alert.alert("Succès", "Catégorie mise à jour");
      router.back();
    },
    onError: () => {
      Alert.alert("Erreur", "Impossible de modifier la catégorie");
    }
  });

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleUpdate = () => {
    if (!name.trim()) {
      Alert.alert("Erreur", "Nom obligatoire");
      return;
    }
    mutate({ name, image });
  };

  if (isLoading) return <Text>Chargement...</Text>;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-white">
      <View>
        <View className="flex-row items-center justify-center mt-16 mb-4">
          <Ionicons name="pencil-outline" size={26} color="#16a34a" />
          <Text className="ml-2 text-xl font-bold text-center text-green-700">
            Modifier la catégorie
          </Text>
        </View>

        <View className="p-6 mx-4 bg-white rounded-lg shadow-md">
          <InputText
            label="Nom de la catégorie"
            placeholder="Ex: Boissons"
            value={name} // On utilise l'état local
            onChangeText={setName}
            icon="text-outline"
          />

          <View className="flex-row items-center gap-4 p-2 mb-5 rounded-lg bg-slate-100">
            <Text className="text-sm font-medium text-gray-700">Image :</Text>
            <TouchableOpacity onPress={pickImage}>
              <Ionicons name="image-outline" size={30} color="#16a34a" />
            </TouchableOpacity>

            {image && (
              <Image source={{ uri: image }} style={{ width: 50, height: 50, borderRadius: 8 }} />
            )}
          </View>

          <Button
            title={isPending ? "Mise à jour..." : "Enregistrer les modifications"}
            onPress={handleUpdate}
            icon="save-outline"
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default CategoryEditor;