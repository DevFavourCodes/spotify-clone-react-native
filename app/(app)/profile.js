// Spotify Clone - Profile Screen
// User info, settings links, logout button

import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { currentUser } from '../../constants/mockData';
import { useAuth } from '../../context/AuthContext';
import GradientButton from '../../components/common/GradientButton';

function ProfileScreen() {
  const router = useRouter();
  const { logout, user } = useAuth();

  // Handle logout
  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      router.replace('/(auth)/login');
    }
  };

  // Handle edit profile
  const handleEditProfile = () => {
    console.log('Edit profile pressed');
  };

  // Handle settings
  const handleSettings = () => {
    console.log('Settings pressed');
  };

  // Handle notifications
  const handleNotifications = () => {
    console.log('Notifications pressed');
  };

  // Handle subscription
  const handleSubscription = () => {
    console.log('Subscription pressed');
  };

  // Handle privacy
  const handlePrivacy = () => {
    console.log('Privacy pressed');
  };

  // Menu items
  const menuItems = [
    { id: 'edit', label: 'Edit Profile', icon: Icons.user, onPress: handleEditProfile },
    { id: 'settings', label: 'Settings', icon: Icons.settings, onPress: handleSettings },
    { id: 'notifications', label: 'Notifications', icon: Icons.bell, onPress: handleNotifications },
    { id: 'subscription', label: 'Subscription', icon: Icons.disc, onPress: handleSubscription },
    { id: 'privacy', label: 'Privacy', icon: Icons.lock, onPress: handlePrivacy },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Profile Header */}
      <LinearGradient
        colors={[Colors.gradient.start + '20', Colors.background.primary]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={{ 
              uri: user?.avatar || currentUser.avatar || 'https://via.placeholder.com/150'
            }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editAvatarButton}>
            <Icons.camera size={16} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* User Info */}
        <Text style={styles.name}>
          {user?.name || currentUser.name}
        </Text>
        <Text style={styles.username}>
          @{user?.username || currentUser.username}
        </Text>
        <Text style={styles.email}>
          {user?.email || currentUser.email}
        </Text>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{currentUser.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{currentUser.following}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{currentUser.playlists}</Text>
            <Text style={styles.statLabel}>Playlists</Text>
          </View>
        </View>

        {/* Premium Badge */}
        {currentUser.isPremium && (
          <View style={styles.premiumBadge}>
            <LinearGradient
              colors={Colors.primaryGradient}
              style={styles.premiumGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Icons.disc size={14} color={Colors.text.primary} />
              <Text style={styles.premiumText}>Premium</Text>
            </LinearGradient>
          </View>
        )}
      </LinearGradient>

      {/* Menu Items */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={item.onPress}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.lastMenuItem,
              ]}
            >
              <View style={styles.menuIconContainer}>
                <IconComponent size={22} color={Colors.gradient.start} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Icons.chevronRight size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <GradientButton
          text="Log Out"
          onPress={handleLogout}
          variant="outline"
          size="large"
        />
      </View>

      {/* App Version */}
      <Text style={styles.version}>Version 1.0.0</Text>

      {/* Bottom padding for mini player */}
      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollContent: {
    paddingBottom: Layout.spacing.lg,
  },
  header: {
    alignItems: 'center',
    paddingTop: Layout.spacing.xxl,
    paddingBottom: Layout.spacing.xl,
    paddingHorizontal: Layout.spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Layout.spacing.lg,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: Layout.radius.full,
    borderWidth: 3,
    borderColor: Colors.gradient.start,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.gradient.start,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.background.primary,
  },
  name: {
    fontSize: Layout.typography.sizes.xxxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
  },
  username: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.xs,
  },
  email: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.tertiary,
    marginBottom: Layout.spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  stat: {
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
  },
  statValue: {
    fontSize: Layout.typography.sizes.xxl,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
  },
  statLabel: {
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.ui.divider,
  },
  premiumBadge: {
    marginTop: Layout.spacing.sm,
  },
  premiumGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.radius.full,
    gap: Layout.spacing.xs,
  },
  premiumText: {
    fontSize: Layout.typography.sizes.sm,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
  },
  menuContainer: {
    marginHorizontal: Layout.spacing.md,
    marginTop: Layout.spacing.lg,
    backgroundColor: Colors.background.secondary,
    borderRadius: Layout.radius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ui.border,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: Layout.radius.md,
    backgroundColor: Colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.primary,
    fontWeight: Layout.typography.weights.medium,
  },
  logoutContainer: {
    marginHorizontal: Layout.spacing.md,
    marginTop: Layout.spacing.xl,
  },
  version: {
    textAlign: 'center',
    fontSize: Layout.typography.sizes.sm,
    color: Colors.text.tertiary,
    marginTop: Layout.spacing.lg,
  },
  bottomPadding: {
    height: 120,
  },
});

export default ProfileScreen;
