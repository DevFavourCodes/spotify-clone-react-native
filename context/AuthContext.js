// Spotify Clone - Auth Context
// Manages global authentication state

import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

// Create Auth Context
const AuthContext = createContext();

// Auth Provider Component
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Check for existing auth token on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Check if user is already authenticated
  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      const storedToken = await SecureStore.getItemAsync('authToken');
      const storedUser = await SecureStore.getItemAsync('userData');
      
      if (storedToken) {
        // Validate token (in a real app, you'd verify with backend)
        const isValid = validateToken(storedToken);
        
        if (isValid) {
          setToken(storedToken);
          setUser(storedUser ? JSON.parse(storedUser) : null);
          setIsAuthenticated(true);
        } else {
          // Token expired or invalid
          await logout();
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Validate token (mock implementation)
  const validateToken = (token) => {
    // In a real app, you'd verify the token with your backend
    // For now, just check if it exists and is not expired
    if (!token) return false;
    
    try {
      // Simple check - in production, decode JWT and check expiry
      return token.length > 10;
    } catch {
      return false;
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      setIsLoading(true);
      
      // Mock API call - replace with actual authentication
      // In a real app, you'd call your backend API
      const mockResponse = await mockLoginApi(email, password);
      
      if (mockResponse.success) {
        const { token: authToken, user: userData } = mockResponse;
        
        // Store token securely
        await SecureStore.setItemAsync('authToken', authToken);
        await SecureStore.setItemAsync('userData', JSON.stringify(userData));
        
        setToken(authToken);
        setUser(userData);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        return { success: false, error: mockResponse.error };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  // Signup function
  const signup = async (userData) => {
    try {
      setIsLoading(true);
      
      // Mock API call - replace with actual registration
      const mockResponse = await mockSignupApi(userData);
      
      if (mockResponse.success) {
        const { token: authToken, user: newUser } = mockResponse;
        
        // Store token securely
        await SecureStore.setItemAsync('authToken', authToken);
        await SecureStore.setItemAsync('userData', JSON.stringify(newUser));
        
        setToken(authToken);
        setUser(newUser);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        return { success: false, error: mockResponse.error };
      }
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Signup failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setIsLoading(true);
      
      // Clear stored data
      await SecureStore.deleteItemAsync('authToken');
      await SecureStore.deleteItemAsync('userData');
      
      setToken(null);
      setUser(null);
      setIsAuthenticated(false);
      
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: 'Logout failed.' };
    } finally {
      setIsLoading(false);
    }
  };

  // Update user profile
  const updateUser = async (updates) => {
    try {
      const updatedUser = { ...user, ...updates };
      await SecureStore.setItemAsync('userData', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true };
    } catch (error) {
      console.error('Update user error:', error);
      return { success: false, error: 'Update failed.' };
    }
  };

  // Mock login API (replace with real API)
  const mockLoginApi = async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple validation
        if (email && password.length >= 6) {
          resolve({
            success: true,
            token: 'mock_jwt_token_' + Date.now(),
            user: {
              id: 'user_1',
              email,
              name: email.split('@')[0],
              username: email.split('@')[0],
              avatar: null,
            },
          });
        } else {
          resolve({
            success: false,
            error: 'Invalid email or password.',
          });
        }
      }, 1000);
    });
  };

  // Mock signup API (replace with real API)
  const mockSignupApi = async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (userData.email && userData.password && userData.username) {
          resolve({
            success: true,
            token: 'mock_jwt_token_' + Date.now(),
            user: {
              id: 'user_' + Date.now(),
              email: userData.email,
              name: userData.name || userData.username,
              username: userData.username,
              avatar: null,
            },
          });
        } else {
          resolve({
            success: false,
            error: 'Please fill in all required fields.',
          });
        }
      }, 1000);
    });
  };

  // Context value
  const value = {
    isAuthenticated,
    isLoading,
    user,
    token,
    login,
    signup,
    logout,
    updateUser,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
