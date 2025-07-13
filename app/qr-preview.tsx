import React, { useState } from 'react';
import { View, ScrollView, Alert, Dimensions } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import * as Sharing from 'expo-sharing';
import * as Clipboard from 'expo-clipboard';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useWiFi } from '@/contexts/WiFiContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ArrowLeft, Download, Share, Copy, Check } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const qrSize = Math.min(width - 80, 280);

export default function QRPreviewScreen() {
  const params = useLocalSearchParams();
  const { saveNetwork } = useWiFi();
  const { isDark } = useTheme();
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const { ssid, password, encryption, hidden, qrString } = params as {
    ssid: string;
    password: string;
    encryption: string;
    hidden: string;
    qrString: string;
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await saveNetwork({
        ssid,
        password,
        encryption: encryption as 'WPA' | 'WPA2' | 'WEP' | 'nopass',
        hidden: hidden === 'true',
        qrString,
      });
      Alert.alert('Success', 'QR code saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save QR code. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    try {
      const wifiInfo = `Wi-Fi Network: ${ssid}\n${encryption !== 'nopass' ? `Password: ${password}\n` : ''}Security: ${encryption}\n\nScan the QR code to connect automatically!`;
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(wifiInfo);
      } else {
        Alert.alert('Sharing not available', 'Sharing is not available on this device.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to share QR code.');
    }
  };

  const handleCopyInfo = async () => {
    try {
      const wifiInfo = `Network: ${ssid}\n${encryption !== 'nopass' ? `Password: ${password}\n` : ''}Security: ${encryption}`;
      await Clipboard.setStringAsync(wifiInfo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      Alert.alert('Error', 'Failed to copy network information.');
    }
  };

  return (
    <ThemedView variant="background" className="flex-1">
      <SafeAreaView className="flex-1">
        <View className="flex-row items-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <Button
            title=""
            variant="outline"
            size="small"
            onPress={() => router.back()}
            icon={<ArrowLeft size={20} color="#0EA5E9" />}
            className="mr-4 w-12 h-12 rounded-full"
          />
          <ThemedText variant="heading">QR Code Preview</ThemedText>
        </View>

        <ScrollView className="flex-1 px-6">
          <View className="py-6">
            {/* QR Code Card */}
            <ThemedView variant="card" className="rounded-2xl p-8 items-center shadow-lg mb-6">
              <ThemedText variant="heading" className="mb-6 text-center">
                {ssid}
              </ThemedText>
              
              <View className="bg-white p-6 rounded-xl shadow-sm">
                <QRCode
                  value={qrString}
                  size={qrSize}
                  color="#000000"
                  backgroundColor="#FFFFFF"
                />
              </View>

              <ThemedText variant="caption" className="mt-4 text-center">
                Scan this QR code to connect to the Wi-Fi network
              </ThemedText>
            </ThemedView>

            {/* Network Info */}
            <ThemedView variant="card" className="rounded-xl p-4 mb-6">
              <ThemedText variant="heading" className="mb-3">
                Network Information
              </ThemedText>
              
              <View className="space-y-2">
                <View className="flex-row justify-between py-2">
                  <ThemedText variant="caption">Network Name:</ThemedText>
                  <ThemedText variant="body" className="font-medium">{ssid}</ThemedText>
                </View>
                
                {encryption !== 'nopass' && (
                  <View className="flex-row justify-between py-2">
                    <ThemedText variant="caption">Password:</ThemedText>
                    <ThemedText variant="body" className="font-medium">{password}</ThemedText>
                  </View>
                )}
                
                <View className="flex-row justify-between py-2">
                  <ThemedText variant="caption">Security:</ThemedText>
                  <ThemedText variant="body" className="font-medium">
                    {encryption === 'nopass' ? 'Open (No Password)' : encryption}
                  </ThemedText>
                </View>
                
                <View className="flex-row justify-between py-2">
                  <ThemedText variant="caption">Hidden Network:</ThemedText>
                  <ThemedText variant="body" className="font-medium">
                    {hidden === 'true' ? 'Yes' : 'No'}
                  </ThemedText>
                </View>
              </View>
            </ThemedView>

            {/* Action Buttons */}
            <View className="space-y-3">
              <Button
                title="Save QR Code"
                onPress={handleSave}
                loading={saving}
                icon={<Download size={20} color="white" />}
                size="large"
              />
              
              <Button
                title="Share QR Code"
                onPress={handleShare}
                variant="secondary"
                icon={<Share size={20} color="white" />}
                size="large"
              />
              
              <Button
                title={copied ? "Copied!" : "Copy Network Info"}
                onPress={handleCopyInfo}
                variant="outline"
                icon={copied ? <Check size={20} color="#0EA5E9" /> : <Copy size={20} color="#0EA5E9" />}
                size="large"
              />
            </View>

            {/* Security Warning */}
            <ThemedView variant="surface" className="rounded-xl p-4 mt-6">
              <ThemedText variant="caption" className="text-center">
                🔒 Keep your network secure. Only share this QR code with trusted individuals.
              </ThemedText>
            </ThemedView>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}