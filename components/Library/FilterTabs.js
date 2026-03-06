// Spotify Clone - Filter Tabs Component
// Playlists/Artists/Albums tabs

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'artists', label: 'Artists' },
  { id: 'albums', label: 'Albums' },
];

function FilterTabs({ selectedFilter, onFilterChange }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map((filter) => {
        const isSelected = selectedFilter === filter.id;

        return (
          <TouchableOpacity
            key={filter.id}
            onPress={() => onFilterChange(filter.id)}
            style={styles.tabContainer}
            activeOpacity={0.8}
          >
            {isSelected ? (
              <LinearGradient
                colors={Colors.primaryGradient}
                style={styles.gradientTab}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[styles.label, styles.selectedLabel]}>
                  {filter.label}
                </Text>
              </LinearGradient>
            ) : (
              <View style={styles.tab}>
                <Text style={styles.label}>{filter.label}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    gap: Layout.spacing.sm,
  },
  tabContainer: {
    marginRight: Layout.spacing.sm,
  },
  tab: {
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.background.tertiary,
  },
  gradientTab: {
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.radius.full,
  },
  label: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    fontWeight: Layout.typography.weights.medium,
  },
  selectedLabel: {
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.bold,
  },
});

export default FilterTabs;
