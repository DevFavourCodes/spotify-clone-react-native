// Spotify Clone - App Layout
// Authenticated app layout with bottom tabs and mini player

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { usePlayer } from '../../context/PlayerContext';

import BottomTabBar from '../../components/common/BottomTabBar';
import MiniPlayer from '../../components/Player/MiniPlayer';
import FullPlayer from '../../components/Player/FullPlayer';

function AppLayout() {
  const { currentTrack, showFullPlayer, closeFullPlayer } = usePlayer();

  return (
    <View style={styles.container}>
      {/* Main Tab Navigation */}
      <Tabs
        tabBar={(props) => <BottomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: Colors.background.primary,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Icons.home size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color, size }) => (
              <Icons.search size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            title: 'Your Library',
            tabBarIcon: ({ color, size }) => (
              <Icons.library size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <Icons.profile size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="playlist"
          options={{
            href: null, // Hide from tab bar
          }}
        />
        <Tabs.Screen
          name="album"
          options={{
            href: null, // Hide from tab bar
          }}
        />
      </Tabs>

      {/* Mini Player */}
      {currentTrack && !showFullPlayer && (
        <View style={styles.miniPlayerContainer}>
          <MiniPlayer />
        </View>
      )}

      {/* Full Player Modal */}
      {showFullPlayer && (
        <View style={styles.fullPlayerContainer}>
          <FullPlayer onClose={closeFullPlayer} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  miniPlayerContainer: {
    position: 'absolute',
    bottom: Layout.components.tabBar.height,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  fullPlayerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
});

export default AppLayout;
