// Spotify Clone - Search Bar Component
// Input with gradient focus state

import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';

function SearchBar({ 
  value, 
  onChangeText, 
  onSubmit,
  placeholder = 'What do you want to listen to?',
  autoFocus = false,
  style,
}) {
  const [isFocused, setIsFocused] = useState(false);

  // Handle focus
  const handleFocus = () => {
    setIsFocused(true);
  };

  // Handle blur
  const handleBlur = () => {
    setIsFocused(false);
  };

  // Handle clear
  const handleClear = () => {
    onChangeText('');
  };

  // Handle submit
  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {/* Gradient border when focused */}
      {isFocused && (
        <LinearGradient
          colors={Colors.primaryGradient}
          style={styles.gradientBorder}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
      )}

      <View style={[
        styles.inputContainer,
        isFocused && styles.focusedContainer,
      ]}>
        {/* Search Icon */}
        <Icons.search 
          size={20} 
          color={isFocused ? Colors.gradient.start : Colors.text.secondary}
          style={styles.searchIcon}
        />

        {/* Input */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={handleSubmit}
          placeholder={placeholder}
          placeholderTextColor={Colors.text.secondary}
          style={styles.input}
          autoFocus={autoFocus}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Clear Button */}
        {value.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.clearIconContainer}>
              <Icons.close size={14} color={Colors.background.primary} />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginHorizontal: Layout.spacing.md,
    marginVertical: Layout.spacing.md,
  },
  gradientBorder: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: Layout.radius.md + 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    borderRadius: Layout.radius.md,
    paddingHorizontal: Layout.spacing.md,
    height: 48,
  },
  focusedContainer: {
    backgroundColor: Colors.background.tertiary,
  },
  searchIcon: {
    marginRight: Layout.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    height: '100%',
  },
  clearButton: {
    marginLeft: Layout.spacing.sm,
  },
  clearIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.text.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchBar;
