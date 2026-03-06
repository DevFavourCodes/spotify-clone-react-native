// Spotify Clone - Greeting Section Component
// "Good morning/afternoon/evening" with time-based greeting

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

function GreetingSection({ userName = '' }) {
  const [greeting, setGreeting] = useState('');
  const [gradientColors, setGradientColors] = useState(Colors.primaryGradient);

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      
      if (hour >= 5 && hour < 12) {
        setGreeting('Good morning');
        setGradientColors(['#FFD700', '#FFA500', '#FF6347']); // Sunrise colors
      } else if (hour >= 12 && hour < 17) {
        setGreeting('Good afternoon');
        setGradientColors(['#00C6FF', '#0072FF', '#00D26A']); // Day colors
      } else if (hour >= 17 && hour < 21) {
        setGreeting('Good evening');
        setGradientColors(['#FF6B6B', '#FF8E53', '#FF6B9D']); // Sunset colors
      } else {
        setGreeting('Good night');
        setGradientColors(['#1a1a2e', '#16213e', '#0f3460']); // Night colors
      }
    };

    updateGreeting();
    
    // Update greeting every minute
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <Text style={styles.greeting}>
            {greeting}
          </Text>
          {userName && (
            <Text style={styles.name}>
              {userName}
            </Text>
          )}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Layout.spacing.md,
    marginVertical: Layout.spacing.md,
    borderRadius: Layout.radius.lg,
    overflow: 'hidden',
  },
  gradientBackground: {
    borderRadius: Layout.radius.lg,
  },
  content: {
    padding: Layout.spacing.lg,
  },
  greeting: {
    fontSize: Layout.typography.sizes.xxxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  name: {
    fontSize: Layout.typography.sizes.xl,
    fontWeight: Layout.typography.weights.medium,
    color: Colors.text.primary,
    marginTop: Layout.spacing.xs,
    opacity: 0.9,
  },
});

export default GreetingSection;
