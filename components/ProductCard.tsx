import { View, Text, TouchableOpacity, Image } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react'
import { router } from 'expo-router';
const ProductCard = ({id,name,prix,image,quantity}:{id:number,name:string,prix:number,image:any,quantity:number}) => {
  return (

    <TouchableOpacity onPress={()=>router.push({pathname:'/ProductDetail',params:{id:id}})} className="flex-row justify-between mx-3 mb-3 border-b border-gray-300 rounded-lg" >
        <View className="flex-row items-center p-4 ">
        
            <Image 
                              source={{ uri: image }}  
                              className="w-[70px] h-[70px] rounded-lg mr-4"
                            />

            <View>
                <Text>#{id}</Text>
                <Text className='text-base font-bold text-green-800'>{name}</Text>
                <View className='flex-row gap-5 mt-2'> 
                    <Text>units: {quantity}   |</Text>  
                    <Text>prix: {prix} fc</Text>
                </View>
                
            </View>
        </View>

         {/* ACTION VENDRE */}
      <TouchableOpacity className="items-center justify-center ml-2">
        <Ionicons name="cart-outline" size={24} color="#16a34a" />
        <Text className="text-xs">Vendre</Text>
      </TouchableOpacity>
        
    </TouchableOpacity>
    
  )
}

export default ProductCard