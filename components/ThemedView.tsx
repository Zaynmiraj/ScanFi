import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemedViewProps extends ViewProps {
  variant?: 'background' | 'card' | 'surface';
}

export function ThemedView({ 
  variant = 'background', 
  className = '', 
  style,
  children,
  ...props 
}: ThemedViewProps) {
  const { isDark } = useTheme();
  
  const variantClasses = {
    background: isDark ? 'bg-gray-900' : 'bg-gray-50',
    card: isDark ? 'bg-gray-800' : 'bg-white',
    surface: isDark ? 'bg-gray-700' : 'bg-gray-100',
  };

  return (
    <View
      className={`${variantClasses[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </View>
  );
}