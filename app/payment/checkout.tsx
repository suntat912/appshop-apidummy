import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useCart } from "@/context/cartContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function CheckoutScreen() {
  const { cartItems, clearCart } = useCart();
  const router = useRouter();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleConfirm = () => {
    Alert.alert("Đặt hàng thành công", "Cảm ơn bạn đã mua hàng!", [
      {
        text: "OK",
        onPress: () => {
          clearCart();
          router.back(); // ✅ về lại giỏ hàng để thấy rỗng
        },
      },
    ]);

  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Xác nhận đơn hàng</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.detail}>Số lượng: {item.quantity}</Text>
            <Text style={styles.detail}>Thành tiền: ${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        )}
        style={{ flexGrow: 0 }}
      />

      <Text style={styles.total}>Tổng: ${total.toFixed(2)}</Text>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmText}>Xác nhận đặt hàng</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  detail: {
    fontSize: 14,
    color: "#555",
  },
  total: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
  },
  confirmButton: {
    marginTop: 24,
    backgroundColor: "#28a745",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
