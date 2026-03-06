// Spotify Clone - Signup Screen
// Registration with email, password, username, date of birth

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
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Icons } from '../../constants/icons';
import { useAuth } from '../../context/AuthContext';
import GradientButton from '../../components/common/GradientButton';

function SignupScreen() {
  const router = useRouter();
  const { signup, isLoading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    name: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  // Update form data
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  // Validate step 1
  const validateStep1 = () => {
    if (!formData.email.trim()) {
      setError('Please enter your email');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email');
      return false;
    }
    
    if (!formData.password.trim()) {
      setError('Please enter a password');
      return false;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    return true;
  };

  // Validate step 2
  const validateStep2 = () => {
    if (!formData.username.trim()) {
      setError('Please enter a username');
      return false;
    }
    
    if (formData.username.length < 3) {
      setError('Username must be at least 3 characters');
      return false;
    }
    
    return true;
  };

  // Next step
  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  // Previous step
  const handleBack = () => {
    setStep(1);
    setError('');
  };

  // Handle signup
  const handleSignup = async () => {
    if (!validateStep2()) return;

    const result = await signup({
      email: formData.email,
      password: formData.password,
      username: formData.username,
      name: formData.name || formData.username,
    });
    
    if (result.success) {
      router.replace('/(app)/home');
    } else {
      setError(result.error || 'Signup failed. Please try again.');
    }
  };

  // Navigate to login
  const goToLogin = () => {
    router.push('/(auth)/login');
  };

  // Render step 1 (Email & Password)
  const renderStep1 = () => (
    <View>
      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Icons.mail size={20} color={Colors.text.secondary} style={styles.inputIcon} />
        <TextInput
          value={formData.email}
          onChangeText={(value) => updateField('email', value)}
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
          value={formData.password}
          onChangeText={(value) => updateField('password', value)}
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

      {/* Confirm Password Input */}
      <View style={styles.inputContainer}>
        <Icons.lock size={20} color={Colors.text.secondary} style={styles.inputIcon} />
        <TextInput
          value={formData.confirmPassword}
          onChangeText={(value) => updateField('confirmPassword', value)}
          placeholder="Confirm Password"
          placeholderTextColor={Colors.text.secondary}
          style={styles.input}
          secureTextEntry={!showConfirmPassword}
          editable={!isLoading}
        />
        <TouchableOpacity
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          style={styles.eyeButton}
        >
          {showConfirmPassword ? (
            <Icons.eyeOff size={20} color={Colors.text.secondary} />
          ) : (
            <Icons.eye size={20} color={Colors.text.secondary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Next Button */}
      <GradientButton
        text="Next"
        onPress={handleNext}
        disabled={isLoading}
        size="large"
      />
    </View>
  );

  // Render step 2 (Profile Info)
  const renderStep2 = () => (
    <View>
      {/* Username Input */}
      <View style={styles.inputContainer}>
        <Icons.user size={20} color={Colors.text.secondary} style={styles.inputIcon} />
        <TextInput
          value={formData.username}
          onChangeText={(value) => updateField('username', value)}
          placeholder="Username"
          placeholderTextColor={Colors.text.secondary}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          editable={!isLoading}
        />
      </View>

      {/* Name Input (Optional) */}
      <View style={styles.inputContainer}>
        <Icons.user size={20} color={Colors.text.secondary} style={styles.inputIcon} />
        <TextInput
          value={formData.name}
          onChangeText={(value) => updateField('name', value)}
          placeholder="Display Name (Optional)"
          placeholderTextColor={Colors.text.secondary}
          style={styles.input}
          editable={!isLoading}
        />
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          disabled={isLoading}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <GradientButton
          text={isLoading ? 'Creating Account...' : 'Sign Up'}
          onPress={handleSignup}
          disabled={isLoading}
          loading={isLoading}
          size="large"
          style={styles.signupButton}
        />
      </View>
    </View>
  );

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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Step {step} of 2
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: step === 1 ? '50%' : '100%' }]} />
        </View>

        {/* Error Message */}
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Form */}
        <View style={styles.form}>
          {step === 1 ? renderStep1() : renderStep2()}
        </View>

        {/* Login Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={goToLogin} disabled={isLoading}>
            <Text style={styles.footerLink}>Log In</Text>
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
    marginBottom: Layout.spacing.lg,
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
  progressContainer: {
    height: 4,
    backgroundColor: Colors.background.tertiary,
    borderRadius: Layout.radius.sm,
    marginBottom: Layout.spacing.lg,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.gradient.start,
    borderRadius: Layout.radius.sm,
    transition: 'width 0.3s ease',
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
  buttonRow: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
  },
  backButton: {
    flex: 1,
    height: 56,
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: Colors.text.primary,
    fontSize: Layout.typography.sizes.md,
    fontWeight: Layout.typography.weights.bold,
  },
  signupButton: {
    flex: 2,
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

export default SignupScreen;
