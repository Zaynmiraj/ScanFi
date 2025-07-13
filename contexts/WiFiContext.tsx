import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WiFiNetwork } from '@/types/wifi';

interface WiFiContextType {
  savedNetworks: WiFiNetwork[];
  saveNetwork: (network: Omit<WiFiNetwork, 'id' | 'createdAt'>) => Promise<void>;
  deleteNetwork: (id: string) => Promise<void>;
  loading: boolean;
}

const WiFiContext = createContext<WiFiContextType | undefined>(undefined);

export function WiFiProvider({ children }: { children: React.ReactNode }) {
  const [savedNetworks, setSavedNetworks] = useState<WiFiNetwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedNetworks();
  }, []);

  const loadSavedNetworks = async () => {
    try {
      const saved = await AsyncStorage.getItem('wifiNetworks');
      if (saved) {
        const networks = JSON.parse(saved).map((network: any) => ({
          ...network,
          createdAt: new Date(network.createdAt),
        }));
        setSavedNetworks(networks);
      }
    } catch (error) {
      console.error('Error loading saved networks:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveNetwork = async (networkData: Omit<WiFiNetwork, 'id' | 'createdAt'>) => {
    try {
      const newNetwork: WiFiNetwork = {
        ...networkData,
        id: Date.now().toString(),
        createdAt: new Date(),
      };

      const updatedNetworks = [newNetwork, ...savedNetworks];
      await AsyncStorage.setItem('wifiNetworks', JSON.stringify(updatedNetworks));
      setSavedNetworks(updatedNetworks);
    } catch (error) {
      console.error('Error saving network:', error);
      throw error;
    }
  };

  const deleteNetwork = async (id: string) => {
    try {
      const updatedNetworks = savedNetworks.filter(network => network.id !== id);
      await AsyncStorage.setItem('wifiNetworks', JSON.stringify(updatedNetworks));
      setSavedNetworks(updatedNetworks);
    } catch (error) {
      console.error('Error deleting network:', error);
      throw error;
    }
  };

  return (
    <WiFiContext.Provider value={{ savedNetworks, saveNetwork, deleteNetwork, loading }}>
      {children}
    </WiFiContext.Provider>
  );
}

export function useWiFi() {
  const context = useContext(WiFiContext);
  if (context === undefined) {
    throw new Error('useWiFi must be used within a WiFiProvider');
  }
  return context;
}