import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemedTextProps extends TextProps {
  variant?: 'title' | 'heading' | 'body' | 'caption' | 'button';
  center?: boolean;
}

export function ThemedText({ 
  variant = 'body', 
  center = false, 
  className = '', 
  style,
  children,
  ...props 
}: ThemedTextProps) {
  const { isDark } = useTheme();
  
  const baseClasses = isDark ? 'text-white' : 'text-gray-900';
  const centerClass = center ? 'text-center' : '';
  
  const variantClasses = {
    title: 'text-3xl font-bold',
    heading: 'text-xl font-semibold',
    body: 'text-base',
    caption: 'text-sm opacity-70',
    button: 'text-base font-medium',
  };

  return (
    <Text
      className={`${baseClasses} ${variantClasses[variant]} ${centerClass} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </Text>
  );
}