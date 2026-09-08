import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Soal 1: Dasar Array & Filter
export const Soal1Array = () => {
  const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const ganjil = angka.filter((n) => n % 2 !== 0);
  const genap = angka.filter((n) => n % 2 === 0);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Modul 4 - Filter Ganjil/Genap</Text>
      <Text>Ganjil: {ganjil.join(', ')}</Text>
      <Text>Genap: {genap.join(', ')}</Text>
    </View>
  );
};

// Soal 2: Manipulasi Array (Push, Pop, Slice, Splice, Split/Join)
export const Soal2ManipulasiArray = () => {
  let antrean = [];
  antrean.push("Andi", "Budi", "Siti");
  antrean.pop();

  let transaksi = [1000, 2500, 3200, 4100, 5000];
  let sampel = transaksi.slice(1, 4);

  let menu = ["Burger", "Pizza", "Hotdog", "Pasta"];
  menu.splice(2, 1, "Spaghetti", "Salad");

  let judul = "belajar pemrograman perangkat bergerak smk";
  let slug = judul.split(" ").join("-");

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Modul 4 - Manipulasi Array</Text>
      <Text>Antrean Sisa: {antrean.join(', ')}</Text>
      <Text>Sampel Transaksi: {sampel.join(', ')}</Text>
      <Text>Menu Baru: {menu.join(', ')}</Text>
      <Text>Slug Title: {slug}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 15, marginVertical: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 }
});