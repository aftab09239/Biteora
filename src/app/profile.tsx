
import React from 'react';
import {
  View, Text, Pressable, StyleSheet,
  StatusBar, ScrollView, Image
} from 'react-native';
import { router } from 'expo-router';

const profileOptions = [
  {
    icon: '📦',
    title: 'My Orders',
    subtitle: 'View your order history',
  },
  {
    icon: '📍',
    title: 'Delivery Address',
    subtitle: 'Manage your saved addresses',
  },
  {
    icon: '❤️',
    title: 'Favourites',
    subtitle: 'Your favourite food and restaurants',
  },
  {
    icon: '⚙️',
    title: 'Settings',
    subtitle: 'Manage your app preferences',
  },
  {
    icon: '💬',
    title: 'Help & Support',
    subtitle: 'Get help with your orders',
  },
];

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF9F1"
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              BITEORA<Text style={styles.dot}>.</Text>
            </Text>
            <Text style={styles.brandSubtitle}>
              FOOD • LOVE • HAPPINESS
            </Text>
          </View>

          {/* Small Biteora Logo - Top Right */}
          <View style={styles.headerIcon}>
            <Image
              source={require('../../assets/images/biteora-small.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Page Heading */}
        <Text style={styles.heading}>My Profile</Text>
        <Text style={styles.description}>
          Manage your account and preferences.
        </Text>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Large Biteora Logo */}
          <View style={styles.avatar}>
            <Image
              source={require('../../assets/images/biteora-small.png')}
              style={styles.avatarLogo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.name}>Welcome to Biteora!</Text>
          <Text style={styles.subtitle}>
            Sign in to manage your account.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push('/login')}
          >
            <Text style={styles.buttonText}>
              Login / Sign Up
            </Text>
            <Text style={styles.buttonArrow}>→</Text>
          </Pressable>

          <View style={styles.loginNote}>
            <Text style={styles.loginNoteText}>
              🔒 Your account information stays secure.
            </Text>
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Account</Text>
          <Text style={styles.sectionLabel}>5 OPTIONS</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {profileOptions.map((item, index) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.optionPressed,
                index === profileOptions.length - 1 &&
                  styles.lastOption,
              ]}
            >
              <View style={styles.optionIcon}>
                <Text style={styles.optionEmoji}>
                  {item.icon}
                </Text>
              </View>

              <View style={styles.optionDetails}>
                <Text style={styles.optionTitle}>
                  {item.title}
                </Text>
                <Text style={styles.optionSubtitle}>
                  {item.subtitle}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* App Information */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>About Biteora</Text>
          <Text style={styles.aboutDescription}>
            Delicious food, delivered with love. Enjoy your
            favourite meals with Biteora.
          </Text>

          <View style={styles.versionRow}>
            <Text style={styles.versionText}>App Version</Text>
            <Text style={styles.versionNumber}>1.0.0</Text>
          </View>
        </View>

        <Text style={styles.footer}>
          MADE WITH ❤️ BY BITEORA
        </Text>

        <View style={{ height: 30 }} />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F1',
    paddingHorizontal: 22,
  },

  header: {
    paddingTop: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 27,
    fontWeight: '900',
    color: '#222',
    letterSpacing: 1,
  },

  dot: {
    color: '#F07835',
  },

  brandSubtitle: {
    fontSize: 9,
    color: '#999',
    letterSpacing: 1.5,
    marginTop: 5,
    fontWeight: '700',
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FFE7D4',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  headerLogo: {
    width: 44,
    height: 44,
  },

  heading: {
    fontSize: 26,
    fontWeight: '900',
    marginTop: 30,
    color: '#222',
  },

  description: {
    fontSize: 12,
    color: '#888',
    marginTop: 7,
  },

  profileCard: {
    backgroundColor: '#FFF',
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#F0EAE3',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 30,
    backgroundColor: '#FFE7D4',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarLogo: {
    width: 90,
    height: 90,
  },

  name: {
    fontSize: 20,
    fontWeight: '900',
    color: '#222',
    marginTop: 15,
  },

  subtitle: {
    color: '#888',
    textAlign: 'center',
    marginTop: 6,
    fontSize: 12,
  },

  button: {
    backgroundColor: '#F07835',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 14,
    marginTop: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },

  buttonPressed: {
    opacity: 0.85,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 14,
  },

  buttonArrow: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    marginLeft: 9,
  },

  loginNote: {
    marginTop: 14,
  },

  loginNoteText: {
    color: '#999',
    fontSize: 10,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#222',
  },

  sectionLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#F07835',
    letterSpacing: 1,
  },

  optionsContainer: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F0EA',
  },

  optionPressed: {
    opacity: 0.65,
  },

  lastOption: {
    borderBottomWidth: 0,
  },

  optionIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFF0E3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionEmoji: {
    fontSize: 19,
  },

  optionDetails: {
    flex: 1,
    marginLeft: 13,
  },

  optionTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#333',
  },

  optionSubtitle: {
    fontSize: 10,
    color: '#999',
    marginTop: 5,
  },

  arrow: {
    fontSize: 25,
    color: '#F07835',
    marginLeft: 8,
  },

  aboutCard: {
    backgroundColor: '#FFF0E3',
    padding: 18,
    borderRadius: 17,
    marginTop: 25,
  },

  aboutTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#222',
  },

  aboutDescription: {
    fontSize: 11,
    color: '#777',
    lineHeight: 19,
    marginTop: 8,
  },

  versionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5D9C5',
  },

  versionText: {
    fontSize: 11,
    color: '#888',
    fontWeight: '700',
  },

  versionNumber: {
    fontSize: 11,
    color: '#F07835',
    fontWeight: '900',
  },

  footer: {
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '900',
    color: '#BBB',
    letterSpacing: 2,
    marginTop: 25,
  },
});
