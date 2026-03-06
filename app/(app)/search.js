// Spotify Clone - Search Screen
// Search bar, Browse All categories, Recent searches

import React, { useState, useCallback } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { searchResults } from '../../constants/mockData';

import SearchBar from '../../components/Search/SearchBar';
import BrowseCategories from '../../components/Search/BrowseCategories';
import SearchResults from '../../components/Search/SearchResults';

function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Handle refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  // Handle search
  const handleSearch = (query) => {
    if (query.trim().length === 0) {
      setIsSearching(false);
      setResults(null);
      return;
    }

    setIsSearching(true);
    
    // Simulate search API call
    setTimeout(() => {
      // Return mock results
      setResults(searchResults);
    }, 500);
  };

  // Handle search input change
  const handleSearchChange = (text) => {
    setSearchQuery(text);
    
    if (text.trim().length === 0) {
      setIsSearching(false);
      setResults(null);
    }
  };

  // Handle category press
  const handleCategoryPress = (category) => {
    console.log('Category pressed:', category.name);
    // Navigate to category page or filter by category
  };

  // Handle track press
  const handleTrackPress = (track) => {
    console.log('Track pressed:', track.title);
    // Play track
  };

  // Handle album press
  const handleAlbumPress = (album) => {
    router.push(`/(app)/album/${album.id}`);
  };

  // Handle artist press
  const handleArtistPress = (artist) => {
    console.log('Artist pressed:', artist.name);
    // Navigate to artist page
  };

  // Handle playlist press
  const handlePlaylistPress = (playlist) => {
    router.push(`/(app)/playlist/${playlist.id}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.gradient.start}
            colors={[Colors.gradient.start]}
          />
        }
      >
        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearchChange}
          onSubmit={handleSearch}
          placeholder="What do you want to listen to?"
        />

        {/* Search Results or Browse Categories */}
        {isSearching && results ? (
          <SearchResults
            results={results}
            onTrackPress={handleTrackPress}
            onAlbumPress={handleAlbumPress}
            onArtistPress={handleArtistPress}
            onPlaylistPress={handlePlaylistPress}
          />
        ) : (
          <BrowseCategories onCategoryPress={handleCategoryPress} />
        )}

        {/* Bottom padding for mini player */}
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
  bottomPadding: {
    height: 120,
  },
});

export default SearchScreen;
