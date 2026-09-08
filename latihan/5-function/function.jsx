import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Soal 1: Function & Object Dasar
export const SoalFunctionObject = () => {
  const tambah = (a, b) => a + b;

  const pesertaArr = ["John Doe", "Laki-laki", "Baca Buku", 1992];
  const pesertaObj = {
    nama: pesertaArr[0],
    jenisKelamin: pesertaArr[1],
    hobi: pesertaArr[2],
    tahunLahir: pesertaArr[3]
  };

  const phone = { name: "Galaxy Note 20", brand: "Samsung", year: 2020 };
  const { name, brand } = phone;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Modul 5 - Function & Object</Text>
      <Text>Hasil Tambah (20 + 7): {tambah(20, 7)}</Text>
      <Text>Nama Peserta: {pesertaObj.nama} ({pesertaObj.hobi})</Text>
      <Text>HP: {brand} {name}</Text>
    </View>
  );
};

// Soal 2: Async Promise & Filter Buku
export const SoalPromise = () => {
  const [bukuResult, setBukuResult] = useState('Loading...');

  const filterBooksPromise = (colorful, amountOfPage) => {
    return new Promise((resolve, reject) => {
      const books = [
        { name: "shinchan", totalPage: 50, isColorful: true },
        { name: "Kalkulus", totalPage: 250, isColorful: false },
        { name: "doraemon", totalPage: 40, isColorful: true },
        { name: "algoritma", totalPage: 250, isColorful: false }
      ];
      if (amountOfPage >= 40) {
        resolve(books.filter(x => x.totalPage >= amountOfPage && x.isColorful === colorful));
      } else {
        reject("Maaf buku di bawah 40 halaman tidak tersedia");
      }
    });
  };

  useEffect(() => {
    filterBooksPromise(true, 40)
      .then((res) => setBukuResult(res.map(b => b.name).join(', ')))
      .catch((err) => setBukuResult(err));
  }, []);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Modul 5 & 6 - Promise</Text>
      <Text>Buku Berwarna (&gt;=40 hal): {bukuResult}</Text>
    </View>
  );
};

// Soal 3: OOP Class & Inheritance
class Animal {
  constructor(name) {
    this._name = name;
    this._legs = 4;
    this._cold_blooded = false;
  }
  get name() { return this._name; }
  get legs() { return this._legs; }
  get cold_blooded() { return this._cold_blooded; }
}

class Ape extends Animal {
  constructor(name) {
    super(name);
    this._legs = 2;
  }
  yell() { return "Auooo"; }
}

class Frog extends Animal {
  constructor(name) {
    super(name);
    this._cold_blooded = true;
  }
  jump() { return "hop hop"; }
}

export const SoalClass = () => {
  const sheep = new Animal("Shaun");
  const ape = new Ape("Kera Sakti");
  const frog = new Frog("Buduk");

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Modul 5 & 6 - OOP Class</Text>
      <Text>{sheep.name} - Kaki: {sheep.legs}, Berdarah Dingin: {String(sheep.cold_blooded)}</Text>
      <Text>{ape.name} - Kaki: {ape.legs}, Suara: {ape.yell()}</Text>
      <Text>{frog.name} - Berdarah Dingin: {String(frog.cold_blooded)}, Melompat: {frog.jump()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 15, marginVertical: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 }
});