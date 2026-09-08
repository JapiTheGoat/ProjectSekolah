import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export const LatihanKondisiAll = () => {
  // Variabel Dummy untuk Soal Kondisi
  const nilaiUjian = 80;
  const suhuUdara = 38;
  const isLoggedIn = true;
  const namaUser = "Budi";
  const totalBelanja = 350000;
  const jamSekarang = 14;
  const isDarkMode = false;
  const password = "pass";
  const jenisKendaraan = "Mobil";
  const stokBarang = 5;
  const usiaPenonton = 15;

  return (
    <ScrollView style={[styles.container, isDarkMode ? styles.bgDark : styles.bgLight]}>
      <Text style={[styles.mainTitle, isDarkMode ? styles.textWhite : styles.textBlack]}>
        Jawaban Project Kasus Kondisi
      </Text>

      {/* Soal 1 */}
      <View style={styles.card}>
        <Text style={styles.title}>1. Cek Kelulusan</Text>
        <Text style={{ color: nilaiUjian >= 75 ? 'green' : 'red', fontWeight: 'bold' }}>
          {nilaiUjian >= 75 ? "Selamat, Anda Lulus!" : "Maaf, Anda Belum Lulus."}
        </Text>
      </View>

      {/* Soal 2 */}
      <View style={styles.card}>
        <Text style={styles.title}>2. Cuaca Panas</Text>
        {suhuUdara > 35 && (
          <Text style={{ backgroundColor: 'orange', padding: 5 }}>Peringatan: Cuaca Sangat Panas Hari Ini!</Text>
        )}
      </View>

      {/* Soal 3 */}
      <View style={styles.card}>
        <Text style={styles.title}>3. Status Login</Text>
        <Text>{isLoggedIn ? `Halo, ${namaUser}!` : "Silakan Login Terlebih Dahulu"}</Text>
      </View>

      {/* Soal 4 */}
      <View style={styles.card}>
        <Text style={styles.title}>4. Diskon Belanja</Text>
        <Text style={{ 
          color: totalBelanja >= 500000 ? 'purple' : totalBelanja >= 200000 ? 'blue' : 'gray' 
        }}>
          {totalBelanja >= 500000 ? "Anda Mendapat Diskon 20%!" : 
           totalBelanja >= 200000 ? "Anda Mendapat Diskon 10%!" : 
           "Belanja lebih banyak untuk dapat diskon!"}
        </Text>
      </View>

      {/* Soal 5 */}
      <View style={styles.card}>
        <Text style={styles.title}>5. Status Toko</Text>
        <Text>{jamSekarang >= 8 && jamSekarang <= 17 ? "Toko Buka" : "Toko Tutup"}</Text>
      </View>

      {/* Soal 6 */}
      <View style={styles.card}>
        <Text style={styles.title}>6. Mode Layar</Text>
        <Text>Tema saat ini: {isDarkMode ? "Dark Mode" : "Light Mode"}</Text>
      </View>

      {/* Soal 7 */}
      <View style={styles.card}>
        <Text style={styles.title}>7. Validasi Password</Text>
        {password.length < 6 && <Text style={{ color: 'red' }}>Password terlalu pendek (minimal 6 karakter)</Text>}
      </View>

      {/* Soal 8 */}
      <View style={styles.card}>
        <Text style={styles.title}>8. Tarif Parkir</Text>
        <Text>{jenisKendaraan === "Mobil" ? "Tarif Parkir: Rp 5.000/jam" : "Tarif Parkir: Rp 2.000 / jam"}</Text>
      </View>

      {/* Soal 9 */}
      <View style={styles.card}>
        <Text style={styles.title}>9. Stok Barang</Text>
        <Text style={{
          color: stokBarang > 10 ? 'green' : stokBarang >= 1 ? 'orange' : 'red'
        }}>
          {stokBarang > 10 ? "Stok Tersedia" : stokBarang >= 1 ? "Stok Terbatas! Segera Beli" : "Stok Habis"}
        </Text>
      </View>

      {/* Soal 10 */}
      <View style={styles.card}>
        <Text style={styles.title}>10. Kategori Film</Text>
        <Text style={styles.badge}>
          {usiaPenonton <= 13 ? "Kategori: Semua Umur (SU)" : 
           usiaPenonton <= 17 ? "Kategori: Remaja (R)" : "Kategori: Dewasa (D)"}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  bgLight: { backgroundColor: '#FFFFFF' },
  bgDark: { backgroundColor: '#121212' },
  textBlack: { color: '#000000' },
  textWhite: { color: '#FFFFFF' },
  mainTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  card: { padding: 10, marginVertical: 5, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#f9f9f9' },
  title: { fontWeight: 'bold', marginBottom: 5 },
  badge: { backgroundColor: '#007BFF', color: 'white', padding: 5, borderRadius: 5, alignSelf: 'flex-start' }
});