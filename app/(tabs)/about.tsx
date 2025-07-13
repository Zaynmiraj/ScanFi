import React from 'react';
import { ScrollView, View, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import {
  Wifi,
  Shield,
  Smartphone,
  ExternalLink,
  Mail,
  Github,
  Star,
  Heart,
} from 'lucide-react-native';

export default function AboutScreen() {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  const features = [
    {
      icon: Wifi,
      title: 'Easy QR Generation',
      description: 'Create Wi-Fi QR codes instantly with just a few taps',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description:
        'Your network data stays on your device, never uploaded to servers',
    },
    {
      icon: Smartphone,
      title: 'Universal Compatibility',
      description: 'Works with all devices that support QR code scanning',
    },
  ];

  return (
    <ThemedView variant="background" className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6">
          <View className="py-6">
            {/* App Header */}
            <View className="items-center mb-8">
              <View className="w-20 h-20 bg-primary-600 rounded-2xl items-center justify-center mb-4">
                <Wifi size={40} color="white" />
              </View>
              <ThemedText variant="title" className="mb-2 text-center">
                Wi-Fi QR Connect
              </ThemedText>
              <ThemedText variant="caption" className="text-center">
                Version 1.0.0
              </ThemedText>
            </View>

            {/* Description */}
            <ThemedView variant="card" className="rounded-xl p-6 mb-6">
              <ThemedText variant="heading" className="mb-3">
                About This App
              </ThemedText>
              <ThemedText variant="body" className="leading-6">
                Wi-Fi QR Connect makes sharing your Wi-Fi network effortless.
                Simply enter your network details, generate a QR code, and let
                others scan to connect instantly - no more typing complicated
                passwords!
              </ThemedText>
            </ThemedView>

            {/* Features */}
            <ThemedView variant="card" className="rounded-xl p-6 mb-6">
              <ThemedText variant="heading" className="mb-4">
                Key Features
              </ThemedText>

              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <View key={index} className="flex-row mb-4 last:mb-0">
                    <View className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg items-center justify-center mr-3">
                      <IconComponent size={20} color="#0EA5E9" />
                    </View>
                    <View className="flex-1">
                      <ThemedText variant="body" className="font-medium mb-1">
                        {feature.title}
                      </ThemedText>
                      <ThemedText variant="caption">
                        {feature.description}
                      </ThemedText>
                    </View>
                  </View>
                );
              })}
            </ThemedView>

            {/* Privacy & Security */}
            <ThemedView variant="card" className="rounded-xl p-6 mb-6">
              <View className="flex-row items-center mb-3">
                <Shield size={20} color="#10B981" />
                <ThemedText variant="heading" className="ml-2">
                  Privacy & Security
                </ThemedText>
              </View>
              <ThemedText variant="body" className="leading-6">
                Your privacy matters. This app stores all data locally on your
                device. No network credentials are ever transmitted to external
                servers or stored in the cloud.
              </ThemedText>
            </ThemedView>

            {/* Contact & Links */}
            <ThemedView variant="card" className="rounded-xl p-6 mb-6">
              <ThemedText variant="heading" className="mb-4">
                Get in Touch
              </ThemedText>

              <TouchableOpacity
                onPress={() => handleOpenLink('mailto:support@wifiqr.app')}
                className="flex-row items-center justify-between p-3 rounded-lg mb-2 active:bg-gray-100 dark:active:bg-gray-700"
              >
                <View className="flex-row items-center">
                  <Mail size={20} color="#0EA5E9" />
                  <ThemedText variant="body" className="ml-3">
                    Support & Feedback
                  </ThemedText>
                </View>
                <ExternalLink size={16} color="#9CA3AF" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  handleOpenLink('https://github.com/zaynmiraj/scanfi')
                }
                className="flex-row items-center justify-between p-3 rounded-lg mb-2 active:bg-gray-100 dark:active:bg-gray-700"
              >
                <View className="flex-row items-center">
                  <Github size={20} color="#0EA5E9" />
                  <ThemedText variant="body" className="ml-3">
                    Open Source
                  </ThemedText>
                </View>
                <ExternalLink size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </ThemedView>

            {/* Rate App */}
            <Button
              title="Rate This App"
              variant="outline"
              icon={<Star size={20} color="#0EA5E9" />}
              onPress={() => handleOpenLink('https://zaynmiraj.com')}
              className="mb-6"
            />

            {/* Footer */}
            <View className="items-center mt-4 mb-8">
              <View className="flex-row items-center">
                <ThemedText variant="caption" className="opacity-50">
                  Made with
                </ThemedText>
                <Heart
                  size={12}
                  color="#EF4444"
                  style={{ marginHorizontal: 4 }}
                />
                <ThemedText variant="caption" className="opacity-50">
                  for secure Wi-Fi sharing
                </ThemedText>
              </View>
              <ThemedText variant="caption" className="opacity-50 mt-1">
                © 2025 Wi-Fi QR Connect
              </ThemedText>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
