// Spotify Clone - Section Header Component
// Header with title and optional "See all" link

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';

function SectionHeader({ 
  title, 
  onSeeAll,
  showSeeAll = true,
  rightComponent = null,
  style,
  titleStyle,
}) {
  // Handle see all press
  const handleSeeAll = () => {
    if (onSeeAll) {
      onSeeAll();
    }
  };

  return (
    <View style={[styles.container, style]}>
      {/* Title */}
      <Text style={[styles.title, titleStyle]}>
        {title}
      </Text>

      {/* Right side - See All or custom component */}
      {rightComponent ? (
        rightComponent
      ) : showSeeAll && onSeeAll ? (
        <TouchableOpacity
          onPress={handleSeeAll}
          style={styles.seeAllButton}
          activeOpacity={0.7}
        >
          <Text style={styles.seeAllText}>See all</Text>
          <Icons.chevronRight size={16} color={Colors.text.secondary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    marginBottom: Layout.spacing.sm,
  },
  title: {
    fontSize: Layout.typography.sizes.xxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.xs,
    paddingHorizontal: Layout.spacing.sm,
  },
  seeAllText: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    fontWeight: Layout.typography.weights.medium,
    marginRight: Layout.spacing.xs,
  },
});

export default SectionHeader;
