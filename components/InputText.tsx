import { View, Text, TextInput } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

const InputText = ({
  label,
  placeholder,
  value,
  onChangeText,
  icon
}) => {
  return (
    <View className="mt-3 mb-6">

      {/* LABEL */}
      {label && (
        <Text className="mb-1 text-gray-600">
          {label}
        </Text>
      )}

      {/* INPUT */}
      <View className="flex-row items-center px-3 bg-gray-100 rounded-lg">
        
        {icon && (
          <Ionicons name={icon} size={20} color="#6b7280" />
        )}

        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          className="flex-1 px-2 py-3"
        />
      </View>

    </View>
  );
};

export default InputText;