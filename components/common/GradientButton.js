// Spotify Clone - Gradient Button Component
// Reusable button with gradient background

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

function GradientButton({ 
  text, 
  onPress, 
  style, 
  textStyle,
  disabled = false,
  loading = false,
  gradient = Colors.primaryGradient,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 0 },
  icon = null,
  size = 'medium', // 'small', 'medium', 'large'
  variant = 'primary', // 'primary', 'secondary', 'outline'
}) {
  // Get button size styles
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return styles.small;
      case 'large':
        return styles.large;
      case 'medium':
      default:
        return styles.medium;
    }
  };

  // Get variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'outline':
        return styles.outline;
      case 'secondary':
        return styles.secondary;
      case 'primary':
      default:
        return styles.primary;
    }
  };

  // Render button content
  const renderContent = () => (
    <View style={styles.content}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[
        styles.text, 
        getVariantStyles().text,
        textStyle
      ]}>
        {loading ? 'Loading...' : text}
      </Text>
    </View>
  );

  // Outline variant (no gradient)
  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.button,
          getSizeStyles(),
          getVariantStyles().container,
          style,
          (disabled || loading) && styles.disabled
        ]}
        activeOpacity={0.8}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  // Gradient variant
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        getSizeStyles(),
        style,
        (disabled || loading) && styles.disabled
      ]}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={gradient}
        start={start}
        end={end}
        style={[styles.gradient, getVariantStyles().container]}
      >
        {renderContent()}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Layout.radius.full,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: Layout.spacing.sm,
  },
  text: {
    fontSize: Layout.typography.sizes.md,
    fontWeight: Layout.typography.weights.bold,
    textAlign: 'center',
  },
  // Size variants
  small: {
    height: 36,
    paddingHorizontal: Layout.spacing.lg,
  },
  medium: {
    height: Layout.components.button.height,
    paddingHorizontal: Layout.spacing.xl,
  },
  large: {
    height: 56,
    paddingHorizontal: Layout.spacing.xxl,
  },
  // Style variants
  primary: {
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      color: Colors.text.primary,
    },
  },
  secondary: {
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: Colors.background.tertiary,
    },
    text: {
      color: Colors.text.primary,
    },
  },
  outline: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: Colors.gradient.start,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      color: Colors.gradient.start,
    },
  },
  disabled: {
    opacity: 0.5,
  },
});

export default GradientButton;
