// Spotify Clone - Browse Categories Component
// Grid of genre tiles

import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { browseCategories } from '../../constants/mockData';

const { width: screenWidth } = Dimensions.get('window');

function BrowseCategories({ onCategoryPress }) {
  // Calculate item width for 2-column grid
  const numColumns = 2;
  const spacing = Layout.spacing.md;
  const itemWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

  // Render category item
  const renderItem = ({ item }) => {
    const handlePress = () => {
      if (onCategoryPress) {
        onCategoryPress(item);
      }
    };

    return (
      <TouchableOpacity
        onPress={handlePress}
        style={[
          styles.categoryItem,
          { 
            width: itemWidth, 
            height: itemWidth * 0.6,
            backgroundColor: item.color,
          },
        ]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[
            item.color,
            `${item.color}DD`,
            `${item.color}BB`,
          ]}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        
        <Text style={styles.categoryName}>
          {item.name}
        </Text>

        {/* Decorative circle */}
        <View style={[
          styles.decorativeCircle,
          { backgroundColor: `${item.color}88` },
        ]} />
      </TouchableOpacity>
    );
  };

  // Key extractor
  const keyExtractor = (item) => item.id;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Browse All</Text>
      
      <FlatList
        data={browseCategories}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Layout.spacing.md,
    paddingBottom: Layout.spacing.lg,
  },
  title: {
    fontSize: Layout.typography.sizes.xxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.md,
  },
  gridContent: {
    gap: Layout.spacing.md,
  },
  categoryItem: {
    borderRadius: Layout.radius.lg,
    marginBottom: Layout.spacing.md,
    marginRight: Layout.spacing.md,
    overflow: 'hidden',
    justifyContent: 'center',
    padding: Layout.spacing.md,
    position: 'relative',
  },
  categoryName: {
    fontSize: Layout.typography.sizes.lg,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    zIndex: 1,
  },
  decorativeCircle: {
    position: 'absolute',
    bottom: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
  },
});

export default BrowseCategories;
