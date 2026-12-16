
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  Pressable, StyleSheet, StatusBar, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../cart-context';

const ORANGE = '#F07835';

export default function CheckoutScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery');

  const insets = useSafeAreaInsets();
  const { items, subtotal, itemCount, clearCart } = useCart();

  const delivery = itemCount > 0 ? 150 : 0;
  const total = subtotal + delivery;

  const handleOrder = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add food before placing an order.');
      router.replace('/');
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      Alert.alert(
        'Missing Details',
        'Please complete your delivery information.'
      );
      return;
    }

    if (phone.trim().length < 10) {
      Alert.alert('Invalid Phone', 'Please enter a valid phone number.');
      return;
    }

    const orderDetails = items
      .map(item => `${item.name} x ${item.quantity}`)
      .join('\n');

    Alert.alert(
      'Order Confirmed! 🎉',
      `Thank you, ${name}!\n\n${orderDetails}\n\nSubtotal: Rs. ${subtotal}\nDelivery: Rs. ${delivery}\nTotal: Rs. ${total}\n\nPayment: ${payment}\n\nDelivery Address:\n${address}\n\nThis is a demo confirmation. Your order has not been sent to a restaurant.`,
      [
        {
          text: 'Continue',
          onPress: () => {
            clearCart();
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F1" />

      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Checkout</Text>
        <Text style={styles.step}>STEP 1/2</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Delivery Details</Text>

        <Text style={styles.subtitle}>
          Where should we deliver your delicious food?
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Full Name *</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Phone Number *</Text>

          <TextInput
            style={styles.input}
            placeholder="03XXXXXXXXX"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={15}
          />

          <Text style={styles.label}>Delivery Address *</Text>

          <TextInput
            style={[styles.input, styles.addressInput]}
            placeholder="House, street, area, city"
            placeholderTextColor="#999"
            multiline
            value={address}
            onChangeText={setAddress}
          />

          <Text style={styles.label}>Delivery Instructions</Text>

          <TextInput
            style={styles.input}
            placeholder="Optional instructions"
            placeholderTextColor="#999"
            value={instructions}
            onChangeText={setInstructions}
          />
        </View>

        {/* Order Items */}
        <Text style={styles.sectionTitle}>Your Order</Text>

        <View style={styles.orderCard}>
          {items.map(item => (
            <View style={styles.orderItem} key={item.id}>
              <Text style={styles.orderEmoji}>{item.emoji}</Text>

              <View style={styles.orderDetails}>
                <Text style={styles.orderName}>{item.name}</Text>
                <Text style={styles.orderQuantity}>
                  Quantity: {item.quantity}
                </Text>
              </View>

              <Text style={styles.orderPrice}>
                Rs. {item.price * item.quantity}
              </Text>
            </View>
          ))}

          {items.length === 0 && (
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          )}
        </View>

        {/* Payment Methods */}
        <Text style={styles.sectionTitle}>Payment Method</Text>

        {[
          {
            title: 'Cash on Delivery',
            icon: '💵',
            desc: 'Pay when your food arrives',
          },
          {
            title: 'Easypaisa',
            icon: '📱',
            desc: 'Pay using Easypaisa',
          },
          {
            title: 'JazzCash',
            icon: '💳',
            desc: 'Pay using JazzCash',
          },
        ].map(item => (
          <Pressable
            key={item.title}
            style={[
              styles.paymentCard,
              payment === item.title && styles.selectedPayment,
            ]}
            onPress={() => setPayment(item.title)}
          >
            <Text style={styles.paymentIcon}>{item.icon}</Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.paymentTitle}>{item.title}</Text>
              <Text style={styles.paymentDesc}>{item.desc}</Text>
            </View>

            <View style={styles.radio}>
              {payment === item.title && (
                <View style={styles.radioInner} />
              )}
            </View>
          </Pressable>
        ))}

        {/* Price Summary */}
        <Text style={styles.sectionTitle}>Order Summary</Text>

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
            <Text style={styles.totalText}>Total Amount</Text>
            <Text style={styles.totalPrice}>Rs. {total}</Text>
          </View>
        </View>

        <View style={styles.note}>
          <Text style={styles.noteText}>
            🔒 Your order information will be handled securely.
          </Text>
        </View>

        <Pressable
          style={[
            styles.orderButton,
            items.length === 0 && styles.disabledButton,
          ]}
          onPress={handleOrder}
        >
          <Text style={styles.orderButtonText}>
            Place Order · Rs. {total} →
          </Text>
        </Pressable>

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
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  back: {
    fontSize: 30,
    color: '#222',
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: '#222',
  },

  step: {
    color: ORANGE,
    fontSize: 11,
    fontWeight: '900',
  },

  heading: {
    fontSize: 25,
    fontWeight: '900',
    color: '#222',
    marginHorizontal: 22,
    marginTop: 15,
  },

  subtitle: {
    color: '#888',
    fontSize: 13,
    marginHorizontal: 22,
    marginTop: 8,
  },

  card: {
    backgroundColor: '#FFF',
    margin: 20,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  label: {
    color: '#333',
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 9,
    marginTop: 15,
  },

  input: {
    backgroundColor: '#FFF9F1',
    borderRadius: 11,
    height: 50,
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#222',
    borderWidth: 1,
    borderColor: '#EEE5DC',
  },

  addressInput: {
    height: 85,
    textAlignVertical: 'top',
    paddingTop: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#222',
    marginHorizontal: 22,
    marginTop: 15,
    marginBottom: 15,
  },

  orderCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0EAE3',
  },

  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3EEE8',
  },

  orderEmoji: {
    fontSize: 27,
    marginRight: 12,
  },

  orderDetails: {
    flex: 1,
  },

  orderName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#222',
  },

  orderQuantity: {
    color: '#888',
    fontSize: 11,
    marginTop: 4,
  },

  orderPrice: {
    color: ORANGE,
    fontSize: 13,
    fontWeight: '900',
  },

  emptyText: {
    color: '#888',
    textAlign: 'center',
    padding: 12,
  },

  paymentCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE5DC',
  },

  selectedPayment: {
    borderColor: ORANGE,
    backgroundColor: '#FFF4EA',
  },

  paymentIcon: {
    fontSize: 27,
    marginRight: 13,
  },

  paymentTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#222',
  },

  paymentDesc: {
    fontSize: 11,
    color: '#888',
    marginTop: 5,
  },

  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: ORANGE,
  },

  summary: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 9,
  },

  summaryText: {
    color: '#888',
    fontSize: 14,
  },

  summaryValue: {
    color: '#333',
    fontWeight: '700',
  },

  line: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 12,
  },

  totalText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#222',
  },

  totalPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: ORANGE,
  },

  note: {
    marginHorizontal: 20,
    marginTop: 15,
    padding: 15,
    backgroundColor: '#FFF0E3',
    borderRadius: 12,
  },

  noteText: {
    color: '#9B572F',
    fontSize: 11,
  },

  orderButton: {
    marginHorizontal: 20,
    marginTop: 22,
    height: 57,
    backgroundColor: ORANGE,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  orderButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '900',
  },
});
