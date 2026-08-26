import React from "react";
import { View, Text } from "react-native";

export default function Index() {
  let suhuCuaca = 34;
  let teksConditional = suhuCuaca >= 35
    ? "Suhu sedang Panas hariini !!"
    : "Suhu Sedang Dingin hari ini !";


  return (
    <View>
      <Text>Suhu Cuaca Hari Ini, {suhuCuaca} derajat!</Text>
      <Text>{teksConditional}</Text>
    </View>
  );
}