import React from 'react';
import { Switch as RNSwitch, View } from 'react-native';
import { ThemedText } from './ThemedText';

interface SwitchProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  description?: string;
}

export function Switch({ label, value, onValueChange, description }: SwitchProps) {
  return (
    <View className="flex-row items-center justify-between py-3">
      <View className="flex-1 mr-4">
        <ThemedText variant="body" className="font-medium">
          {label}
        </ThemedText>
        {description && (
          <ThemedText variant="caption" className="mt-1">
            {description}
          </ThemedText>
        )}
      </View>
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#767577', true: '#0EA5E9' }}
        thumbColor={value ? '#ffffff' : '#f4f3f4'}
      />
    </View>
  );
}