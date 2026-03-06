// Spotify Clone - Track List Item Component
// Song row component for track lists

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

function TrackListItem({ 
  track, 
  index, 
  showNumber = true,
  showImage = false,
  onPress,
  onMorePress,
  isActive = false,
  style,
}) {
  const { currentTrack, isPlaying } = usePlayer();
  
  // Check if this track is currently playing
  const isCurrentTrack = currentTrack?.id === track?.id;
  const isPlayingThisTrack = isCurrentTrack && isPlaying;

  // Handle press
  const handlePress = () => {
    if (onPress) {
      onPress(track, index);
    }
  };

  // Handle more options press
  const handleMorePress = (e) => {
    e.stopPropagation();
    if (onMorePress) {
      onMorePress(track);
    }
  };

  // Render index or playing indicator
  const renderIndex = () => {
    if (isPlayingThisTrack) {
      // Show playing indicator (animated bars or icon)
      return (
        <View style={styles.playingIndicator}>
          <Icons.volumeHigh size={16} color={Colors.gradient.start} />
        </View>
      );
    }
    
    if (showNumber) {
      return (
        <Text style={[
          styles.index,
          isCurrentTrack && styles.activeIndex
        ]}>
          {index + 1}
        </Text>
      );
    }
    
    return (
      <View style={styles.noteIcon}>
        <Icons.music size={16} color={Colors.text.secondary} />
      </View>
    );
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.container,
        isActive && styles.activeContainer,
        style,
      ]}
      activeOpacity={0.7}
    >
      {/* Index / Playing Indicator */}
      <View style={styles.indexContainer}>
        {renderIndex()}
      </View>

      {/* Track Image (optional) */}
      {showImage && track?.album?.cover && (
        <Image 
          source={{ uri: track.album.cover }} 
          style={styles.image}
        />
      )}

      {/* Track Info */}
      <View style={styles.infoContainer}>
        <Text 
          style={[
            styles.title,
            isCurrentTrack && styles.activeTitle
          ]}
          numberOfLines={1}
        >
          {track?.title || 'Unknown Track'}
        </Text>
        <Text 
          style={styles.artist}
          numberOfLines={1}
        >
          {track?.artist?.name || track?.artistName || 'Unknown Artist'}
        </Text>
      </View>

      {/* Duration */}
      <Text style={styles.duration}>
        {track?.duration || '0:00'}
      </Text>

      {/* More Options */}
      <TouchableOpacity
        onPress={handleMorePress}
        style={styles.moreButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icons.moreVertical size={20} color={Colors.text.secondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.md,
    borderRadius: Layout.radius.md,
  },
  activeContainer: {
    backgroundColor: Colors.background.tertiary,
  },
  indexContainer: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  index: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
    fontWeight: Layout.typography.weights.medium,
  },
  activeIndex: {
    color: Colors.gradient.start,
  },
  playingIndicator: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: Layout.radius.sm,
    marginRight: Layout.spacing.md,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  title: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
    marginBottom: 2,
  },
  activeTitle: {
    color: Colors.gradient.start,
  },
  artist: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
  },
  duration: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    marginRight: Layout.spacing.md,
    minWidth: 40,
    textAlign: 'right',
  },
  moreButton: {
    padding: Layout.spacing.xs,
  },
});

export default TrackListItem;
