// app/login.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router'; // 👉 dùng để điều hướng
import { useUser } from '../../context/userContext';
export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { setUser } = useUser();

  const handleLogin = async () => {
    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // API lấy đầy đủ user info
        const userDetailRes = await fetch(`https://dummyjson.com/users/${data.id}`);
        const userDetails = await userDetailRes.json();

        setUser(userDetails); // lưu user đầy đủ vào context
        router.replace('/(tab)/home');
      } else {
        Alert.alert('Lỗi', data.message || 'Thông tin không chính xác');
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể kết nối đến máy chủ');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Nhập</Text>
      <TextInput style={styles.input} placeholder="Tên đăng nhập" onChangeText={setUsername} />
      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        secureTextEntry
        onChangeText={setPassword}
      />
      <Button title="Đăng nhập" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
});
