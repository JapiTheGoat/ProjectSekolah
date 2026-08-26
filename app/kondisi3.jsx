import React from "react";
import { View, Text } from "react-native";

export default function Index() {
  let isLoggedIn = true;
  let namaUser = ""; 

  let teksConditional = isLoggedIn === true && namaUser
    ? `Halo, ${namaUser}!` 
    : "Silahkan Login Terlebih Dahulu";

  return (
    <View>
      <Text>{teksConditional}</Text>
    </View>
  );
}