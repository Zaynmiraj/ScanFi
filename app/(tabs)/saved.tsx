import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useWiFi } from '@/contexts/WiFiContext';
import { WiFiNetwork } from '@/types/wifi';
import { QrCode, Trash2, Eye, Wifi } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const thumbnailSize = 80;

export default function SavedScreen() {
  const { savedNetworks, deleteNetwork, loading } = useWiFi();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (network: WiFiNetwork) => {
    Alert.alert(
      'Delete QR Code',
      `Are you sure you want to delete the QR code for "${network.ssid}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeletingId(network.id);
              await deleteNetwork(network.id);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete QR code.');
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  const handleView = (network: WiFiNetwork) => {
    router.push({
      pathname: '/qr-preview',
      params: {
        ssid: network.ssid,
        password: network.password,
        encryption: network.encryption,
        hidden: network.hidden.toString(),
        qrString: network.qrString,
      },
    });
  };

  const renderNetworkCard = ({ item: network }: { item: WiFiNetwork }) => (
    <ThemedView variant="card" className="rounded-xl p-4 mb-4 shadow-sm">
      <View className="flex-row">
        {/* QR Thumbnail */}
        <View className="bg-white p-2 rounded-lg mr-4">
          <QRCode
            value={network.qrString}
            size={thumbnailSize}
            color="#000000"
            backgroundColor="#FFFFFF"
          />
        </View>

        {/* Network Info */}
        <View className="flex-1">
          <View className="flex-row items-center mb-2">
            <Wifi size={16} color="#0EA5E9" />
            <ThemedText variant="heading" className="ml-2 flex-1" numberOfLines={1}>
              {network.ssid}
            </ThemedText>
          </View>

          <ThemedText variant="caption" className="mb-1">
            Security: {network.encryption === 'nopass' ? 'Open' : network.encryption}
          </ThemedText>

          <ThemedText variant="caption" className="mb-3">
            Created: {network.createdAt.toLocaleDateString()}
          </ThemedText>

          {/* Action Buttons */}
          <View className="flex-row space-x-2">
            <TouchableOpacity
              onPress={() => handleView(network)}
              className="bg-primary-600 px-3 py-2 rounded-lg flex-row items-center flex-1"
            >
              <Eye size={16} color="white" />
              <ThemedText variant="caption" className="text-white ml-1">
                View
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleDelete(network)}
              disabled={deletingId === network.id}
              className="bg-red-600 px-3 py-2 rounded-lg flex-row items-center"
            >
              <Trash2 size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ThemedView>
  );

  if (loading) {
    return (
      <ThemedView variant="background" className="flex-1 justify-center items-center">
        <ThemedText>Loading saved QR codes...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView variant="background" className="flex-1">
      <SafeAreaView className="flex-1">
        <View className="px-6 py-6">
          <ThemedText variant="title" className="mb-2 text-center">
            Saved QR Codes
          </ThemedText>
          <ThemedText variant="caption" className="mb-6 text-center">
            {savedNetworks.length} saved network{savedNetworks.length !== 1 ? 's' : ''}
          </ThemedText>

          {savedNetworks.length === 0 ? (
            <ThemedView variant="card" className="rounded-2xl p-8 items-center">
              <QrCode size={64} color="#9CA3AF" />
              <ThemedText variant="heading" className="mt-4 mb-2 text-center">
                No Saved QR Codes
              </ThemedText>
              <ThemedText variant="caption" className="mb-6 text-center">
                Generate your first Wi-Fi QR code to see it here
              </ThemedText>
              <Button
                title="Generate QR Code"
                onPress={() => router.push('/(tabs)/')}
                icon={<QrCode size={20} color="white" />}
              />
            </ThemedView>
          ) : (
            <FlatList
              data={savedNetworks}
              renderItem={renderNetworkCard}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}