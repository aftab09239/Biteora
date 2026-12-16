import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useCart } from '../../cart-context';

const restaurants = [
  {
    id: '1',
    name: 'Burger House',
    type: 'Burgers & Fast Food',
    rating: '4.8',
    time: '20-30 min',
    emoji: '🍔',
    offer: '20% OFF',
    delivery: 'Free Delivery',
    distance: '1.2 km',
    badge: 'Popular',
    description: 'Juicy burgers, crispy fries and freshly prepared fast food.',
    menu: [
      { id: 'burger-1', name: 'Classic Beef Burger', description: 'Beef patty, fresh lettuce and house sauce.', price: 650, emoji: '🍔' },
      { id: 'burger-2', name: 'Double Zinger Burger', description: 'Crispy chicken with a spicy mayo sauce.', price: 780, emoji: '🍔' },
      { id: 'burger-3', name: 'Loaded French Fries', description: 'Golden fries topped with cheese and sauce.', price: 450, emoji: '🍟' },
    ],
  },
  {
    id: '2',
    name: 'Pizza Palace',
    type: 'Pizza & Italian',
    rating: '4.9',
    time: '25-35 min',
    emoji: '🍕',
    offer: 'Free Delivery',
    delivery: 'Free Delivery',
    distance: '2.0 km',
    badge: 'Top Rated',
    description: 'Freshly baked pizzas with delicious toppings and melted cheese.',
    menu: [
      { id: 'pizza-1', name: 'Italian Cheese Pizza', description: 'Classic pizza loaded with mozzarella cheese.', price: 1200, emoji: '🍕' },
      { id: 'pizza-2', name: 'BBQ Chicken Pizza', description: 'Chicken, BBQ sauce, onions and cheese.', price: 1450, emoji: '🍕' },
      { id: 'pizza-3', name: 'Veggie Pizza', description: 'A mix of fresh vegetables and cheese.', price: 1100, emoji: '🥗' },
    ],
  },
  {
    id: '3',
    name: 'Chicken Corner',
    type: 'Fried Chicken',
    rating: '4.7',
    time: '20-25 min',
    emoji: '🍗',
    offer: '15% OFF',
    delivery: 'Rs. 100 Delivery',
    distance: '1.5 km',
    badge: 'Best Seller',
    description: 'Crispy, flavourful chicken meals made fresh to order.',
    menu: [
      { id: 'chicken-1', name: 'Crispy Fried Chicken', description: 'Golden crispy chicken pieces.', price: 850, emoji: '🍗' },
      { id: 'chicken-2', name: 'Spicy Chicken Wings', description: 'Spicy wings with a delicious dip.', price: 720, emoji: '🍗' },
      { id: 'chicken-3', name: 'Chicken Strips', description: 'Tender chicken strips with sauce.', price: 690, emoji: '🍗' },
    ],
  },
  {
    id: '4',
    name: 'Coffee Cafe',
    type: 'Coffee & Desserts',
    rating: '4.6',
    time: '10-20 min',
    emoji: '☕',
    offer: 'Buy 1 Get 1',
    delivery: 'Free Delivery',
    distance: '0.8 km',
    badge: 'Quick Delivery',
    description: 'Coffee, cold drinks and sweet treats for every mood.',
    menu: [
      { id: 'coffee-1', name: 'Fresh Cold Coffee', description: 'Chilled coffee blended until smooth.', price: 350, emoji: '☕' },
      { id: 'coffee-2', name: 'Chocolate Milkshake', description: 'Creamy chocolate milkshake.', price: 420, emoji: '🥤' },
      { id: 'coffee-3', name: 'Iced Latte', description: 'Espresso with chilled milk.', price: 390, emoji: '🧋' },
    ],
  },
  {
    id: '5',
    name: 'Sweet Treats',
    type: 'Desserts & Bakery',
    rating: '4.8',
    time: '15-25 min',
    emoji: '🍰',
    offer: '10% OFF',
    delivery: 'Rs. 80 Delivery',
    distance: '1.8 km',
    badge: 'Recommended',
    description: 'A lovely selection of cakes, brownies and bakery favourites.',
    menu: [
      { id: 'sweet-1', name: 'Chocolate Brownie', description: 'Rich chocolate brownie.', price: 380, emoji: '🍫' },
      { id: 'sweet-2', name: 'Chocolate Cake', description: 'Soft chocolate cake with creamy frosting.', price: 520, emoji: '🍰' },
      { id: 'sweet-3', name: 'Vanilla Cupcake', description: 'Light vanilla cupcake with frosting.', price: 250, emoji: '🧁' },
    ],
  },
];

