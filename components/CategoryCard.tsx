import { View, Text, TouchableOpacity, Alert, Image } from 'react-native'

import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons'
import { router } from 'expo-router'
import { useDeleteCategory } from '@/hooks/useCategories'


const CategoryCard = ({ id, title, image }: { id: number, title: string, image: any }) => {

 const {mutate} = useDeleteCategory()

 const deleteCategory =(id:number)=>{

  mutate(id)
  
 }

 const confirmerSuppression =()=>{
  
  Alert.alert("Confirmation","Voulez-vous vraiment suprimer",[
    {
      text:"Annuler"
    },
    {
      text:"Supprimer",
      onPress:()=> deleteCategory(id)
    }
  ],{cancelable:true})
 }

 


  return (


    <View className="flex-row items-center justify-between mx-3 mb-3 border-b border-gray-300 rounded-lg">
           <View className="flex-row items-center justify-center gap-1 py-1 pr-3 mb-4 mr-2 rounded-full">
              <Image 
                  source={{ uri: image }}  
                  className="w-[70px] h-[70px] rounded-lg" // Ajoutez des dimensions ici
                />
               
                <Text className="text-[16px] font-semibold text-green-500">{title}</Text>
           </View>

           {/* actions */}

           <View className="flex-row gap-3">
            
            <TouchableOpacity onPress={()=>router.push({ pathname: '/(drawer)/CategoryEditor', params: { id: id } })}>
                <Ionicons name="pencil-outline" size={22} color="#16a34a" />
            </TouchableOpacity>
                
            <TouchableOpacity onPress={confirmerSuppression}>
                <Ionicons name="trash-outline" size={22} color="#ef4444" />
            </TouchableOpacity>
                
               
           </View>
      
      
    </View>
    
  )
}

export default CategoryCard