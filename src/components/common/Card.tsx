import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@theme/index';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.colors.white,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.lg,
      ...theme.shadows.md,
    },
  });

  return <View style={[styles.card, style]}>{children}</View>;
};
