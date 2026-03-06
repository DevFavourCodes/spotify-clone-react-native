// Spotify Clone - Full Player Component
// Full-screen player with gestures

import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';
import ProgressBar from './ProgressBar';
import Controls from './Controls';
import VolumeSlider from './VolumeSlider';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

function FullPlayer({ onClose }) {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    progress,
    seekTo,
    closeFullPlayer,
    formatDuration,
    queue,
  } = usePlayer();

  // Handle close
  const handleClose = () => {
    closeFullPlayer();
    if (onClose) {
      onClose();
    }
  };

  // Handle seek
  const handleSeek = (value) => {
    const newPosition = value * duration;
    seekTo(newPosition);
  };

  // If no track is loaded, don't show full player
  if (!currentTrack) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Blurred Background */}
      <BlurView
        intensity={80}
        style={StyleSheet.absoluteFill}
        tint="dark"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={[
          'transparent',
          Colors.background.primary,
        ]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Content */}
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleClose}
            style={styles.closeButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icons.chevronDown size={28} color={Colors.text.primary} />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Now Playing</Text>
            <Text style={styles.headerSubtitle}>
              {currentTrack?.album?.title || 'From Your Library'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.moreButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icons.moreVertical size={24} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Album Art */}
          <View style={styles.artworkContainer}>
            <Image
              source={{ 
                uri: currentTrack?.album?.cover || currentTrack?.artist?.image || 'https://via.placeholder.com/400'
              }}
              style={styles.artwork}
              resizeMode="cover"
            />
            
            {/* Gradient Border */}
            <LinearGradient
              colors={Colors.primaryGradient}
              style={styles.artworkBorder}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </View>

          {/* Track Info */}
          <View style={styles.trackInfo}>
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

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionButton}>
              <Icons.heart size={24} color={Colors.text.secondary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Icons.share size={24} color={Colors.text.secondary} />
            </TouchableOpacity>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <ProgressBar
              progress={progress}
              onSeek={handleSeek}
            />
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{formatDuration(position)}</Text>
              <Text style={styles.timeText}>{formatDuration(duration)}</Text>
            </View>
          </View>

          {/* Controls */}
          <Controls size="large" />

          {/* Volume */}
          <View style={styles.volumeSection}>
            <VolumeSlider />
          </View>

          {/* Queue Button */}
          <TouchableOpacity style={styles.queueButton}>
            <Icons.listMusic size={20} color={Colors.text.secondary} />
            <Text style={styles.queueText}>
              Queue ({queue.length} tracks)
            </Text>
            <Icons.chevronRight size={16} color={Colors.text.secondary} />
          </TouchableOpacity>

          {/* Lyrics Placeholder */}
          <TouchableOpacity style={styles.lyricsButton}>
            <Icons.mic size={20} color={Colors.text.secondary} />
            <Text style={styles.lyricsText}>Lyrics</Text>
            <Icons.chevronRight size={16} color={Colors.text.secondary} />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(18, 18, 18, 0.95)',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.md,
    paddingTop: Layout.spacing.xl,
    paddingBottom: Layout.spacing.md,
  },
  closeButton: {
    padding: Layout.spacing.sm,
  },
  headerText: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    fontWeight: Layout.typography.weights.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.semibold,
    marginTop: 2,
  },
  moreButton: {
    padding: Layout.spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.xxl,
  },
  artworkContainer: {
    alignSelf: 'center',
    marginVertical: Layout.spacing.xl,
    position: 'relative',
  },
  artwork: {
    width: screenWidth * 0.7,
    height: screenWidth * 0.7,
    borderRadius: Layout.radius.xl,
    backgroundColor: Colors.background.tertiary,
  },
  artworkBorder: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: Layout.radius.xl + 3,
    zIndex: -1,
    opacity: 0.5,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  title: {
    fontSize: Layout.typography.sizes.xxxl,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.bold,
    textAlign: 'center',
    marginBottom: Layout.spacing.xs,
  },
  artist: {
    fontSize: Layout.typography.sizes.lg,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Layout.spacing.lg,
  },
  actionButton: {
    padding: Layout.spacing.md,
    marginHorizontal: Layout.spacing.md,
  },
  progressSection: {
    marginBottom: Layout.spacing.lg,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.md,
    marginTop: Layout.spacing.xs,
  },
  timeText: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
  },
  volumeSection: {
    marginTop: Layout.spacing.lg,
    marginBottom: Layout.spacing.xl,
  },
  queueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  queueText: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
    marginLeft: Layout.spacing.sm,
    marginRight: Layout.spacing.xs,
  },
  lyricsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
  },
  lyricsText: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
    marginLeft: Layout.spacing.sm,
    marginRight: Layout.spacing.xs,
  },
});

export default FullPlayer;
