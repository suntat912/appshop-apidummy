import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useCart   } from "@/context/cartContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {useRouter} from "expo-router"
export default function CartScreen() {

  const { cartItems,addToCart, removeFromCart , clearCart ,updateQuantity } = useCart();
  const router = useRouter(); // import từ expo-router
  // Tính tổng tiền
  // const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  
    const handleCheckout = () => {
      router.push("/payment/checkout");
  };

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Chưa có sản phẩm nào trong giỏ hàng</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={cartItems}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          
          <View style={styles.item}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <Text style={styles.name}>{item.title}</Text>
            <Text style={styles.price}>Giá: ${item.price}</Text>
            <View style={styles.quantityControl}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.quantityNumber}>{item.quantity}</Text>

              <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.quantityRow}>
              <Text style={styles.quantityText}>Số lượng: {item.quantity}</Text>
              <Text style={styles.totalItemPrice}>
                Tổng: ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>

            {/* Nút xóa sản phẩm */}
            <TouchableOpacity
              onPress={() =>
                Alert.alert("Xóa sản phẩm", "Bạn chắc chắn muốn xóa?", [
                  { text: "Hủy" },
                  { text: "Xóa", onPress: () => removeFromCart(item.id) },
                ])
              }
              style={styles.deleteButton}
            >
              <Ionicons name="trash" size={20} color="white" />
            </TouchableOpacity>
          </View>
        )}

      />
      <View style={styles.checkoutContainer}>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Mua hàng</Text>
        </TouchableOpacity>
      </View>


      {/* Tổng tiền */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Tổng: ${total.toFixed(2)}</Text>
      </View>


    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  item: {
    flex: 1,
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    elevation: 3,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 6,
  },
  name: {
    marginTop: 8,
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },
  price: {
    marginTop: 4,
    color: "green",
    fontWeight: "bold",
  },

  deleteButton: {
  backgroundColor: 'red',
  padding: 8,
  borderRadius: 6,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 8,
},

  totalContainer: {
    marginTop: 16,
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  checkoutContainer: {
  padding: 16,
  borderTopWidth: 1,
  borderColor: '#ccc',
  backgroundColor: '#f9f9f9',
},

checkoutButton: {
  backgroundColor: '#28a745',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
},

checkoutText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},
quantityRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  width: "100%",
  marginTop: 6,
  paddingHorizontal: 4,
},

quantityText: {
  fontSize: 14,
  color: "#555",
},

totalItemPrice: {
  fontSize: 14,
  fontWeight: "bold",
  color: "#333",
},
quantityControl: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 8,
},

qtyBtn: {
  width: 32,
  height: 32,
  borderRadius: 16,
  backgroundColor: '#ddd',
  justifyContent: 'center',
  alignItems: 'center',
  marginHorizontal: 8,
},

qtyText: {
  fontSize: 18,
  fontWeight: 'bold',
},

quantityNumber: {
  fontSize: 16,
  fontWeight: 'bold',
},


});