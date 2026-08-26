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
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/Theme';

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width > 768;
  const router = useRouter();
  const { login, register } = useAuth();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('Karnataka');
  const [cropType, setCropType] = useState('Rice');
  const [farmSize, setFarmSize] = useState('12');

  const handleAuth = async () => {
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('Please enter email and password.');
      return;
    }

    if (isRegisterMode) {
      if (!name) {
        setErrorMessage('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
    }

    setLoading(true);
    try {
      if (isRegisterMode) {
        const success = await register(
          {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            state: state.trim(),
            crop_type: cropType.trim(),
            farm_size: Number(farmSize) || 10,
          },
          password
        );
        if (success) {
          router.replace('/(tabs)/dashboard');
        } else {
          setErrorMessage('Registration failed. Please try again.');
        }
      } else {
        const success = await login(email.trim(), password);
        if (success) {
          router.replace('/(tabs)/dashboard');
        } else {
          setErrorMessage('Login failed. Please check credentials.');
        }
      }
    } catch (e) {
      setErrorMessage('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await login('farmer@climatehub.org', 'password123', {
      name: 'Green Farmer',
      email: 'farmer@climatehub.org',
      state: 'Karnataka',
      crop_type: 'Rice',
      farm_size: 12,
    });
    setLoading(false);
    router.replace('/(tabs)/dashboard');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HERO BRAND HEADER */}
        <LinearGradient colors={['#047857', '#10b981']} style={styles.heroHeader}>
          <View style={styles.iconCircle}>
            <Ionicons name="leaf-outline" size={36} color="#ffffff" />
          </View>
          <Text style={styles.brandTitle}>Carbon Credit Hub</Text>
          <Text style={styles.brandSub}>Regenerative Agriculture & Climate Platform</Text>
        </LinearGradient>

        {/* AUTH CARD */}
        <View style={styles.authCard}>
          
          {/* TAB MODE TOGGLE */}
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, !isRegisterMode && styles.toggleBtnActive]}
              onPress={() => {
                setIsRegisterMode(false);
                setErrorMessage('');
              }}
            >
              <Text style={[styles.toggleText, !isRegisterMode && styles.toggleTextActive]}>
                Sign In
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.toggleBtn, isRegisterMode && styles.toggleBtnActive]}
              onPress={() => {
                setIsRegisterMode(true);
                setErrorMessage('');
              }}
            >
              <Text style={[styles.toggleText, isRegisterMode && styles.toggleTextActive]}>
                Register
              </Text>
            </TouchableOpacity>
          </View>

          {errorMessage ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle-outline" size={18} color="#ef4444" />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          {/* FORM FIELDS */}
          {isRegisterMode && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="person-outline" size={20} color="#059669" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Green Farmer"
                  placeholderTextColor="#94a3b8"
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#059669" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="farmer@climatehub.org"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {isRegisterMode && (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="call-outline" size={20} color="#059669" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="+91 98765 43210"
                    placeholderTextColor="#94a3b8"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.label}>State Region</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Karnataka"
                      placeholderTextColor="#94a3b8"
                      value={state}
                      onChangeText={setState}
                    />
                  </View>
                </View>

                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <Text style={styles.label}>Crop Type</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Rice"
                      placeholderTextColor="#94a3b8"
                      value={cropType}
                      onChangeText={setCropType}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Farm Size (Acres)</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="leaf-outline" size={20} color="#059669" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="12"
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    value={farmSize}
                    onChangeText={setFarmSize}
                  />
                </View>
              </View>
            </>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#059669" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>
          </View>

          {isRegisterMode && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={20} color="#059669" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#94a3b8"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>
          )}

          {/* SUBMIT BUTTON */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleAuth} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitBtnText}>
                {isRegisterMode ? 'Create Account' : 'Sign In to Dashboard'}
              </Text>
            )}
          </TouchableOpacity>

          {/* QUICK DEMO LOGIN BUTTON */}
          {!isRegisterMode && (
            <TouchableOpacity style={styles.demoBtn} onPress={handleDemoLogin}>
              <Ionicons name="flash-outline" size={18} color="#059669" />
              <Text style={styles.demoBtnText}>Quick Instant Demo Login</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroHeader: {
    paddingTop: 65,
    paddingBottom: 45,
    alignItems: 'center',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
  },
  brandSub: {
    fontSize: 13,
    color: '#dcfce7',
    fontWeight: '600',
    marginTop: 4,
  },
  authCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: -25,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#bbf7d0',
    shadowColor: '#059669',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: '#f0fdf4',
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: '#059669',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#047857',
  },
  toggleTextActive: {
    color: '#ffffff',
    fontWeight: '800',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  errorText: {
    color: '#ef4444',
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 14,
  },
  rowInputs: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: '#064e3b',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#064e3b',
    fontSize: 14,
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  demoBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 12,
  },
  demoBtnText: {
    color: '#059669',
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 6,
  },
});
