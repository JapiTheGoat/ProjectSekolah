import React from "react";
import { View, Text } from "react-native";

export default function Variable() {
  let daftarTiket = "";
  for (let i = 1; i <= 8; i++) {
    daftarTiket += `Tiket antrean nomor: ${i}\n`;
  }

  return (
    <View>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        {daftarTiket}
      </Text>
    </View>
  );
}