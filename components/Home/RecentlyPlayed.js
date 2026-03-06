// Spotify Clone - Recently Played Component
// Horizontal scroll of recently played items

import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { recentlyPlayed } from '../../constants/mockData';
import SectionHeader from '../common/SectionHeader';
import AlbumCard from '../common/AlbumCard';
import ArtistCircle from '../common/ArtistCircle';

function RecentlyPlayed({ onItemPress, onSeeAll }) {
  // Render item based on type
  const renderItem = ({ item }) => {
    const handlePress = () => {
      if (onItemPress) {
        onItemPress(item);
      }
    };

    switch (item.type) {
      case 'artist':
        return (
          <ArtistCircle
            artist={item.item}
            onPress={handlePress}
            size="medium"
          />
        );
      case 'album':
      case 'playlist':
      default:
        return (
          <AlbumCard
            item={item.item}
            onPress={handlePress}
            size="small"
            showPlayButton={false}
          />
        );
    }
  };

  // Key extractor
  const keyExtractor = (item) => item.id;

  return (
    <View style={styles.container}>
      <SectionHeader
        title="Recently Played"
        onSeeAll={onSeeAll}
      />

      <FlatList
        data={recentlyPlayed}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.lg,
  },
  listContent: {
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.sm,
  },
  separator: {
    width: Layout.spacing.md,
  },
});

export default RecentlyPlayed;