export default function RestaurantDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, itemCount } = useCart();
  const restaurant = restaurants.find((item) => item.id === String(id));

  if (!restaurant) {
    return (
      <View style={styles.notFound}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />
        <Text style={styles.notFoundEmoji}>🍽️</Text>
        <Text style={styles.notFoundTitle}>Restaurant Not Found</Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.heroEmoji}>{restaurant.emoji}</Text>
          <View style={styles.offerPill}>
            <Text style={styles.offerText}>{restaurant.offer}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={styles.titleArea}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <Text style={styles.type}>{restaurant.type}</Text>
            </View>
            <View style={styles.ratingBox}>
              <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
            </View>
          </View>

          <Text style={styles.description}>{restaurant.description}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.infoIcon}>🕒</Text>
              <Text style={styles.infoValue}>{restaurant.time}</Text>
              <Text style={styles.infoLabel}>Delivery time</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoIcon}>📍</Text>
              <Text style={styles.infoValue}>{restaurant.distance}</Text>
              <Text style={styles.infoLabel}>Distance</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoIcon}>🚚</Text>
              <Text style={styles.infoValue}>{restaurant.delivery}</Text>
              <Text style={styles.infoLabel}>Delivery</Text>
            </View>
          </View>

          <View style={styles.menuHeader}>
            <View>
              <Text style={styles.menuTitle}>Our Menu</Text>
              <Text style={styles.menuSubtitle}>Choose something delicious</Text>
            </View>
            <Text style={styles.menuCount}>{restaurant.menu.length} Items</Text>
          </View>

          {restaurant.menu.map((food) => (
            <View key={food.id} style={styles.foodCard}>
              <View style={styles.foodEmojiBox}>
                <Text style={styles.foodEmoji}>{food.emoji}</Text>
              </View>
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodDescription}>{food.description}</Text>
                <Text style={styles.price}>Rs. {food.price}</Text>
              </View>
              <Pressable
                style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
                onPress={() =>
                  addToCart({
                    id: food.id,
                    name: food.name,
                    price: food.price,
                    emoji: food.emoji,
                  })
                }
              >
                <Text style={styles.addButtonText}>+ Add</Text>
              </Pressable>
            </View>
          ))}

          <View style={{ height: 35 }} />
        </View>
      </ScrollView>

      {itemCount > 0 && (
        <Pressable style={styles.cartBar} onPress={() => router.push('/cart')}>
          <Text style={styles.cartBarText}>View Cart · {itemCount} items</Text>
          <Text style={styles.cartArrow}>→</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F1' },
  hero: {
    height: 235,
    backgroundColor: '#FFF0E3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 52,
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  backText: { fontSize: 34, lineHeight: 38, color: '#222', marginTop: -4 },
  heroEmoji: { fontSize: 100 },
  offerPill: {
    position: 'absolute',
    right: 20,
    bottom: 18,
    backgroundColor: '#F07835',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
  },
  offerText: { color: '#FFF', fontSize: 11, fontWeight: '900' },
  content: { paddingHorizontal: 20, paddingTop: 22 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleArea: { flex: 1, paddingRight: 10 },
  name: { color: '#222', fontSize: 24, fontWeight: '900' },
  type: { color: '#888', fontSize: 12, marginTop: 5 },
  ratingBox: { backgroundColor: '#FFF0D8', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  rating: { color: '#333', fontSize: 12, fontWeight: '900' },
  description: { color: '#777', fontSize: 13, lineHeight: 20, marginTop: 15 },
  infoRow: { flexDirection: 'row', gap: 9, marginTop: 22 },
  infoBox: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },
  infoIcon: { fontSize: 18 },
  infoValue: { color: '#333', fontSize: 10, fontWeight: '800', marginTop: 7, textAlign: 'center' },
  infoLabel: { color: '#999', fontSize: 9, marginTop: 4 },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 15,
  },
  menuTitle: { color: '#222', fontSize: 21, fontWeight: '900' },
  menuSubtitle: { color: '#999', fontSize: 11, marginTop: 4 },
  menuCount: { color: '#F07835', fontSize: 11, fontWeight: '900' },
  foodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },
  foodEmojiBox: {
    width: 68,
    height: 68,
    borderRadius: 13,
    backgroundColor: '#FFF0E3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  foodEmoji: { fontSize: 35 },
  foodInfo: { flex: 1, paddingHorizontal: 11 },
  foodName: { color: '#222', fontSize: 13, fontWeight: '900' },
  foodDescription: { color: '#999', fontSize: 10, lineHeight: 15, marginTop: 4 },
  price: { color: '#F07835', fontSize: 12, fontWeight: '900', marginTop: 7 },
  addButton: {
    backgroundColor: '#F07835',
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 9,
  },
  addButtonText: { color: '#FFF', fontSize: 11, fontWeight: '900' },
  pressed: { opacity: 0.75 },
  cartBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 18,
    backgroundColor: '#F07835',
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 5,
  },
  cartBarText: { color: '#FFF', fontSize: 13, fontWeight: '900' },
  cartArrow: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  notFound: { flex: 1, backgroundColor: '#FFF9F1', alignItems: 'center', justifyContent: 'center' },
  notFoundEmoji: { fontSize: 55 },
  notFoundTitle: { color: '#222', fontSize: 20, fontWeight: '900', marginVertical: 18 },
  primaryButton: { backgroundColor: '#F07835', paddingHorizontal: 25, paddingVertical: 13, borderRadius: 12 },
  primaryButtonText: { color: '#FFF', fontWeight: '900' },
});
