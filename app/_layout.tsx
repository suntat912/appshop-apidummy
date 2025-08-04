import { Slot } from 'expo-router';
import { UserProvider } from '../context/userContext';
import { CartProvider } from '../context/cartContext'; // Thêm CartProvider

export default function RootLayout() {
  return (
    <UserProvider>
      <CartProvider>
        <Slot/>
        </CartProvider>
    </UserProvider>
  );
}