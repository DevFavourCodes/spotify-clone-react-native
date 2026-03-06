// Spotify Clone - Playlist Detail Screen
// Header with gradient overlay, track list, play/shuffle buttons

import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../constants/colors';
import { Layout } from '../../../constants/layout';
import { Icons } from '../../../constants/icons';
import { playlists } from '../../../constants/mockData';
import { usePlayer } from '../../../context/PlayerContext';

import TrackListItem from '../../../components/common/TrackListItem';
import GradientButton from '../../../components/common/GradientButton';

const { width: screenWidth } = Dimensions.get('window');

function PlaylistDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { playTrack, setTrackQueue } = usePlayer();

  // Find playlist by ID
  const playlist = playlists.find(p => p.id === id) || playlists[0];

  // Handle play all
  const handlePlayAll = () => {
    if (playlist.tracks && playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist.tracks);
    }
  };

  // Handle shuffle play
  const handleShufflePlay = () => {
    if (playlist.tracks && playlist.tracks.length > 0) {
      const shuffled = [...playlist.tracks].sort(() => Math.random() - 0.5);
      playTrack(shuffled[0], shuffled);
    }
  };

  // Handle track press
  const handleTrackPress = (track, index) => {
    playTrack(track, playlist.tracks);
  };

  // Handle back
  const handleBack = () => {
    router.back();
  };

  // Handle download
  const handleDownload = () => {
    console.log('Download playlist:', playlist.id);
  };

  // Handle share
  const handleShare = () => {
    console.log('Share playlist:', playlist.id);
  };

  // Handle more options
  const handleMoreOptions = () => {
    console.log('More options for playlist:', playlist.id);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.backButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icons.arrowLeft size={28} color={Colors.text.primary} />
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleDownload} style={styles.headerAction}>
              <Icons.download size={24} color={Colors.text.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={styles.headerAction}>
              <Icons.share size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Playlist Cover */}
        <View style={styles.coverContainer}>
          <Image
            source={{ uri: playlist.cover || 'https://via.placeholder.com/300' }}
            style={styles.cover}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', Colors.background.primary]}
            style={styles.coverGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />
        </View>

        {/* Playlist Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.title}>{playlist.title}</Text>
          <Text style={styles.description}>{playlist.description}</Text>
          <Text style={styles.meta}>
            By {playlist.owner} • {playlist.trackCount} songs
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <GradientButton
            text="Play"
            onPress={handlePlayAll}
            size="medium"
            icon={<Icons.play size={18} color={Colors.text.primary} fill={Colors.text.primary} />}
            style={styles.playButton}
          />
          <TouchableOpacity
            onPress={handleShufflePlay}
            style={styles.shuffleButton}
          >
            <Icons.shuffle size={24} color={Colors.text.primary} />
            <Text style={styles.shuffleText}>Shuffle</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleMoreOptions}
            style={styles.moreButton}
          >
            <Icons.moreVertical size={24} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Track List */}
        <View style={styles.trackList}>
          {playlist.tracks?.map((track, index) => (
            <TrackListItem
              key={track.id}
              track={track}
              index={index}
              showNumber={true}
              onPress={handleTrackPress}
            />
          ))}
        </View>

        {/* Bottom padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollContent: {
    paddingTop: Layout.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingTop: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  backButton: {
    padding: Layout.spacing.xs,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerAction: {
    padding: Layout.spacing.sm,
    marginLeft: Layout.spacing.sm,
  },
  coverContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  cover: {
    width: screenWidth * 0.5,
    height: screenWidth * 0.5,
    borderRadius: Layout.radius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  coverGradient: {
    position: 'absolute',
    bottom: -Layout.spacing.xl,
    left: 0,
    right: 0,
    height: 150,
  },
  infoContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  title: {
    fontSize: Layout.typography.sizes.hero,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.sm,
  },
  description: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.xs,
    lineHeight: 22,
  },
  meta: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.tertiary,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  playButton: {
    flex: 1,
    marginRight: Layout.spacing.md,
  },
  shuffleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
    backgroundColor: Colors.background.tertiary,
    borderRadius: Layout.radius.full,
    marginRight: Layout.spacing.md,
  },
  shuffleText: {
    color: Colors.text.primary,
    fontSize: Layout.typography.sizes.md,
    fontWeight: Layout.typography.weights.medium,
    marginLeft: Layout.spacing.xs,
  },
  moreButton: {
    padding: Layout.spacing.md,
  },
  trackList: {
    paddingHorizontal: Layout.spacing.md,
  },
  bottomPadding: {
    height: 120,
  },
});

export default PlaylistDetailScreen;
