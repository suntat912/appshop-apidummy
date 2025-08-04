import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = () => {
    if (username && password) {
      Alert.alert('✅ Đăng ký thành công (mô phỏng)');
      router.replace('/login');
    } else {
      Alert.alert('❌ Lỗi', 'Vui lòng nhập đủ thông tin');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Ký</Text>
      <TextInput style={styles.input} placeholder="Tên đăng nhập" onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Mật khẩu" secureTextEntry onChangeText={setPassword} />
      <Button title="Đăng ký" onPress={handleRegister} />
      <Text style={styles.link} onPress={() => router.push('/login')}>
        Đã có tài khoản? Đăng nhập
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, padding: 10, marginVertical: 10, borderRadius: 5 },
  link: { marginTop: 15, color: 'blue', textAlign: 'center' },
});
