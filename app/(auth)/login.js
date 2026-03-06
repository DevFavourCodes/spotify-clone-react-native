// Spotify Clone - Login Screen
// Spotify-style dark form with gradient buttons

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { useAuth } from '../../context/AuthContext';
import GradientButton from '../../components/common/GradientButton';

function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Handle login
  const handleLogin = async () => {
    setError('');
    
    // Validation
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    
    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const result = await login(email, password);
    
    if (result.success) {
      router.replace('/(app)/home');
    } else {
      setError(result.error || 'Login failed. Please try again.');
    }
  };

  // Navigate to signup
  const goToSignup = () => {
    router.push('/(auth)/signup');
  };

  // Social login handlers (placeholders)
  const handleGoogleLogin = () => {
    console.log('Google login pressed');
  };

  const handleAppleLogin = () => {
    console.log('Apple login pressed');
  };

  const handleFacebookLogin = () => {
    console.log('Facebook login pressed');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={Colors.primaryGradient}
            style={styles.logoContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Icons.music size={40} color={Colors.text.primary} />
          </LinearGradient>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        {/* Error Message */}
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Form */}
        <View style={styles.form}>
          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Icons.mail size={20} color={Colors.text.secondary} style={styles.inputIcon} />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={Colors.text.secondary}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Icons.lock size={20} color={Colors.text.secondary} style={styles.inputIcon} />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={Colors.text.secondary}
              style={styles.input}
              secureTextEntry={!showPassword}
              editable={!isLoading}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <Icons.eyeOff size={20} color={Colors.text.secondary} />
              ) : (
                <Icons.eye size={20} color={Colors.text.secondary} />
              )}
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <GradientButton
            text={isLoading ? 'Signing In...' : 'Log In'}
            onPress={handleLogin}
            disabled={isLoading}
            loading={isLoading}
            size="large"
          />
        </View>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Login */}
        <View style={styles.socialContainer}>
          <TouchableOpacity 
            onPress={handleGoogleLogin}
            style={styles.socialButton}
            disabled={isLoading}
          >
            <View style={[styles.socialIcon, { backgroundColor: '#DB4437' }]}>
              <Text style={styles.socialIconText}>G</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleAppleLogin}
            style={styles.socialButton}
            disabled={isLoading}
          >
            <View style={[styles.socialIcon, { backgroundColor: '#000' }]}>
              <Icons.music size={20} color={Colors.text.primary} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleFacebookLogin}
            style={styles.socialButton}
            disabled={isLoading}
          >
            <View style={[styles.socialIcon, { backgroundColor: '#4267B2' }]}>
              <Text style={styles.socialIconText}>f</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account?</Text>
          <TouchableOpacity onPress={goToSignup} disabled={isLoading}>
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Layout.spacing.xl,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: Layout.radius.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  title: {
    fontSize: Layout.typography.sizes.hero,
    fontWeight: Layout.typography.weights.bold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
  },
  subtitle: {
    fontSize: Layout.typography.sizes.md,
    color: Colors.text.secondary,
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderRadius: Layout.radius.md,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  errorText: {
    color: Colors.status.error,
    fontSize: Layout.typography.sizes.sm,
    textAlign: 'center',
  },
  form: {
    marginBottom: Layout.spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    borderRadius: Layout.radius.md,
    marginBottom: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.md,
    borderWidth: 1,
    borderColor: Colors.ui.border,
  },
  inputIcon: {
    marginRight: Layout.spacing.sm,
  },
  input: {
    flex: 1,
    height: 56,
    color: Colors.text.primary,
    fontSize: Layout.typography.sizes.md,
  },
  eyeButton: {
    padding: Layout.spacing.sm,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: Layout.spacing.lg,
  },
  forgotPasswordText: {
    color: Colors.gradient.start,
    fontSize: Layout.typography.sizes.sm,
    fontWeight: Layout.typography.weights.medium,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.ui.divider,
  },
  dividerText: {
    color: Colors.text.secondary,
    fontSize: Layout.typography.sizes.sm,
    marginHorizontal: Layout.spacing.md,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Layout.spacing.xl,
  },
  socialButton: {
    marginHorizontal: Layout.spacing.md,
  },
  socialIcon: {
    width: 48,
    height: 48,
    borderRadius: Layout.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIconText: {
    color: Colors.text.primary,
    fontSize: 20,
    fontWeight: Layout.typography.weights.bold,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: Colors.text.secondary,
    fontSize: Layout.typography.sizes.md,
    marginRight: Layout.spacing.xs,
  },
  footerLink: {
    color: Colors.gradient.start,
    fontSize: Layout.typography.sizes.md,
    fontWeight: Layout.typography.weights.bold,
  },
});

export default LoginScreen;
