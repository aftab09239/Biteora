
import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable,
  StyleSheet, ScrollView, StatusBar, Alert, Image,
  ActivityIndicator
} from 'react-native';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';

const API_URL = 'http://192.168.1.41:5000/api';

export default function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      Alert.alert('Required', 'Please enter email and password.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!isLogin && !name.trim()) {
      Alert.alert('Required', 'Please enter your name.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/signup';

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          isLogin
            ? {
                email: cleanEmail,
                password,
              }
            : {
                name: name.trim(),
                email: cleanEmail,
                password,
              }
        ),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong.');
      }

      if (!data.token) {
        throw new Error('Authentication token was not received.');
      }

      await SecureStore.setItemAsync('biteora_token', data.token);

      if (data.user) {
        await SecureStore.setItemAsync(
          'biteora_user',
          JSON.stringify(data.user)
        );
      }

      Alert.alert(
        'Biteora',
        isLogin
          ? 'Login successful! Welcome back.'
          : 'Your account has been created successfully!',
        [
          {
            text: 'Continue',
            onPress: () => router.replace('/'),
          },
        ]
      );

    } catch (error: any) {
      console.log('Authentication Error:', error);

      if (error.message === 'Network request failed') {
        Alert.alert(
          'Connection Error',
          'Cannot connect to Biteora server. Make sure your phone and computer are on the same Wi-Fi and the backend is running.'
        );
      } else {
        Alert.alert(
          isLogin ? 'Login Failed' : 'Signup Failed',
          error.message || 'Please try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />

      <Pressable onPress={() => router.back()} style={styles.back}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <View style={styles.logoArea}>
        <Image
          source={require('../../assets/images/biteora-small.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />

        <Text style={styles.logo}>
          BITEORA<Text style={styles.dot}>.</Text>
        </Text>

        <Text style={styles.tagline}>GOOD FOOD. GOOD MOOD.</Text>
      </View>

      <Text style={styles.heading}>
        {isLogin ? 'Welcome Back!' : 'Create Account'}
      </Text>

      <Text style={styles.subtitle}>
        {isLogin
          ? 'Login to continue your delicious journey.'
          : 'Join Biteora and enjoy delicious food.'}
      </Text>

      {!isLogin && (
        <>
          <Text style={styles.label}>Full Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#AAA"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </>
      )}

      <Text style={styles.label}>Email Address</Text>

      <TextInput
        style={styles.input}
        placeholder="example@email.com"
        placeholderTextColor="#AAA"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Password</Text>

      <View style={styles.passwordBox}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          placeholderTextColor="#AAA"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          autoCapitalize="none"
        />

        <Pressable
          onPress={() => setShowPassword(!showPassword)}
          style={styles.showButton}
        >
          <Text style={styles.showText}>
            {showPassword ? 'Hide' : 'Show'}
          </Text>
        </Pressable>
      </View>

      {isLogin && (
        <Pressable
          style={styles.forgot}
          onPress={() =>
            Alert.alert(
              'Forgot Password',
              'Please contact support for password recovery.'
            )
          }
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </Pressable>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          loading && styles.buttonDisabled,
        ]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>
            {isLogin ? 'Login →' : 'Create Account →'}
          </Text>
        )}
      </Pressable>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
        </Text>

        <Pressable
          onPress={() => {
            setIsLogin(!isLogin);
            setPassword('');
            setName('');
          }}
        >
          <Text style={styles.switchLink}>
            {isLogin ? 'Sign Up' : 'Login'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.securityBox}>
        <Text style={styles.securityText}>
          🔒 Your information is kept secure.
        </Text>
      </View>

      <Text style={styles.footer}>
        © 2026 BITEORA. ALL RIGHTS RESERVED.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F1',
  },
  content: {
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  back: {
    marginTop: 55,
    alignSelf: 'flex-start',
    paddingVertical: 5,
  },
  backText: {
    color: '#555',
    fontSize: 15,
    fontWeight: '800',
  },
  logoArea: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 32,
  },
  logoImage: {
    width: 85,
    height: 85,
    marginBottom: 8,
  },
  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#222',
    letterSpacing: 2,
  },
  dot: {
    color: '#F07835',
  },
  tagline: {
    fontSize: 10,
    color: '#999',
    letterSpacing: 3,
    marginTop: 5,
    fontWeight: '700',
  },
  heading: {
    fontSize: 29,
    fontWeight: '900',
    color: '#222',
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 8,
    marginBottom: 25,
  },
  label: {
    fontSize: 13,
    fontWeight: '900',
    color: '#333',
    marginBottom: 9,
    marginTop: 15,
  },
  input: {
    height: 55,
    backgroundColor: '#FFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#EEE5DC',
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#222',
  },
  passwordBox: {
    height: 55,
    backgroundColor: '#FFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#EEE5DC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: '#222',
    height: '100%',
  },
  showButton: {
    paddingLeft: 10,
    paddingVertical: 10,
  },
  showText: {
    color: '#F07835',
    fontWeight: '900',
    fontSize: 12,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 13,
  },
  forgotText: {
    color: '#F07835',
    fontWeight: '800',
    fontSize: 12,
  },
  button: {
    height: 57,
    backgroundColor: '#F07835',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    elevation: 3,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },
  switchText: {
    color: '#777',
    fontSize: 13,
  },
  switchLink: {
    color: '#F07835',
    fontWeight: '900',
    fontSize: 13,
  },
  securityBox: {
    alignItems: 'center',
    marginTop: 28,
  },
  securityText: {
    fontSize: 11,
    color: '#999',
  },
  footer: {
    textAlign: 'center',
    color: '#AAA',
    fontSize: 9,
    marginTop: 40,
    letterSpacing: 1,
  },
});
