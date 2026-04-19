import { View, Text, FlatList, TouchableOpacity, ScrollView, Platform, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getCategories } from '@/service/inventaireService';
import { getFilteredSales } from '@/service/produitService';

const SalesHistory = () => {
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<'DESC' | 'ASC'>('DESC');

  // Dates: Default from start of month to today
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [endDate, setEndDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState<{ field: 'start' | 'end' | null }>({ field: null });





  // FETCH SALES DATA - Maintenant très propre !
  const { data: sales, isLoading } = useQuery({
    queryKey: ['sales', selectedCat, sortOrder, startDate, endDate],
    queryFn: () => {
      const isoStart = startDate.toISOString().split('T')[0];
      const isoEnd = endDate.toISOString().split('T')[0];
      
      return getFilteredSales(isoStart, isoEnd, selectedCat, sortOrder);
    }
  });

  // ... le reste de ton code UI


  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories });

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker({ field: null });
    if (selectedDate) {
      if (showPicker.field === 'start') setStartDate(selectedDate);
      if (showPicker.field === 'end') setEndDate(selectedDate);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* HEADER & FILTERS */}
      <View className="px-6 pb-4 bg-white shadow-sm pt-14">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-black text-gray-900">Sales Journal</Text>
          <TouchableOpacity 
            onPress={() => setSortOrder(sortOrder === 'DESC' ? 'ASC' : 'DESC')}
            className="p-2 rounded-full bg-orange-50"
          >
            <Ionicons name={sortOrder === 'DESC' ? "funnel" : "funnel-outline"} size={20} color="#f97316" />
          </TouchableOpacity>
        </View>

        {/* DATE RANGE SELECTOR */}
        <View className="flex-row justify-between mb-4 gap-x-2">
          <TouchableOpacity 
            onPress={() => setShowPicker({ field: 'start' })}
            className="flex-row items-center justify-between flex-1 p-3 border border-gray-100 bg-gray-50 rounded-2xl"
          >
            <View>
              <Text className="text-[9px] text-gray-400 uppercase font-black">From</Text>
              <Text className="text-xs font-bold text-gray-700">{startDate.toLocaleDateString('fr-FR')}</Text>
            </View>
            <Ionicons name="calendar-outline" size={16} color="#f97316" />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowPicker({ field: 'end' })}
            className="flex-row items-center justify-between flex-1 p-3 border border-gray-100 bg-gray-50 rounded-2xl"
          >
            <View>
              <Text className="text-[9px] text-gray-400 uppercase font-black">To</Text>
              <Text className="text-xs font-bold text-gray-700">{endDate.toLocaleDateString('fr-FR')}</Text>
            </View>
            <Ionicons name="calendar-outline" size={16} color="#f97316" />
          </TouchableOpacity>
        </View>

        {showPicker.field && (
          <DateTimePicker
            value={showPicker.field === 'start' ? startDate : endDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}

        {/* CATEGORY CHIPS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity 
            onPress={() => setSelectedCat(null)}
            className={`mr-2 px-5 py-2 rounded-full border ${!selectedCat ? 'bg-orange-500 border-orange-500 shadow-sm' : 'bg-white border-gray-100'}`}
          >
            <Text className={`text-xs font-bold ${!selectedCat ? 'text-white' : 'text-gray-400'}`}>All</Text>
          </TouchableOpacity>
          {categories?.map((cat: any) => (
            <TouchableOpacity 
              key={cat.id}
              onPress={() => setSelectedCat(cat.id)}
              className={`mr-2 px-5 py-2 rounded-full border ${selectedCat === cat.id ? 'bg-orange-500 border-orange-500 shadow-sm' : 'bg-white border-gray-100'}`}
            >
              <Text className={`text-xs font-bold ${selectedCat === cat.id ? 'text-white' : 'text-gray-400'}`}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* SALES LIST */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#f97316" className="mt-20" />
      ) : (
        <FlatList
          data={sales}
          keyExtractor={(item: any) => item.id.toString()}
          contentContainerStyle={{ paddingVertical: 20 }}
          ListEmptyComponent={() => (
            <View className="items-center px-10 mt-20">
              <Ionicons name="cart-outline" size={60} color="#d1d5db" />
              <Text className="mt-4 text-center text-gray-400">No sales recorded for this selection.</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View className="flex-row items-center p-4 mx-4 mb-3 bg-white border border-gray-100 shadow-sm rounded-3xl">
              <View className="p-3 rounded-2xl bg-orange-50">
                <Ionicons name="receipt-outline" size={24} color="#f97316" />
              </View>
              
              <View className="flex-1 ml-4">
                <Text className="text-base font-bold text-gray-800" numberOfLines={1}>{item.product_name}</Text>
                <Text className="text-[10px] text-gray-400 font-bold">
                   {item.date_vente.split('-').reverse().join('/')}
                </Text>
              </View>

              <View className="items-end">
                <Text className="text-sm font-bold text-gray-400">Qty: {item.quantite}</Text>
                <Text className="text-lg font-black text-orange-600">{item.total} FC</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default SalesHistory;