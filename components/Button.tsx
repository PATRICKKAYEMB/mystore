import { TouchableOpacity, Text, View } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

const Button = ({
  title,
  onPress,
  icon,
  color = "#16a34a"
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: color,
        padding: 14,
        borderRadius: 10
      }}
    >
      <View className="flex-row items-center justify-center">

        {icon && (
          <Ionicons name={icon} size={20} color="white" />
        )}

        <Text className="ml-2 font-bold text-white">
          {title}
        </Text>

      </View>
    </TouchableOpacity>
  );
};

export default Button;