// Spotify Clone - Artist Circle Component
// Circular artist image with name

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

function ArtistCircle({ 
  artist, 
  onPress,
  size = 'medium',
  showBorder = false,
  style,
}) {
  // Get size dimensions
  const getSize = () => {
    switch (size) {
      case 'small':
        return Layout.components.artistCircle.small;
      case 'large':
        return Layout.components.artistCircle.large;
      case 'medium':
      default:
        return Layout.components.artistCircle.medium;
    }
  };

  const circleSize = getSize();

  // Handle press
  const handlePress = () => {
    if (onPress) {
      onPress(artist);
    }
  };

  // Get artist image
  const getImage = () => {
    return artist?.image || artist?.avatar || 'https://via.placeholder.com/300';
  };

  // Get artist name
  const getName = () => {
    return artist?.name || 'Unknown Artist';
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.container,
        { width: circleSize },
        style,
      ]}
      activeOpacity={0.8}
    >
      {/* Circle Image */}
      <View style={[
        styles.imageContainer,
        { width: circleSize, height: circleSize },
      ]}>
        {showBorder ? (
          <LinearGradient
            colors={Colors.primaryGradient}
            style={[
              styles.gradientBorder,
              { width: circleSize + 4, height: circleSize + 4 },
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Image
              source={{ uri: getImage() }}
              style={[
                styles.image,
                { width: circleSize, height: circleSize },
              ]}
            />
          </LinearGradient>
        ) : (
          <Image
            source={{ uri: getImage() }}
            style={[
              styles.image,
              { width: circleSize, height: circleSize },
            ]}
          />
        )}
      </View>

      {/* Artist Name */}
      <Text 
        style={styles.name}
        numberOfLines={1}
      >
        {getName()}
      </Text>

      {/* Artist Label */}
      <Text style={styles.label}>Artist</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: Layout.spacing.lg,
  },
  imageContainer: {
    marginBottom: Layout.spacing.sm,
  },
  gradientBorder: {
    borderRadius: Layout.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  image: {
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.background.tertiary,
  },
  name: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
    textAlign: 'center',
    marginBottom: 2,
  },
  label: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
});

export default ArtistCircle;
