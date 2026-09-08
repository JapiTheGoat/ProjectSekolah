import React, { useState } from 'react';
import { View, Text, Image, TextInput, Pressable, FlatList, ScrollView, Modal, ActivityIndicator, Button, StyleSheet } from 'react-native';

// Soal Component 1: UserCard Reusable
export const UserCard = ({ name, status, imageUrl }) => (
  <View style={styles.userCard}>
    <Image source={{ uri: imageUrl || 'https://via.placeholder.com/50' }} style={styles.avatar} />
    <View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.status}>{status}</Text>
    </View>
  </View>
);

// Soal Component 2: LoginForm dengan Pressable
export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Component - Login Form</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <Pressable style={({ pressed }) => [styles.button, { opacity: pressed ? 0.6 : 1 }]}>
        <Text style={styles.btnText}>Login</Text>
      </Pressable>
    </View>
  );
};

// Soal Component 3: FlatList Produk
export const ProductList = () => {
  const products = Array.from({ length: 5 }, (_, i) => ({ id: String(i + 1), name: `Produk ${i + 1}` }));

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Component - FlatList Produk</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.listItem}>• {item.name}</Text>}
      />
    </View>
  );
};

// Soal Component 4 & 6: ScrollView & ActivityIndicator Modal
export const ScrollAndModal = () => {
  const [loading, setLoading] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Component - Scroll & Modal Loading</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
        {['Kategori 1', 'Kategori 2', 'Kategori 3', 'Kategori 4'].map((cat, idx) => (
          <View key={idx} style={styles.badge}><Text style={{ color: 'white' }}>{cat}</Text></View>
        ))}
      </ScrollView>
      <Button title="Simulasi Loading Modal" onPress={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
      }} />
      <Modal transparent visible={loading}>
        <View style={styles.modalBg}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 15, marginVertical: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  userCard: { flexDirection: 'row', padding: 10, borderWidth: 1, borderRadius: 8, alignItems: 'center', marginBottom: 5 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  name: { fontWeight: 'bold' },
  status: { color: 'gray' },
  input: { borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 5 },
  button: { backgroundColor: 'blue', padding: 10, borderRadius: 5, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold' },
  listItem: { paddingVertical: 4 },
  badge: { backgroundColor: '#2196F3', padding: 8, borderRadius: 15, marginRight: 8 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }
});