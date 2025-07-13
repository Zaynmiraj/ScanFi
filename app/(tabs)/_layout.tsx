import { Tabs } from 'expo-router';
import { Wifi, QrCode, Settings, Info } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function TabLayout() {
  const { isDark } = useTheme();

  const tabBarStyle = {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    borderTopColor: isDark ? '#374151' : '#E5E7EB',
  };

  const iconColor = (focused: boolean) => {
    if (focused) return '#0EA5E9';
    return isDark ? '#9CA3AF' : '#6B7280';
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle,
        tabBarActiveTintColor: '#0EA5E9',
        tabBarInactiveTintColor: isDark ? '#9CA3AF' : '#6B7280',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Generate',
          tabBarIcon: ({ focused, size }) => (
            <Wifi size={size} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ focused, size }) => (
            <QrCode size={size} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused, size }) => (
            <Settings size={size} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ focused, size }) => (
            <Info size={size} color={iconColor(focused)} />
          ),
        }}
      />
    </Tabs>
  );
}