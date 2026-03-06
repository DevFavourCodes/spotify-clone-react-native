// Spotify Clone - Custom Bottom Tab Bar Component
// Custom tab bar with gradient active state

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';

function BottomTabBar({ state, descriptors, navigation }) {
  // Tab configuration
  const tabs = {
    home: { icon: Icons.home, label: 'Home' },
    search: { icon: Icons.search, label: 'Search' },
    library: { icon: Icons.library, label: 'Your Library' },
    profile: { icon: Icons.profile, label: 'Profile' },
  };

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined
          ? options.title
          : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        // Get icon component
        const tabConfig = tabs[route.name.toLowerCase()];
        const IconComponent = tabConfig?.icon || Icons.music;

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}
            activeOpacity={0.7}
          >
            {/* Active indicator with gradient */}
            {isFocused && (
              <LinearGradient
                colors={Colors.primaryGradient}
                style={styles.activeIndicator}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            )}

            {/* Icon */}
            <View style={styles.iconContainer}>
              <IconComponent
                size={24}
                color={isFocused ? Colors.gradient.start : Colors.text.secondary}
                strokeWidth={isFocused ? 2.5 : 2}
              />
            </View>

            {/* Label */}
            <Text style={[
              styles.label,
              isFocused && styles.activeLabel
            ]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: Colors.ui.border,
    paddingBottom: Layout.spacing.lg, // For safe area
    paddingTop: Layout.spacing.sm,
    height: Layout.components.tabBar.height,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: -Layout.spacing.sm,
    width: '60%',
    height: 3,
    borderRadius: Layout.radius.sm,
  },
  iconContainer: {
    marginBottom: 2,
  },
  label: {
    fontSize: Layout.typography.sizes.xs,
    color: Colors.text.secondary,
    fontWeight: Layout.typography.weights.medium,
  },
  activeLabel: {
    color: Colors.gradient.start,
    fontWeight: Layout.typography.weights.semibold,
  },
});

export default BottomTabBar;
