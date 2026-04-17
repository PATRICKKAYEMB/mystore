import { View, Text, FlatList, TouchableOpacity, ScrollView, Platform, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';

import { getCategories } from '@/service/inventaireService';
import { getFilteredApprovisionnements } from '@/service/produitService';

const HistoriqueAchat = () => {
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<'DESC' | 'ASC'>('DESC');

  // Dates par défaut : du début du mois à aujourd'hui
  const [dateDebut, setDateDebut] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [dateFin, setDateFin] = useState(new Date());
  const [showPicker, setShowPicker] = useState<{ field: 'debut' | 'fin' | null }>({ field: null });

  // RÉCUPÉRATION DES DONNÉES
  const { data: achats, isLoading } = useQuery({
    queryKey: ['approvisionnements', selectedCat, sortOrder, dateDebut, dateFin],
    queryFn: () => {
      // TRANSFORMATION OBLIGATOIRE POUR SQLITE (AAAA-MM-JJ)
      const isoDebut = dateDebut.toISOString().split('T')[0];
      const isoFin = dateFin.toISOString().split('T')[0];

      return getFilteredApprovisionnements(
        selectedCat || undefined, 
        isoDebut, 
        isoFin, 
        sortOrder
      );
    },
  });

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories });

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowPicker({ field: null });
    if (selectedDate) {
      if (showPicker.field === 'debut') setDateDebut(selectedDate);
      if (showPicker.field === 'fin') setDateFin(selectedDate);
    }
  };

  const formatFrenchDate = (dateStr: string) => {
    // Transforme 2026-04-17 en 17/04/2026
    if (!dateStr || !dateStr.includes('-')) return dateStr;
    return dateStr.split('-').reverse().join('/');
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* HEADER & FILTRES */}
      <View className="px-6 pb-4 bg-white shadow-sm pt-14">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-black text-gray-900">Flux de Stock</Text>
          <TouchableOpacity 
            onPress={() => setSortOrder(sortOrder === 'DESC' ? 'ASC' : 'DESC')}
            className="p-2 bg-green-50 rounded-full"
          >
            <Ionicons name={sortOrder === 'DESC' ? "trending-down" : "trending-up"} size={22} color="#16a34a" />
          </TouchableOpacity>
        </View>

        {/* SÉLECTEURS DE DATE */}
        <View className="flex-row justify-between mb-4 gap-x-2">
          <TouchableOpacity 
            onPress={() => setShowPicker({ field: 'debut' })}
            className="flex-row items-center justify-between flex-1 p-3 border border-gray-100 bg-gray-50 rounded-2xl"
          >
            <View>
              <Text className="text-[9px] text-gray-400 uppercase font-black">Depuis le</Text>
              <Text className="text-xs font-bold text-gray-700">{dateDebut.toLocaleDateString('fr-FR')}</Text>
            </View>
            <Ionicons name="calendar-outline" size={16} color="#16a34a" />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowPicker({ field: 'fin' })}
            className="flex-row items-center justify-between flex-1 p-3 border border-gray-100 bg-gray-50 rounded-2xl"
          >
            <View>
              <Text className="text-[9px] text-gray-400 uppercase font-black">Jusqu'au</Text>
              <Text className="text-xs font-bold text-gray-700">{dateFin.toLocaleDateString('fr-FR')}</Text>
            </View>
            <Ionicons name="calendar-outline" size={16} color="#16a34a" />
          </TouchableOpacity>
        </View>

        {showPicker.field && (
          <DateTimePicker
            value={showPicker.field === 'debut' ? dateDebut : dateFin}
            mode="date"
            display="default"
            onChange={onChangeDate}
            maximumDate={new Date()}
          />
        )}

        {/* BARRE DES CATÉGORIES */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity 
            onPress={() => setSelectedCat(null)}
            className={`mr-2 px-5 py-2 rounded-full border ${!selectedCat ? 'bg-green-600 border-green-600 shadow-md shadow-green-200' : 'bg-white border-gray-100'}`}
          >
            <Text className={`text-xs font-bold ${!selectedCat ? 'text-white' : 'text-gray-400'}`}>Tous</Text>
          </TouchableOpacity>
          {categories?.map((cat: any) => (
            <TouchableOpacity 
              key={cat.id}
              onPress={() => setSelectedCat(cat.id)}
              className={`mr-2 px-5 py-2 rounded-full border ${selectedCat === cat.id ? 'bg-green-600 border-green-600 shadow-md shadow-green-200' : 'bg-white border-gray-100'}`}
            >
              <Text className={`text-xs font-bold ${selectedCat === cat.id ? 'text-white' : 'text-gray-400'}`}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* LISTE DE L'HISTORIQUE */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#16a34a" className="mt-20" />
      ) : (
        <FlatList
          data={achats}
          keyExtractor={(item: any) => item.id.toString()}
          contentContainerStyle={{ paddingVertical: 20 }}
          ListEmptyComponent={() => (
            <View className="items-center mt-20 px-10">
              <Ionicons name="receipt-outline" size={60} color="#d1d5db" />
              <Text className="text-gray-400 text-center mt-4">Aucun approvisionnement trouvé pour cette période ou cette catégorie.</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View className="flex-row items-center p-4 mx-4 mb-3 bg-white border border-gray-100 shadow-sm rounded-3xl">
              <View className="p-3 rounded-2xl bg-blue-50">
                <Ionicons name="cube-outline" size={24} color="#3b82f6" />
              </View>
              
              <View className="flex-1 ml-4">
                <Text className="text-base font-bold text-gray-800" numberOfLines={1}>{item.produit_nom}</Text>
                <Text className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                   {formatFrenchDate(item.date_achat)}
                </Text>
              </View>

              <View className="items-end">
                <Text className="text-lg font-black text-green-700">+{item.quantite}</Text>
                <Text className="text-[10px] font-black text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                    {item.total} FC
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default HistoriqueAchat;