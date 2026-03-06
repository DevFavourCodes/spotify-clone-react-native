// Spotify Clone - Album Card Component
// Square cover with text for albums and playlists

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

function AlbumCard({ 
  item, 
  onPress,
  size = 'medium',
  showPlayButton = true,
  style,
}) {
  const [isPressed, setIsPressed] = useState(false);
  const { playTrack, currentTrack, isPlaying } = usePlayer();

  // Get size dimensions
  const getSize = () => {
    switch (size) {
      case 'small':
        return Layout.components.albumCard.small;
      case 'large':
        return Layout.components.albumCard.large;
      case 'medium':
      default:
        return Layout.components.albumCard.medium;
    }
  };

  const cardSize = getSize();

  // Check if this album/playlist contains the current track
  const isCurrentAlbum = currentTrack?.album?.id === item?.id;
  const isPlayingFromAlbum = isCurrentAlbum && isPlaying;

  // Handle card press
  const handlePress = () => {
    if (onPress) {
      onPress(item);
    }
  };

  // Handle play button press
  const handlePlayPress = (e) => {
    e.stopPropagation();
    
    // If item has tracks, play the first one
    if (item?.tracks && item.tracks.length > 0) {
      playTrack(item.tracks[0], item.tracks);
    }
  };

  // Get cover image
  const getCoverImage = () => {
    return item?.cover || item?.image || 'https://via.placeholder.com/300';
  };

  // Get title
  const getTitle = () => {
    return item?.title || item?.name || 'Unknown';
  };

  // Get subtitle (artist name or description)
  const getSubtitle = () => {
    if (item?.artistName) {
      return item.artistName;
    }
    if (item?.artist?.name) {
      return item.artist.name;
    }
    if (item?.description) {
      return item.description;
    }
    if (item?.owner) {
      return `By ${item.owner}`;
    }
    return '';
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={[
        styles.container,
        { width: cardSize },
        style,
      ]}
    >
      {/* Cover Image Container */}
      <View style={[
        styles.imageContainer,
        { width: cardSize, height: cardSize },
        isPressed && styles.pressedContainer,
      ]}>
        <Image
          source={{ uri: getCoverImage() }}
          style={[
            styles.image,
            { width: cardSize, height: cardSize },
          ]}
          resizeMode="cover"
        />
        
        {/* Gradient Border on Press */}
        {isPressed && (
          <LinearGradient
            colors={Colors.primaryGradient}
            style={styles.gradientBorder}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        )}

        {/* Play Button Overlay */}
        {showPlayButton && (
          <TouchableOpacity
            onPress={handlePlayPress}
            style={[
              styles.playButton,
              isPlayingFromAlbum && styles.playingButton,
            ]}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={Colors.primaryGradient}
              style={styles.playButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {isPlayingFromAlbum ? (
                <Icons.pause size={20} color={Colors.text.primary} />
              ) : (
                <Icons.play size={20} color={Colors.text.primary} fill={Colors.text.primary} />
              )}
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>

      {/* Text Info */}
      <View style={styles.textContainer}>
        <Text 
          style={styles.title}
          numberOfLines={1}
        >
          {getTitle()}
        </Text>
        <Text 
          style={styles.subtitle}
          numberOfLines={2}
        >
          {getSubtitle()}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: Layout.spacing.md,
  },
  imageContainer: {
    borderRadius: Layout.radius.md,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: Layout.spacing.sm,
  },
  pressedContainer: {
    shadowColor: Colors.gradient.start,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  image: {
    borderRadius: Layout.radius.md,
  },
  gradientBorder: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: Layout.radius.md + 2,
    zIndex: -1,
  },
  playButton: {
    position: 'absolute',
    bottom: Layout.spacing.sm,
    right: Layout.spacing.sm,
    width: 48,
    height: 48,
    borderRadius: Layout.radius.full,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    opacity: 0,
    transform: [{ translateY: 10 }],
  },
  playButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playingButton: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  textContainer: {
    paddingHorizontal: Layout.spacing.xs,
  },
  title: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    lineHeight: 18,
  },
});

export default AlbumCard;
