
import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  View, Text, TextInput, ScrollView,
  Pressable, StyleSheet, StatusBar
} from 'react-native';

const restaurants = [
  {
    id: 1,
    name: 'Burger House',
    type: 'Burgers & Fast Food',
    rating: '4.8',
    time: '20-30 min',
    emoji: '🍔',
    offer: '20% OFF',
    delivery: 'Free Delivery',
    distance: '1.2 km',
    badge: 'Popular'
  },
  {
    id: 2,
    name: 'Pizza Palace',
    type: 'Pizza & Italian',
    rating: '4.9',
    time: '25-35 min',
    emoji: '🍕',
    offer: 'Free Delivery',
    delivery: 'Free Delivery',
    distance: '2.0 km',
    badge: 'Top Rated'
  },
  {
    id: 3,
    name: 'Chicken Corner',
    type: 'Fried Chicken',
    rating: '4.7',
    time: '20-25 min',
    emoji: '🍗',
    offer: '15% OFF',
    delivery: 'Rs. 100 Delivery',
    distance: '1.5 km',
    badge: 'Best Seller'
  },
  {
    id: 4,
    name: 'Coffee Cafe',
    type: 'Coffee & Desserts',
    rating: '4.6',
    time: '10-20 min',
    emoji: '☕',
    offer: 'Buy 1 Get 1',
    delivery: 'Free Delivery',
    distance: '0.8 km',
    badge: 'Quick Delivery'
  },
  {
    id: 5,
    name: 'Sweet Treats',
    type: 'Desserts & Bakery',
    rating: '4.8',
    time: '15-25 min',
    emoji: '🍰',
    offer: '10% OFF',
    delivery: 'Rs. 80 Delivery',
    distance: '1.8 km',
    badge: 'Recommended'
  },
];

