// Spotify Clone - Player Controls Component
// Play/pause/skip buttons

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

function Controls({ 
  size = 'medium',
  showShuffle = true,
  showRepeat = true,
  style,
}) {
  const {
    isPlaying,
    togglePlayPause,
    next,
    previous,
    isShuffleOn,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
  } = usePlayer();

  // Get button sizes based on control size
  const getSizes = () => {
    switch (size) {
      case 'small':
        return {
          playButton: 48,
          secondaryButton: 32,
          iconSize: 20,
          secondaryIconSize: 16,
        };
      case 'large':
        return {
          playButton: 80,
          secondaryButton: 56,
          iconSize: 36,
          secondaryIconSize: 28,
        };
      case 'medium':
      default:
        return {
          playButton: 64,
          secondaryButton: 44,
          iconSize: 28,
          secondaryIconSize: 22,
        };
    }
  };

  const sizes = getSizes();

  return (
    <View style={[styles.container, style]}>
      {/* Shuffle Button */}
      {showShuffle && (
        <TouchableOpacity
          onPress={toggleShuffle}
          style={styles.secondaryButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icons.shuffle
            size={sizes.secondaryIconSize}
            color={isShuffleOn ? Colors.gradient.start : Colors.text.secondary}
          />
        </TouchableOpacity>
      )}

      {/* Previous Button */}
      <TouchableOpacity
        onPress={previous}
        style={styles.secondaryButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icons.skipBack
          size={sizes.secondaryIconSize}
          color={Colors.text.primary}
          fill={Colors.text.primary}
        />
      </TouchableOpacity>

      {/* Play/Pause Button */}
      <TouchableOpacity
        onPress={togglePlayPause}
        style={[
          styles.playButton,
          { width: sizes.playButton, height: sizes.playButton }
        ]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={Colors.primaryGradient}
          style={styles.playButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {isPlaying ? (
            <Icons.pause
              size={sizes.iconSize}
              color={Colors.text.primary}
              fill={Colors.text.primary}
            />
          ) : (
            <Icons.play
              size={sizes.iconSize}
              color={Colors.text.primary}
              fill={Colors.text.primary}
            />
          )}
        </LinearGradient>
      </TouchableOpacity>

      {/* Next Button */}
      <TouchableOpacity
        onPress={next}
        style={styles.secondaryButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icons.skipForward
          size={sizes.secondaryIconSize}
          color={Colors.text.primary}
          fill={Colors.text.primary}
        />
      </TouchableOpacity>

      {/* Repeat Button */}
      {showRepeat && (
        <TouchableOpacity
          onPress={toggleRepeat}
          style={styles.secondaryButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icons.repeat
            size={sizes.secondaryIconSize}
            color={
              repeatMode !== 'off' 
                ? Colors.gradient.start 
                : Colors.text.secondary
            }
          />
          {repeatMode === 'one' && (
            <View style={styles.repeatOneIndicator}>
              <View style={styles.repeatOneDot} />
            </View>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Layout.spacing.lg,
  },
  playButton: {
    borderRadius: Layout.radius.full,
    overflow: 'hidden',
    marginHorizontal: Layout.spacing.lg,
    shadowColor: Colors.gradient.start,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  playButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    padding: Layout.spacing.sm,
    position: 'relative',
  },
  repeatOneIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gradient.start,
  },
  repeatOneDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.background.primary,
  },
});

export default Controls;
