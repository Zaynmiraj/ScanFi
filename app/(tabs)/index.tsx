import React, { useState } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Input } from '@/components/Input';
import { Picker } from '@/components/Picker';
import { Switch } from '@/components/Switch';
import { Button } from '@/components/Button';
import { generateWiFiQRString, validateWiFiForm } from '@/utils/qrGenerator';
import { Wifi, Lock, Eye, QrCode } from 'lucide-react-native';

const encryptionOptions = [
  { label: 'WPA/WPA2 (Recommended)', value: 'WPA' },
  { label: 'WPA2', value: 'WPA2' },
  { label: 'WEP (Legacy)', value: 'WEP' },
  { label: 'No Password (Open)', value: 'nopass' },
];

export default function HomeScreen() {
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [encryption, setEncryption] = useState('WPA');
  const [hidden, setHidden] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleGenerateQR = () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    const validationError = validateWiFiForm(ssid, password, encryption);
    if (validationError) {
      Alert.alert('Validation Error', validationError);
      return;
    }

    // Generate QR string
    const qrString = generateWiFiQRString(ssid, password, encryption, hidden);

    // Navigate to preview screen with data
    router.push({
      pathname: '/qr-preview',
      params: {
        ssid,
        password,
        encryption,
        hidden: hidden.toString(),
        qrString,
      },
    });
  };

  return (
    <ThemedView variant="background" className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6">
          <View className="py-6">
            <ThemedText variant="title" center className="mb-2">
              Wi-Fi QR Generator
            </ThemedText>
            <ThemedText variant="caption" center className="mb-8 opacity-70">
              Create QR codes to share your Wi-Fi network easily
            </ThemedText>

            <ThemedView variant="card" className="rounded-2xl p-6 shadow-lg mb-6">
              <Input
                label="Network Name (SSID)"
                value={ssid}
                onChangeText={setSsid}
                placeholder="Enter your Wi-Fi network name"
                maxLength={32}
                icon={<Wifi size={20} color="#0EA5E9" />}
                error={errors.ssid}
              />

              <Picker
                label="Security Type"
                value={encryption}
                options={encryptionOptions}
                onValueChange={setEncryption}
                error={errors.encryption}
              />

              {encryption !== 'nopass' && (
                <Input
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your Wi-Fi password"
                  secureTextEntry={!showPassword}
                  icon={<Lock size={20} color="#0EA5E9" />}
                  error={errors.password}
                />
              )}

              {encryption !== 'nopass' && (
                <Switch
                  label="Show Password"
                  value={showPassword}
                  onValueChange={setShowPassword}
                  description="Toggle to show/hide password while typing"
                />
              )}

              <Switch
                label="Hidden Network"
                value={hidden}
                onValueChange={setHidden}
                description="Enable if your network doesn't broadcast its name"
              />
            </ThemedView>

            <Button
              title="Generate QR Code"
              onPress={handleGenerateQR}
              size="large"
              icon={<QrCode size={20} color="white" />}
              disabled={!ssid.trim()}
            />

            <ThemedView variant="surface" className="rounded-xl p-4 mt-6">
              <View className="flex-row items-center mb-2">
                <Eye size={16} color="#F59E0B" />
                <ThemedText variant="caption" className="ml-2 font-medium text-amber-600">
                  Privacy Tip
                </ThemedText>
              </View>
              <ThemedText variant="caption" className="opacity-70">
                Only share Wi-Fi QR codes with people you trust. Anyone with the QR code can access your network.
              </ThemedText>
            </ThemedView>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}