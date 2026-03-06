// Spotify Clone - Home Screen
// Home feed with greeting, recently played, made for you, jump back in, new releases

import React, { useCallback } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { newReleases, currentUser } from '../../constants/mockData';
import { usePlayer } from '../../context/PlayerContext';

import GreetingSection from '../../components/Home/GreetingSection';
import RecentlyPlayed from '../../components/Home/RecentlyPlayed';
import MadeForYou from '../../components/Home/MadeForYou';
import JumpBackIn from '../../components/Home/JumpBackIn';
import SectionHeader from '../../components/common/SectionHeader';
import AlbumCard from '../../components/common/AlbumCard';

function HomeScreen() {
  const router = useRouter();
  const { playTrack } = usePlayer();
  const [refreshing, setRefreshing] = React.useState(false);

  // Handle refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate data fetch
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  // Handle recently played item press
  const handleRecentlyPlayedPress = (item) => {
    switch (item.type) {
      case 'playlist':
        router.push(`/(app)/playlist/${item.item.id}`);
        break;
      case 'album':
        router.push(`/(app)/album/${item.item.id}`);
        break;
      case 'artist':
        // Navigate to artist page (not implemented)
        console.log('Navigate to artist:', item.item.id);
        break;
      default:
        break;
    }
  };

  // Handle made for you item press
  const handleMadeForYouPress = (item) => {
    // Play the mix
    if (item.tracks && item.tracks.length > 0) {
      playTrack(item.tracks[0], item.tracks);
    }
  };

  // Handle jump back in item press
  const handleJumpBackInPress = (item) => {
    switch (item.type) {
      case 'playlist':
        router.push(`/(app)/playlist/${item.item.id}`);
        break;
      case 'album':
        router.push(`/(app)/album/${item.item.id}`);
        break;
      default:
        break;
    }
  };

  // Handle new release press
  const handleNewReleasePress = (album) => {
    router.push(`/(app)/album/${album.id}`);
  };

  // Handle see all
  const handleSeeAll = (section) => {
    console.log('See all:', section);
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
        {/* Greeting Section */}
        <GreetingSection userName={currentUser.name} />

        {/* Recently Played */}
        <RecentlyPlayed
          onItemPress={handleRecentlyPlayedPress}
          onSeeAll={() => handleSeeAll('recentlyPlayed')}
        />

        {/* Made For You */}
        <MadeForYou
          onItemPress={handleMadeForYouPress}
          onSeeAll={() => handleSeeAll('madeForYou')}
        />

        {/* Jump Back In */}
        <JumpBackIn
          onItemPress={handleJumpBackInPress}
          onSeeAll={() => handleSeeAll('jumpBackIn')}
        />

        {/* New Releases */}
        <View style={styles.newReleasesSection}>
          <SectionHeader
            title="New Releases"
            onSeeAll={() => handleSeeAll('newReleases')}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.newReleasesContent}
          >
            {newReleases.map((album) => (
              <AlbumCard
                key={album.id}
                item={album}
                onPress={() => handleNewReleasePress(album)}
                size="medium"
                showPlayButton={true}
              />
            ))}
          </ScrollView>
        </View>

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
  newReleasesSection: {
    marginBottom: Layout.spacing.lg,
  },
  newReleasesContent: {
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.sm,
  },
  bottomPadding: {
    height: 120, // Space for mini player + tab bar
  },
});

export default HomeScreen;