const filters = ['All', 'Fast Food', 'Pizza', 'Chicken', 'Desserts'];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('All');

  const filtered = restaurants.filter(item => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.type.toLowerCase().includes(searchText) ||
      item.offer.toLowerCase().includes(searchText);

    const matchesCategory =
      selected === 'All' ||
      item.type.toLowerCase().includes(selected.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              BITEORA<Text style={styles.dot}>.</Text>
            </Text>
            <Text style={styles.subtitle}>DISCOVER GREAT FOOD</Text>
          </View>

          <View style={styles.locationBadge}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>Islamabad</Text>
          </View>
        </View>

        {/* Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Explore Restaurants</Text>
          <Text style={styles.description}>
            Discover delicious food and restaurants near you.
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            placeholder="Search restaurants or food..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Browse Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map(item => (
            <Pressable
              key={item}
              onPress={() => setSelected(item)}
              style={[
                styles.filter,
                selected === item && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selected === item && styles.activeFilterText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Restaurant Section */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.popularTitle}>Popular Restaurants</Text>
            <Text style={styles.sectionSubtitle}>
              Best places to order from
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.resultCount}>
              {filtered.length} Places
            </Text>
          </View>
        </View>

        {/* Restaurant Cards */}
        {filtered.map(item => (
          <Pressable
            key={item.id}
            onPress={() =>
              router.push({
                pathname: '/restaurant/[id]',
                params: { id: String(item.id) },
              })
            }
            style={({ pressed }) => [
              styles.restaurantCard,
              pressed && styles.cardPressed,
            ]}
          >
            {/* Image Area */}
            <View style={styles.restaurantImage}>
              <Text style={styles.restaurantEmoji}>{item.emoji}</Text>

              <View style={styles.offer}>
                <Text style={styles.offerText}>{item.offer}</Text>
              </View>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            </View>

            {/* Restaurant Details */}
            <View style={styles.restaurantInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.restaurantName}>
                  {item.name}
                </Text>

                <View style={styles.ratingBox}>
                  <Text style={styles.rating}>⭐ {item.rating}</Text>
                </View>
              </View>

              <Text style={styles.restaurantType}>
                {item.type}
              </Text>

              {/* Delivery Information */}
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>🕒</Text>
                  <Text style={styles.metaText}>{item.time}</Text>
                </View>

                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>📍</Text>
                  <Text style={styles.metaText}>{item.distance}</Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.deliveryRow}>
                <Text style={styles.delivery}>
                  🚚 {item.delivery}
                </Text>

                <Text style={styles.viewDetails}>
                  View Details →
                </Text>
              </View>
            </View>
          </Pressable>
        ))}

        {/* Empty Search Result */}
        {filtered.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🍽️</Text>
            <Text style={styles.emptyTitle}>No Restaurants Found</Text>
            <Text style={styles.empty}>
              Try another restaurant name or category.
            </Text>

            <Pressable
              style={styles.resetButton}
              onPress={() => {
                setSearch('');
                setSelected('All');
              }}
            >
              <Text style={styles.resetButtonText}>
                Reset Search
              </Text>
            </Pressable>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F1',
  },

  header: {
    paddingHorizontal: 22,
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

  subtitle: {
    fontSize: 9,
    color: '#999',
    letterSpacing: 2,
    marginTop: 5,
    fontWeight: '700',
  },

  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  locationIcon: {
    fontSize: 13,
  },

  locationText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#444',
    marginLeft: 4,
  },

  headingContainer: {
    marginHorizontal: 22,
    marginTop: 30,
  },

  heading: {
    fontSize: 25,
    fontWeight: '900',
    color: '#222',
  },

  description: {
    fontSize: 13,
    color: '#888',
    marginTop: 7,
  },

  searchBox: {
    marginHorizontal: 20,
    marginTop: 23,
    height: 54,
    backgroundColor: '#FFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#F0EAE3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 10,
  },

  searchIcon: {
    fontSize: 19,
  },

  searchInput: {
    flex: 1,
    color: '#222',
    fontSize: 13,
    fontWeight: '500',
  },

  clearSearch: {
    fontSize: 17,
    color: '#999',
    padding: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#222',
    marginHorizontal: 22,
    marginTop: 27,
    marginBottom: 15,
  },

  filterContainer: {
    paddingRight: 20,
  },

  filter: {
    marginLeft: 20,
    paddingHorizontal: 18,
    paddingVertical: 11,
    backgroundColor: '#FFF',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  activeFilter: {
    backgroundColor: '#F07835',
    borderColor: '#F07835',
  },

  filterText: {
    color: '#555',
    fontWeight: '700',
    fontSize: 12,
  },

  activeFilterText: {
    color: '#FFF',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 22,
    marginTop: 30,
    marginBottom: 16,
  },

  popularTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#222',
  },

  sectionSubtitle: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: '#FFF0E3',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
  },

  resultCount: {
    color: '#F07835',
    fontSize: 11,
    fontWeight: '900',
  },

  restaurantCard: {
    marginHorizontal: 20,
    marginBottom: 18,
    backgroundColor: '#FFF',
    borderRadius: 19,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0EAE3',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  cardPressed: {
    opacity: 0.9,
  },

  restaurantImage: {
    height: 155,
    backgroundColor: '#FFF0E3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  restaurantEmoji: {
    fontSize: 70,
  },

  offer: {
    position: 'absolute',
    left: 12,
    top: 12,
    backgroundColor: '#F07835',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
  },

  offerText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '900',
  },

  badge: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  badgeText: {
    color: '#F07835',
    fontSize: 9,
    fontWeight: '900',
  },

  restaurantInfo: {
    padding: 15,
  },

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  restaurantName: {
    fontSize: 17,
    fontWeight: '900',
    color: '#222',
    flex: 1,
  },

  ratingBox: {
    backgroundColor: '#FFF9E9',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },

  rating: {
    fontSize: 11,
    fontWeight: '900',
    color: '#333',
  },

  restaurantType: {
    color: '#888',
    fontSize: 12,
    marginTop: 5,
  },

  metaRow: {
    flexDirection: 'row',
    gap: 22,
    marginTop: 13,
  },

  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  metaIcon: {
    fontSize: 12,
  },

  metaText: {
    fontSize: 11,
    color: '#777',
    fontWeight: '600',
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#F3EEE8',
    marginTop: 13,
  },

  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  delivery: {
    color: '#F07835',
    fontSize: 11,
    fontWeight: '800',
  },

  viewDetails: {
    color: '#555',
    fontSize: 10,
    fontWeight: '800',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 25,
    marginTop: 55,
  },

  emptyEmoji: {
    fontSize: 55,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#222',
    marginTop: 15,
  },

  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 8,
    fontSize: 12,
  },

  resetButton: {
    backgroundColor: '#F07835',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },

  resetButtonText: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 12,
  },
});
