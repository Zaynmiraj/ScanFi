import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useTheme } from '@/contexts/ThemeContext';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ 
  label, 
  error, 
  icon, 
  className = '',
  style,
  ...props 
}: InputProps) {
  const { isDark } = useTheme();

  return (
    <View className="mb-4">
      <ThemedText variant="caption" className="mb-2 font-medium">
        {label}
      </ThemedText>
      <ThemedView 
        variant="card" 
        className={`
          border rounded-xl px-4 py-3 flex-row items-center
          ${error ? 'border-red-500' : isDark ? 'border-gray-600' : 'border-gray-300'}
          ${className}
        `}
      >
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          className={`flex-1 text-base ${isDark ? 'text-white' : 'text-gray-900'}`}
          placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
          style={style}
          {...props}
        />
      </ThemedView>
      {error && (
        <ThemedText variant="caption" className="text-red-500 mt-1">
          {error}
        </ThemedText>
      )}
    </View>
  );
}