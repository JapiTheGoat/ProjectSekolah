import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export const LatihanLoopingAll = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let output = [];
    const print = (title, msg) => output.push({ title, msg });

    // Soal 1: Bioskop
    let bioskop = [];
    for (let i = 1; i <= 8; i++) bioskop.push(`Tiket antrean nomor: ${i}`);
    print("1. Antrean Bioskop", bioskop.join('\n'));

    // Soal 2: Roket
    let roket = [];
    for (let i = 5; i >= 1; i--) roket.push(i);
    roket.push("Roket Meluncur!");
    print("2. Peluncuran Roket", roket.join('\n'));

    // Soal 3: Poin Kasir
    let totalPoin = 0;
    let kasir = [];
    for (let deret = 5; deret > 0; deret--) {
      totalPoin += deret;
      kasir.push(`Sisa kupon: ${deret} | Total Poin: ${totalPoin}`);
    }
    print("3. Poin Kasir", kasir.join('\n'));

    // Soal 4: Meja VIP
    let vip = [];
    for (let deret = 2; deret < 10; deret += 2) vip.push(`Meja VIP Nomor: ${deret}`);
    print("4. Meja VIP (Genap)", vip.join('\n'));

    // Soal 5: Peringatan Sensor
    let sensor = [];
    for (let i = 0; i <= 6; i++) {
      if (i === 3) sensor.push("Peringatan: Suhu Mesin Stabil!");
      else sensor.push(`Iterasi normal: ${i}`);
    }
    print("5. Sensor Suhu", sensor.join('\n'));

    // Soal 6: Antrean Bank
    let flag = 1;
    let bank = [];
    while (flag < 10) {
      bank.push(`Memanggil nasabah antrean ke-${flag}`);
      flag++;
    }
    print("6. Antrean Bank", bank.join('\n'));

    // Soal 7: Celengan
    let deretTabungan = 4;
    let jumlahTabungan = 0;
    let tabungan = [];
    while (deretTabungan > 0) {
      jumlahTabungan += deretTabungan;
      tabungan.push(`Deret: ${deretTabungan} | Total Tabungan: ${jumlahTabungan}`);
      deretTabungan--;
    }
    print("7. Celengan Tabungan", tabungan.join('\n'));

    // Soal 8: Parkir
    let p = 0;
    let parkir = [];
    while (p < 5) {
      if (p === 3) parkir.push("Awas Halangan Dekat!");
      else parkir.push(`Jarak aman: ${p}`);
      p++;
    }
    print("8. Sensor Parkir", parkir.join('\n'));

    // Soal 9: Infinite Loop Bug
    print("9. Bug Infinite Loop", "Penyebab: Variabel flag tidak ditambahkan (flag++) di dalam perulangan while, sehingga (flag < 10) selalu bernilai true selamanya.");

    // Soal 10: Undian Genap Ganjil
    let undian = [];
    for (let i = 1; i <= 10; i++) {
      if (i % 2 === 0) undian.push(`${i} - Kupon Genap`);
      else undian.push(`${i} - Kupon Ganjil`);
    }
    print("10. Undian Kupon", undian.join('\n'));

    setLogs(output);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.mainTitle}>Jawaban Project Kasus Looping</Text>
      {logs.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.codeText}>{item.msg}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  mainTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  card: { padding: 10, marginVertical: 5, borderWidth: 1, borderColor: '#4CAF50', borderRadius: 8, backgroundColor: '#E8F5E9' },
  title: { fontWeight: 'bold', color: '#2E7D32', marginBottom: 5 },
  codeText: { fontFamily: 'monospace', fontSize: 12, color: '#333' }
});