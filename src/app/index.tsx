
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../cart-context';

const ORANGE = '#F07835';
const CREAM = '#FFF9F1';

const categories = ['All', 'Burgers', 'Pizza', 'Chicken', 'Snacks', 'Drinks', 'Desserts'];

const foods = [
  { id: 1, name: 'Classic Beef Burger', category: 'Burgers', price: 650, emoji: '🍔', rating: '4.8', time: '20 min' },
  { id: 2, name: 'Italian Cheese Pizza', category: 'Pizza', price: 1200, emoji: '🍕', rating: '4.9', time: '30 min' },
  { id: 3, name: 'Crispy Fried Chicken', category: 'Chicken', price: 850, emoji: '🍗', rating: '4.7', time: '25 min' },
  { id: 4, name: 'Fresh Cold Coffee', category: 'Drinks', price: 350, emoji: '🥤', rating: '4.6', time: '10 min' },
  { id: 5, name: 'Double Zinger Burger', category: 'Burgers', price: 780, emoji: '🍔', rating: '4.9', time: '25 min' },
  { id: 6, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 1450, emoji: '🍕', rating: '4.8', time: '35 min' },
  { id: 7, name: 'Spicy Chicken Wings', category: 'Chicken', price: 720, emoji: '🍗', rating: '4.7', time: '20 min' },
  { id: 8, name: 'Loaded French Fries', category: 'Snacks', price: 450, emoji: '🍟', rating: '4.6', time: '15 min' },
  { id: 9, name: 'Chocolate Milkshake', category: 'Drinks', price: 420, emoji: '🥤', rating: '4.8', time: '10 min' },
  { id: 10, name: 'Chocolate Brownie', category: 'Desserts', price: 380, emoji: '🍫', rating: '4.9', time: '12 min' },
];

