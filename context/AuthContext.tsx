import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  state: string;
  crop_type: string;
  farm_size: number;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (email: string, pass: string, demoUser?: UserProfile) => Promise<boolean>;
  register: (userData: UserProfile, pass: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem('@carbon_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.log('Error loading auth user:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, pass: string, demoUser?: UserProfile) => {
    try {
      const loggedUser: UserProfile = demoUser || {
        name: email.split('@')[0] || 'Farmer User',
        email: email,
        state: 'Karnataka',
        crop_type: 'Rice',
        farm_size: 10,
      };
      await AsyncStorage.setItem('@carbon_user', JSON.stringify(loggedUser));
      setUser(loggedUser);
      return true;
    } catch (e) {
      return false;
    }
  };

  const register = async (userData: UserProfile, pass: string) => {
    try {
      await AsyncStorage.setItem('@carbon_user', JSON.stringify(userData));
      setUser(userData);
      return true;
    } catch (e) {
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('@carbon_user');
      setUser(null);
    } catch (e) {
      console.log('Error logging out:', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
