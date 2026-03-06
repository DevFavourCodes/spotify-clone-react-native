// Spotify Clone - Made For You Component
// Grid of personalized mixes

import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { madeForYou } from '../../constants/mockData';
import SectionHeader from '../common/SectionHeader';
import AlbumCard from '../common/AlbumCard';

function MadeForYou({ onItemPress, onSeeAll }) {
  // Render item
  const renderItem = ({ item }) => {
    const handlePress = () => {
      if (onItemPress) {
        onItemPress(item);
      }
    };

    return (
      <AlbumCard
        item={item}
        onPress={handlePress}
        size="medium"
        showPlayButton={true}
      />
    );
  };

  // Key extractor
  const keyExtractor = (item) => item.id;

  return (
    <View style={styles.container}>
      <SectionHeader
        title="Made For You"
        onSeeAll={onSeeAll}
      />

      <FlatList
        data={madeForYou}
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

export default MadeForYou;
