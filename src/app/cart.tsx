
import React from 'react';
import {
  View, Text, ScrollView, Pressable,
  StyleSheet, StatusBar
} from 'react-native';
import { router } from 'expo-router';
import { useCart } from '../cart-context';

export default function CartScreen() {
  const { items, updateQuantity, itemCount, subtotal } = useCart();

  const delivery = itemCount > 0 ? 150 : 0;
  const total = subtotal + delivery;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>My Cart</Text>
        <Text style={styles.itemCount}>{itemCount} Items</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Your Delicious Choices</Text>
        <Text style={styles.subtitle}>
          Review your order before checkout.
        </Text>

        {items.map(item => (
          <View style={styles.card} key={item.id}>
            <View style={styles.foodImage}>
              <Text style={{ fontSize: 43 }}>{item.emoji}</Text>
            </View>

            <View style={styles.details}>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.price}>Rs. {item.price}</Text>

              <View style={styles.quantityRow}>
                <Pressable
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, -1)}
                >
                  <Text style={styles.quantityText}>−</Text>
                </Pressable>

                <Text style={styles.quantity}>{item.quantity}</Text>

                <Pressable
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, 1)}
                >
                  <Text style={styles.quantityText}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        {items.length === 0 && (
          <View style={styles.empty}>
            <Text style={{ fontSize: 65 }}>🛒</Text>
            <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
            <Text style={styles.subtitle}>
              Add some delicious food!
            </Text>
            <Pressable
              style={styles.shopButton}
              onPress={() => router.replace('/')}
            >
              <Text style={styles.checkoutText}>Explore Food</Text>
            </Pressable>
          </View>
        )}

        {items.length > 0 && (
          <>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Subtotal</Text>
                <Text style={styles.summaryValue}>Rs. {subtotal}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Delivery Fee</Text>
                <Text style={styles.summaryValue}>Rs. {delivery}</Text>
              </View>

              <View style={styles.line} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalText}>Total</Text>
                <Text style={styles.totalPrice}>Rs. {total}</Text>
              </View>
            </View>

            <Pressable
              style={styles.checkoutButton}
              onPress={() => router.push('/checkout')}
            >
              <Text style={styles.checkoutText}>
                Proceed to Checkout →
              </Text>
            </Pressable>
          </>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F1' },
  header: {
    paddingTop: 55, paddingHorizontal: 22, paddingBottom: 20,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: { fontSize: 30, color: '#222' },
  headerTitle: { fontSize: 21, fontWeight: '900', color: '#222' },
  itemCount: { color: '#F07835', fontWeight: 'bold' },
  heading: {
    fontSize: 23, fontWeight: '900', color: '#222',
    marginHorizontal: 22, marginTop: 20,
  },
  subtitle: { color: '#888', fontSize: 13, marginHorizontal: 22, marginTop: 7 },
  card: {
    flexDirection: 'row', backgroundColor: '#FFF',
    marginHorizontal: 20, marginTop: 20, padding: 13,
    borderRadius: 18, borderWidth: 1, borderColor: '#F0EAE3',
  },
  foodImage: {
    width: 95, height: 105, backgroundColor: '#FFF0E3',
    borderRadius: 14, justifyContent: 'center', alignItems: 'center',
  },
  details: { flex: 1, marginLeft: 13, justifyContent: 'center' },
  foodName: { fontSize: 14, fontWeight: '800', color: '#222' },
  price: { color: '#F07835', fontWeight: '900', marginTop: 8 },
  quantityRow: {
    flexDirection: 'row', alignItems: 'center', marginTop: 12,
  },
  quantityButton: {
    width: 29, height: 29, backgroundColor: '#FFF0E3',
    borderRadius: 9, alignItems: 'center', justifyContent: 'center',
  },
  quantityText: { color: '#F07835', fontSize: 21, fontWeight: 'bold' },
  quantity: { marginHorizontal: 15, fontWeight: '900' },
  summaryTitle: {
    fontSize: 20, fontWeight: '900', color: '#222',
    marginHorizontal: 22, marginTop: 30, marginBottom: 15,
  },
  summary: {
    backgroundColor: '#FFF', marginHorizontal: 20,
    borderRadius: 18, padding: 20,
  },
  summaryRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginVertical: 9,
  },
  summaryText: { color: '#888', fontSize: 14 },
  summaryValue: { color: '#333', fontWeight: '700' },
  line: { height: 1, backgroundColor: '#EEE', marginVertical: 12 },
  totalText: { fontSize: 17, fontWeight: '900', color: '#222' },
  totalPrice: { fontSize: 18, fontWeight: '900', color: '#F07835' },
  checkoutButton: {
    marginHorizontal: 20, marginTop: 22, height: 57,
    backgroundColor: '#F07835', borderRadius: 15,
    justifyContent: 'center', alignItems: 'center',
  },
  checkoutText: { color: '#FFF', fontSize: 15, fontWeight: '900' },
  empty: { alignItems: 'center', marginTop: 100 },
  emptyTitle: { fontSize: 22, fontWeight: '900', marginTop: 20 },
  shopButton: {
    backgroundColor: '#F07835', padding: 16,
    borderRadius: 12, marginTop: 20,
  },
});
