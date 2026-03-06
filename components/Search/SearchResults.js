// Spotify Clone - Search Results Component
// Tracks/albums/artists list

import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet,
  SectionList,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import TrackListItem from '../common/TrackListItem';
import AlbumCard from '../common/AlbumCard';
import ArtistCircle from '../common/ArtistCircle';

function SearchResults({ 
  results,
  onTrackPress,
  onAlbumPress,
  onArtistPress,
  onPlaylistPress,
}) {
  // If no results
  if (!results || 
      (results.tracks?.length === 0 && 
       results.albums?.length === 0 && 
       results.artists?.length === 0 &&
       results.playlists?.length === 0)) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No results found
        </Text>
      </View>
    );
  }

  // Prepare sections
  const sections = [];
  
  if (results.tracks?.length > 0) {
    sections.push({
      title: 'Songs',
      data: results.tracks,
      type: 'tracks',
    });
  }
  
  if (results.artists?.length > 0) {
    sections.push({
      title: 'Artists',
      data: results.artists,
      type: 'artists',
    });
  }
  
  if (results.albums?.length > 0) {
    sections.push({
      title: 'Albums',
      data: results.albums,
      type: 'albums',
    });
  }
  
  if (results.playlists?.length > 0) {
    sections.push({
      title: 'Playlists',
      data: results.playlists,
      type: 'playlists',
    });
  }

  // Render section header
  const renderSectionHeader = ({ section }) => (
    <Text style={styles.sectionTitle}>{section.title}</Text>
  );

  // Render item based on type
  const renderItem = ({ item, section }) => {
    switch (section.type) {
      case 'tracks':
        return (
          <TrackListItem
            track={item}
            showNumber={false}
            showImage={true}
            onPress={onTrackPress}
          />
        );
      
      case 'artists':
        return (
          <View style={styles.artistItem}>
            <ArtistCircle
              artist={item}
              onPress={onArtistPress}
              size="small"
            />
          </View>
        );
      
      case 'albums':
      case 'playlists':
        return (
          <View style={styles.albumItem}>
            <AlbumCard
              item={item}
              onPress={section.type === 'albums' ? onAlbumPress : onPlaylistPress}
              size="small"
              showPlayButton={true}
            />
          </View>
        );
      
      default:
        return null;
    }
  };

  // Key extractor
  const keyExtractor = (item, index) => `${item.id}-${index}`;

  return (
    <SectionList
      sections={sections}
      renderSectionHeader={renderSectionHeader}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
      stickySectionHeadersEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    fontSize: Layout.typography.sizes.xxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    marginTop: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  artistItem: {
    marginRight: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  albumItem: {
    marginRight: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Layout.spacing.xxl,
  },
  emptyText: {
    fontSize: Layout.typography.sizes.lg,
    color: Colors.text.secondary,
  },
});

export default SearchResults;
