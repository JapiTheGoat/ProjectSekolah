import React from "react";
import { View, Text } from "react-native";

export default function Index() {
  let nilaiUjian = 85;
  let teksConditional = "";

  if (nilaiUjian >= 80) {
    teksConditional = "Nilai A, Selamat Anda Lulus";
  } else {
    teksConditional = "Maaf anda tidak lulus";
  }

  return (
    <View>
      <Text>Nilai Ujian, {nilaiUjian}</Text>
      <Text>{teksConditional}</Text>
    </View>
  );
}