// Spotify Clone - Library List Component
// Scrollable list of library items

import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  StyleSheet 
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

function LibraryList({ 
  items, 
  onItemPress,
  onOptionsPress,
  showDownloadToggle = false,
}) {
  const { currentTrack, isPlaying } = usePlayer();

  // Render library item
  const renderItem = ({ item }) => {
    const handlePress = () => {
      if (onItemPress) {
        onItemPress(item);
      }
    };

    const handleOptionsPress = (e) => {
      e.stopPropagation();
      if (onOptionsPress) {
        onOptionsPress(item);
      }
    };

    // Get image based on item type
    const getImage = () => {
      return item?.cover || item?.image || item?.avatar || 'https://via.placeholder.com/100';
    };

    // Get title
    const getTitle = () => {
      return item?.title || item?.name || 'Unknown';
    };

    // Get subtitle based on type
    const getSubtitle = () => {
      if (item?.type === 'playlist') {
        return `Playlist • ${item?.owner || 'You'}`;
      }
      if (item?.type === 'album') {
        return `Album • ${item?.artistName || item?.artist?.name || 'Unknown'}`;
      }
      if (item?.type === 'artist') {
        return 'Artist';
      }
      if (item?.trackCount) {
        return `${item.trackCount} songs`;
      }
      return '';
    };

    // Check if currently playing from this item
    const isCurrentItem = currentTrack?.album?.id === item?.id || 
                          currentTrack?.playlist?.id === item?.id;

    return (
      <TouchableOpacity
        onPress={handlePress}
        style={styles.itemContainer}
        activeOpacity={0.7}
      >
        {/* Image */}
        <Image
          source={{ uri: getImage() }}
          style={[
            styles.image,
            item?.type === 'artist' && styles.artistImage,
          ]}
        />

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text 
            style={[
              styles.title,
              isCurrentItem && styles.playingTitle,
            ]}
            numberOfLines={1}
          >
            {getTitle()}
          </Text>
          <Text 
            style={styles.subtitle}
            numberOfLines={1}
          >
            {getSubtitle()}
          </Text>
        </View>

        {/* Download Icon (if enabled and downloaded) */}
        {showDownloadToggle && item?.isDownloaded && (
          <Icons.download 
            size={16} 
            color={Colors.gradient.start}
            style={styles.downloadIcon}
          />
        )}

        {/* Playing Indicator */}
        {isCurrentItem && isPlaying && (
          <View style={styles.playingIndicator}>
            <Icons.volumeHigh size={16} color={Colors.gradient.start} />
          </View>
        )}

        {/* Options */}
        <TouchableOpacity
          onPress={handleOptionsPress}
          style={styles.optionsButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icons.moreVertical size={20} color={Colors.text.secondary} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  // Key extractor
  const keyExtractor = (item) => item.id;

  // Empty state
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        Your library is empty
      </Text>
    </View>
  );

  return (
    <FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      ListEmptyComponent={renderEmpty}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.lg,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.radius.md,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: Layout.radius.sm,
    backgroundColor: Colors.background.tertiary,
  },
  artistImage: {
    borderRadius: Layout.radius.full,
  },
  infoContainer: {
    flex: 1,
    marginLeft: Layout.spacing.md,
    marginRight: Layout.spacing.sm,
  },
  title: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
    marginBottom: 2,
  },
  playingTitle: {
    color: Colors.gradient.start,
  },
  subtitle: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
  },
  downloadIcon: {
    marginRight: Layout.spacing.sm,
  },
  playingIndicator: {
    marginRight: Layout.spacing.sm,
  },
  optionsButton: {
    padding: Layout.spacing.xs,
  },
  emptyContainer: {
    paddingVertical: Layout.spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
  },
});

export default LibraryList;
