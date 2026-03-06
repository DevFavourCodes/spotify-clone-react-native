// Spotify Clone - Create Playlist Button Component
// Button to create new playlist

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';

function CreatePlaylistButton({ onPress }) {
  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.container}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={Colors.primaryGradient}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Icons.plus size={24} color={Colors.text.primary} />
          </View>
          <Text style={styles.text}>Create Playlist</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Layout.spacing.md,
    marginVertical: Layout.spacing.md,
    borderRadius: Layout.radius.lg,
    overflow: 'hidden',
  },
  gradient: {
    borderRadius: Layout.radius.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Layout.radius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  text: {
    fontSize: Layout.typography.sizes.lg,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
  },
});

export default CreatePlaylistButton;
