// Spotify Clone - Mini Player Component
// Bottom sticky player bar

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';
import ProgressBar from './ProgressBar';

function MiniPlayer({ onPress }) {
  const { 
    currentTrack, 
    isPlaying, 
    togglePlayPause, 
    progress,
    openFullPlayer,
  } = usePlayer();

  // Handle player press
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      openFullPlayer();
    }
  };

  // Handle play/pause
  const handlePlayPause = (e) => {
    e.stopPropagation();
    togglePlayPause();
  };

  // If no track is loaded, don't show mini player
  if (!currentTrack) {
    return null;
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.container}
      activeOpacity={0.9}
    >
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <ProgressBar 
          progress={progress}
          mini={true}
        />
      </View>

      {/* Player Content */}
      <View style={styles.content}>
        {/* Album Art */}
        <Image
          source={{ 
            uri: currentTrack?.album?.cover || currentTrack?.artist?.image || 'https://via.placeholder.com/100'
          }}
          style={styles.artwork}
        />

        {/* Track Info */}
        <View style={styles.infoContainer}>
          <Text 
            style={styles.title}
            numberOfLines={1}
          >
            {currentTrack?.title || 'Unknown Track'}
          </Text>
          <Text 
            style={styles.artist}
            numberOfLines={1}
          >
            {currentTrack?.artist?.name || currentTrack?.artistName || 'Unknown Artist'}
          </Text>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            onPress={handlePlayPause}
            style={styles.playButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <LinearGradient
              colors={Colors.primaryGradient}
              style={styles.playButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {isPlaying ? (
                <Icons.pause size={20} color={Colors.text.primary} fill={Colors.text.primary} />
              ) : (
                <Icons.play size={20} color={Colors.text.primary} fill={Colors.text.primary} />
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.ui.border,
  },
  progressContainer: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    height: Layout.components.miniPlayer.height,
  },
  artwork: {
    width: Layout.components.miniPlayer.artworkSize,
    height: Layout.components.miniPlayer.artworkSize,
    borderRadius: Layout.radius.sm,
    backgroundColor: Colors.background.tertiary,
  },
  infoContainer: {
    flex: 1,
    marginLeft: Layout.spacing.md,
    marginRight: Layout.spacing.sm,
  },
  title: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
    marginBottom: 2,
  },
  artist: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: Layout.radius.full,
    overflow: 'hidden',
  },
  playButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MiniPlayer;
