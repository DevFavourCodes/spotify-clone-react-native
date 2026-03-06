// Spotify Clone - Volume Slider Component
// Volume control with icon

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

function VolumeSlider({ style }) {
  const { volume, setVolume } = usePlayer();

  // Handle volume change
  const handleVolumeChange = (value) => {
    setVolume(value);
  };

  // Toggle mute
  const toggleMute = () => {
    if (volume > 0) {
      setVolume(0);
    } else {
      setVolume(1);
    }
  };

  // Get volume icon based on level
  const getVolumeIcon = () => {
    if (volume === 0) {
      return <Icons.volumeMute size={20} color={Colors.text.secondary} />;
    } else if (volume < 0.5) {
      return <Icons.volumeLow size={20} color={Colors.text.secondary} />;
    } else {
      return <Icons.volumeHigh size={20} color={Colors.text.secondary} />;
    }
  };

  return (
    <View style={[styles.container, style]}>
      {/* Volume Icon */}
      <TouchableOpacity
        onPress={toggleMute}
        style={styles.iconButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {getVolumeIcon()}
      </TouchableOpacity>

      {/* Volume Slider */}
      <Slider
        value={volume}
        onValueChange={handleVolumeChange}
        minimumValue={0}
        maximumValue={1}
        step={0.01}
        minimumTrackTintColor={Colors.gradient.start}
        maximumTrackTintColor={Colors.player.volumeBackground}
        thumbTintColor={Colors.text.primary}
        style={styles.slider}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
  },
  iconButton: {
    padding: Layout.spacing.sm,
    marginRight: Layout.spacing.sm,
  },
  slider: {
    flex: 1,
    height: 40,
  },
});

export default VolumeSlider;
