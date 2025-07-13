import React from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/contexts/ThemeContext';
import { useWiFi } from '@/contexts/WiFiContext';
import {
  Moon,
  Sun,
  Smartphone,
  Trash2,
  Download,
  Palette,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const { isDark, theme, setTheme } = useTheme();
  const { savedNetworks } = useWiFi();

  const handleClearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all saved QR codes and reset all settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove(['wifiNetworks', 'theme']);
              Alert.alert('Success', 'All data has been cleared.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data.');
            }
          },
        },
      ]
    );
  };

  const themeOptions = [
    { key: 'light', label: 'Light', icon: Sun },
    { key: 'dark', label: 'Dark', icon: Moon },
    { key: 'system', label: 'System', icon: Smartphone },
  ];

  return (
    <ThemedView variant="background" className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6">
          <View className="py-6">
            <ThemedText variant="title" className="mb-8 text-center">
              Settings
            </ThemedText>

            {/* Theme Section */}
            <ThemedView variant="card" className="rounded-xl p-4 mb-6">
              <View className="flex-row items-center mb-4">
                <Palette size={20} color="#0EA5E9" />
                <ThemedText variant="heading" className="ml-3">
                  Appearance
                </ThemedText>
              </View>

              {themeOptions.map((option) => {
                const IconComponent = option.icon;
                const isSelected = theme === option.key;

                return (
                  <TouchableOpacity
                    key={option.key}
                    onPress={() =>
                      setTheme(option.key as 'light' | 'dark' | 'system')
                    }
                    className={`
                      flex-row items-center justify-between p-3 rounded-lg mb-2
                      ${isSelected ? 'bg-primary-100 dark:bg-primary-900' : ''}
                    `}
                  >
                    <View className="flex-row items-center">
                      <IconComponent
                        size={20}
                        color={
                          isSelected
                            ? '#0EA5E9'
                            : isDark
                            ? '#9CA3AF'
                            : '#6B7280'
                        }
                      />
                      <ThemedText
                        variant="body"
                        className={`ml-3 ${
                          isSelected ? 'text-primary-600' : ''
                        }`}
                      >
                        {option.label}
                      </ThemedText>
                    </View>
                    {isSelected && (
                      <View className="w-2 h-2 bg-primary-600 rounded-full" />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ThemedView>

            {/* Storage Section */}
            <ThemedView variant="card" className="rounded-xl p-4 mb-6">
              <View className="flex-row items-center mb-4">
                <Download size={20} color="#0EA5E9" />
                <ThemedText variant="heading" className="ml-3">
                  Storage
                </ThemedText>
              </View>

              <View className="flex-row justify-between items-center py-3">
                <View>
                  <ThemedText variant="body">Saved QR Codes</ThemedText>
                  <ThemedText variant="caption">
                    {savedNetworks.length} item
                    {savedNetworks.length !== 1 ? 's' : ''} stored
                  </ThemedText>
                </View>
                <ThemedText variant="caption">
                  ~{Math.round(savedNetworks.length * 0.5)}KB
                </ThemedText>
              </View>

              <TouchableOpacity
                onPress={handleClearAllData}
                className="flex-row items-center justify-center bg-red-600 p-3 rounded-lg mt-4"
              >
                <Trash2 size={20} color="white" />
                <ThemedText variant="button" className="text-white ml-2">
                  Clear All Data
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>

            {/* App Info */}
            <ThemedView variant="card" className="rounded-xl p-4">
              <ThemedText variant="heading" className="mb-4">
                App Information
              </ThemedText>

              <View className="space-y-3">
                <View className="flex-row justify-between">
                  <ThemedText variant="caption">Version</ThemedText>
                  <ThemedText variant="caption">1.0.0</ThemedText>
                </View>
              </View>
            </ThemedView>

            <View className="mt-8 mb-4">
              <ThemedText variant="caption" className="text-center opacity-50">
                Developed by:{' '}
                <ThemedText variant="caption" className="underline">
                  ZaYn Miraj
                </ThemedText>
              </ThemedText>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
