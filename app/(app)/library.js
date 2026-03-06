// Spotify Clone - Library Screen
// Filter tabs, List of playlists/albums/artists, Download toggle

import React, { useState, useCallback } from 'react';
import { 
  View, 
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { libraryItems, playlists, albums, artists } from '../../constants/mockData';

import FilterTabs from '../../components/Library/FilterTabs';
import LibraryList from '../../components/Library/LibraryList';
import CreatePlaylistButton from '../../components/Library/CreatePlaylistButton';
import SectionHeader from '../../components/common/SectionHeader';

function LibraryScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  // Handle refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  // Get filtered items
  const getFilteredItems = () => {
    switch (selectedFilter) {
      case 'playlists':
        return playlists;
      case 'albums':
        return albums;
      case 'artists':
        return artists;
      case 'all':
      default:
        return libraryItems;
    }
  };

  // Handle filter change
  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  // Handle item press
  const handleItemPress = (item) => {
    if (item.type === 'playlist' || item.tracks) {
      router.push(`/(app)/playlist/${item.id}`);
    } else if (item.type === 'album' || item.year) {
      router.push(`/(app)/album/${item.id}`);
    } else if (item.type === 'artist' || item.monthlyListeners) {
      // Navigate to artist page
      console.log('Navigate to artist:', item.id);
    }
  };

  // Handle options press
  const handleOptionsPress = (item) => {
    console.log('Options pressed for:', item.title || item.name);
    // Show options menu
  };

  // Handle create playlist
  const handleCreatePlaylist = () => {
    console.log('Create playlist pressed');
    // Show create playlist modal
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <SectionHeader
        title="Your Library"
        showSeeAll={false}
      />

      {/* Filter Tabs */}
      <FilterTabs
        selectedFilter={selectedFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Create Playlist Button */}
      <CreatePlaylistButton onPress={handleCreatePlaylist} />

      {/* Library List */}
      <LibraryList
        items={getFilteredItems()}
        onItemPress={handleItemPress}
        onOptionsPress={handleOptionsPress}
        showDownloadToggle={true}
      />

      {/* Bottom padding for mini player */}
      <View style={styles.bottomPadding} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
    paddingTop: Layout.spacing.lg,
  },
  bottomPadding: {
    height: 120,
  },
});

export default LibraryScreen;
