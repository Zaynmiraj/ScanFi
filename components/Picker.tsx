import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList } from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useTheme } from '@/contexts/ThemeContext';
import { ChevronDown, Check } from 'lucide-react-native';

interface PickerOption {
  label: string;
  value: string;
}

interface PickerProps {
  label: string;
  value: string;
  options: PickerOption[];
  onValueChange: (value: string) => void;
  error?: string;
}

export function Picker({ 
  label, 
  value, 
  options, 
  onValueChange, 
  error 
}: PickerProps) {
  const { isDark } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const selectedOption = options.find(option => option.value === value);

  return (
    <View className="mb-4">
      <ThemedText variant="caption" className="mb-2 font-medium">
        {label}
      </ThemedText>
      
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
      >
        <ThemedView 
          variant="card" 
          className={`
            border rounded-xl px-4 py-3 flex-row items-center justify-between
            ${error ? 'border-red-500' : isDark ? 'border-gray-600' : 'border-gray-300'}
          `}
        >
          <ThemedText>
            {selectedOption?.label || 'Select an option'}
          </ThemedText>
          <ChevronDown 
            size={20} 
            color={isDark ? '#9CA3AF' : '#6B7280'} 
          />
        </ThemedView>
      </TouchableOpacity>

      {error && (
        <ThemedText variant="caption" className="text-red-500 mt-1">
          {error}
        </ThemedText>
      )}

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-black/50 justify-center px-4">
          <ThemedView variant="card" className="rounded-xl max-h-80">
            <View className="p-4 border-b border-gray-200 dark:border-gray-600">
              <ThemedText variant="heading">
                {label}
              </ThemedText>
            </View>
            
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="px-4 py-3 flex-row items-center justify-between border-b border-gray-100 dark:border-gray-700"
                  onPress={() => {
                    onValueChange(item.value);
                    setModalVisible(false);
                  }}
                >
                  <ThemedText>{item.label}</ThemedText>
                  {item.value === value && (
                    <Check size={20} color="#0EA5E9" />
                  )}
                </TouchableOpacity>
              )}
            />
            
            <TouchableOpacity
              className="p-4"
              onPress={() => setModalVisible(false)}
            >
              <ThemedText className="text-primary-600 text-center">
                Cancel
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </View>
      </Modal>
    </View>
  );
}