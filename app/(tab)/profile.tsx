import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useUser } from '../../context/userContext';

const ProfileScreen = () => {
  const { user, setUser } = useUser();

  const handleLogout = () => {
    setUser(null);
    router.replace('/(auth)/login');
  };

  if (!user) {
  return (
    <View style={[styles.container, { justifyContent: 'center' }]}>
      <Text style={{ fontSize: 18, color: '#999' }}>Đang tải thông tin người dùng...</Text>
    </View>
  );
}


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <Text style={styles.name}>{user.firstName} {user.lastName}</Text>

      <View style={styles.infoBox}>
        <InfoRow label="Họ" value={user.lastName} />
        <InfoRow label="Tên" value={user.firstName} />
        <InfoRow label="Email" value={user.email} />
        <InfoRow label="Giới tính" value={user.gender} />
        <InfoRow label="Tuổi" value={user.age} />
        <InfoRow label="Ngày sinh" value={user.birthDate} />
        <InfoRow label="Số điện thoại" value={user.phone} />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Đăng xuất</Text>
      </TouchableOpacity>
    </ScrollView>
    
  );
  
};

const InfoRow = ({ label, value }: { label: string; value: string | number }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}:</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 60,
    backgroundColor: '#f4f6f8',
    paddingBottom: 60,
    paddingHorizontal: 20,
  },

  // ép tròn và điều chỉnh bán kính hình tròn , điều chỉnh màu viền
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  // họ và tên 
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
  },
  // viền info 
  infoBox: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1, // độ bóng
    shadowRadius: 4, // độ dài bóng 
    marginBottom: 100,// khoảng cách bên dưới 
  },

  // điều chỉnh mỗi dòng thông tin
  row: {
    flexDirection: 'row', // ép thành hàng ngang
    justifyContent: 'space-between', // dãn albel và value làm hai bên trái và phải
    marginVertical: 6 // khoảng cách cả trên và dưới của các dòng 
  },

  label: {
    fontWeight: '700', // điều chỉnh đồ dày của chũ ( ví dụ ở đây : in đậm và thường )
    color: '#555',
    fontSize: 16, // kích thước chữ
  },
  value: {
    color: '#222',
    fontSize: 16,
  },

  // viền nút logout
  logoutButton: { 
    backgroundColor: '#FF3B30',
    paddingVertical: 12, // chiều dọc
    paddingHorizontal: 30,//chiều cao
    borderRadius: 25,//bán kính
  },
  // phông chữ logout
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
