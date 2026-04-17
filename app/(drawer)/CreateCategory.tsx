import {
  View,
  Text,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

import InputText from '@/components/InputText';
import Button from '@/components/Button';
import * as ImagePicker from 'expo-image-picker';

import { useCreateCategory } from '@/hooks/useCategories';

const CreateCategory = () => {

  const { mutate, isPending } = useCreateCategory();
  const [image, setImage] = useState <string | null>(null);
  

  const [name, setName] = useState("");

  const pickImage = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    Alert.alert("Permission refusée", "Autorise l'accès à la galerie");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
}
};
 

  const handleAddCategory = () => {

    if (!name.trim()) {
      Alert.alert("Erreur", "Nom obligatoire");
      return;
    }

  

    mutate(
      {
        name,
        image: image || "https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
      },
      {
        onSuccess: () => {
          Alert.alert("Succès", "Catégorie ajoutée");

          setName("");
          setImage(null);

          router.back();
        },
        onError: () => {
          Alert.alert("Erreur", "Impossible d'ajouter");
        }
      }
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >

      <View>

        {/* HEADER (TON DESIGN EXACT) */}
        <View className="flex-row items-center justify-center mt-16 mb-4">
          <Ionicons name="pricetag-outline" size={26} color="#16a34a" />
          <Text className="ml-2 text-xl font-bold text-center text-green-700">
            Nouvelle catégorie
          </Text>
        </View>

        {/* CONTAINER (TON DESIGN EXACT) */}
        <View className="p-6 mx-4 rounded-lg shadow-md shadow-slate-400">

          {/* INPUT NAME */}
          <InputText
            label="Nom de la catégorie"
            placeholder=" "
            value={name}
            onChangeText={setName}
            icon="text-outline"
          />

          {/* INPUT IMAGE */}
          <View className="flex-row items-center gap-4 p-2 mb-5 rounded-lg bg-slate-100">
              <Text className="mb-2 text-sm font-medium text-gray-700"> Image de la catégorie  </Text>
              <TouchableOpacity onPress={pickImage}>
                <Ionicons name="image-outline" size={24} color="#16a34a" />
              </TouchableOpacity>


                      {image && (
                <View className="w-10 h-10 ">
                  <Image
                    source={{ uri: image }}
                    style={{ width: 40, height: 40, borderRadius: 50 }}
                  />
                </View>
              )}
          </View>
         

          {/* PREVIEW IMAGE (TON DESIGN RESPECTÉ) */}
  

          {/* BUTTON (TON DESIGN + LOADING STATE) */}
          <Button
            title={isPending ? "Ajout..." : "Ajouter la catégorie"}
            onPress={handleAddCategory}
            icon="add-circle-outline"
          />

        </View>

      </View>

    </KeyboardAvoidingView>
  );
};

export default CreateCategory;