// Spotify Clone - Progress Bar Component
// Seek/slider for track progress

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

function ProgressBar({ 
  progress, 
  onSeek,
  mini = false,
  style,
}) {
  // Handle value change
  const handleValueChange = (value) => {
    if (onSeek) {
      onSeek(value);
    }
  };

  if (mini) {
    // Mini progress bar (thin line, no interaction)
    return (
      <View style={[styles.miniContainer, style]}>
        <View style={styles.miniTrack}>
          <View 
            style={[
              styles.miniFill,
              { width: `${progress * 100}%` }
            ]} 
          />
        </View>
      </View>
    );
  }

  // Full progress bar with slider
  return (
    <View style={[styles.container, style]}>
      <Slider
        value={progress}
        onValueChange={handleValueChange}
        minimumValue={0}
        maximumValue={1}
        step={0.001}
        minimumTrackTintColor={Colors.gradient.start}
        maximumTrackTintColor={Colors.player.progressBackground}
        thumbTintColor={Colors.text.primary}
        style={styles.slider}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: Layout.spacing.md,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  miniContainer: {
    width: '100%',
    height: 2,
  },
  miniTrack: {
    flex: 1,
    backgroundColor: Colors.player.progressBackground,
    overflow: 'hidden',
  },
  miniFill: {
    height: '100%',
    backgroundColor: Colors.gradient.start,
  },
});

export default ProgressBar;