export default function HomeScreen() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const { addToCart, itemCount } = useCart();
  const insets = useSafeAreaInsets();

  const filteredFoods = foods.filter(food =>
    (category === 'All' || food.category === category) &&
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={CREAM}
        translucent={true}
      />

      {/* Fixed cream area behind the phone status bar */}
      <View
        style={{
          height: insets.top,
          backgroundColor: CREAM,
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: 12 }]}>
          <View>
            <Text style={styles.logo}>
              BITEORA<Text style={styles.logoDot}>.</Text>
            </Text>

            <Text style={styles.location}>DELIVERING TO</Text>
            <Text style={styles.address}>Islamabad, Pakistan 📍</Text>
          </View>

          <Pressable
            style={styles.profile}
            onPress={() => router.push('/login')}
          >
            <Image
              source={require('../../assets/images/biteora-small.png')}
              style={styles.profileLogo}
              resizeMode="contain"
            />
          </Pressable>
        </View>

        {/* Special Offer Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>SPECIAL OFFER</Text>

          <Text style={styles.bannerTitle}>Delicious Food,</Text>
          <Text style={styles.bannerTitle}>Delivered Fast!</Text>

          <Text style={styles.bannerDesc}>
            Get 20% OFF on your first order.
          </Text>

          <Text style={styles.bannerEmoji}>🍔  🍟  🥤</Text>
        </View>

        {/* Search */}
        <Text style={styles.sectionTitle}>
          What are you craving?
        </Text>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            placeholder="Search delicious food..."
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
        <Text style={styles.sectionTitle}>Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map(item => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.category,
                category === item && styles.activeCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.activeCategoryText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Popular Dishes */}
        <View style={styles.foodHeading}>
          <Text style={styles.foodHeadingTitle}>Popular Dishes</Text>

          <Pressable onPress={() => router.push('/explore')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        <View style={styles.foodGrid}>
          {filteredFoods.map(food => (
            <View key={food.id} style={styles.foodCard}>
              <View style={styles.foodImage}>
                <Text style={styles.foodEmoji}>{food.emoji}</Text>
              </View>

              <View style={styles.foodInfo}>
                <Text style={styles.foodName} numberOfLines={2}>
                  {food.name}
                </Text>

                <Text style={styles.rating}>
                  ⭐ {food.rating}  •  {food.time}
                </Text>

                <View style={styles.priceRow}>
                  <Text style={styles.price}>
                    Rs. {food.price}
                  </Text>

                  <Pressable
                    style={styles.addButton}
                    onPress={() => addToCart({
                      id: food.id,
                      name: food.name,
                      price: food.price,
                      emoji: food.emoji,
                    })}
                  >
                    <Text style={styles.addText}>+</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        {filteredFoods.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🍽️</Text>
            <Text style={styles.emptyTitle}>No food found</Text>
            <Text style={styles.empty}>
              Try another search or category.
            </Text>
          </View>
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* Compact Cart Button - appears only after adding food */}
      {itemCount > 0 && (
        <Pressable
          style={[styles.cartBar, { bottom: 88 + insets.bottom }]}
          onPress={() => router.push('/cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          <View style={styles.cartButtonText}>
            <Text style={styles.cartText}>View Cart</Text>
            <Text style={styles.cartCount}>{itemCount} items</Text>
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM,
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 30,
    fontWeight: '900',
    color: '#202020',
    letterSpacing: 1,
  },

  logoDot: {
    color: ORANGE,
  },

  location: {
    fontSize: 10,
    color: '#999',
    fontWeight: 'bold',
    marginTop: 9,
    letterSpacing: 0.5,
  },

  address: {
    fontSize: 15,
    fontWeight: '800',
    color: '#333',
    marginTop: 4,
  },

  profile: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#FFE7D4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileLogo: {
    width: 54,
    height: 54,
    borderRadius: 16,
  },

  banner: {
    marginHorizontal: 20,
    backgroundColor: ORANGE,
    borderRadius: 27,
    padding: 23,
    minHeight: 205,
    overflow: 'hidden',
  },

  bannerSmall: {
    color: '#FFE0C8',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2.5,
    marginBottom: 12,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 0.2,
    marginBottom: 3,
  },

  bannerDesc: {
    color: '#FFF0E4',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },

  bannerEmoji: {
    position: 'absolute',
    right: 17,
    bottom: 19,
    fontSize: 38,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#242424',
    marginHorizontal: 22,
    marginTop: 29,
    marginBottom: 16,
  },

  searchBox: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  searchIcon: {
    fontSize: 23,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },

  clearSearch: {
    color: '#999',
    fontSize: 18,
    padding: 5,
  },

  categoryList: {
    paddingHorizontal: 20,
    paddingBottom: 3,
  },

  category: {
    marginRight: 12,
    minWidth: 88,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },

  activeCategory: {
    backgroundColor: ORANGE,
  },

  categoryText: {
    color: '#555',
    fontWeight: '800',
    fontSize: 14,
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  foodHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 22,
    marginTop: 30,
    marginBottom: 17,
  },

  foodHeadingTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#242424',
  },

  seeAll: {
    color: ORANGE,
    fontWeight: 'bold',
    fontSize: 14,
  },

  foodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  foodCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    marginBottom: 17,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1ECE6',
  },

  foodImage: {
    height: 145,
    backgroundColor: '#FFF0E3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  foodEmoji: {
    fontSize: 72,
  },

  foodInfo: {
    padding: 12,
  },

  foodName: {
    fontSize: 15,
    fontWeight: '900',
    color: '#242424',
    minHeight: 38,
  },

  rating: {
    fontSize: 11,
    fontWeight: '600',
    color: '#777',
    marginTop: 9,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
  },

  price: {
    fontSize: 15,
    fontWeight: '900',
    color: ORANGE,
  },

  addButton: {
    backgroundColor: ORANGE,
    width: 37,
    height: 37,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    lineHeight: 29,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },

  emptyEmoji: {
    fontSize: 42,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },

  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 7,
  },

  bottomSpace: {
    height: 115,
  },

  cartBar: {
    position: 'absolute',
    right: 18,
    minWidth: 142,
    height: 58,
    backgroundColor: '#242424',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    gap: 9,
    elevation: 9,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },

  cartIcon: {
    fontSize: 21,
  },

  cartButtonText: {
    alignItems: 'flex-start',
  },

  cartText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  cartCount: {
    color: '#FFC18F',
    fontWeight: 'bold',
    fontSize: 11,
    marginTop: 2,
  },
});
