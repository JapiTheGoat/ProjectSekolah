import React from "react";
import { View, Text } from "react-native";

export default function Variable() {
  let countdown = ""; 
  let text = "Pesawat akan lepas landas!";

  for (let i = 5; i >= 1; i--) {
    countdown += `${i}\n`; 
  }

  return (
    <View>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        {countdown}
        {text}
      </Text>
    </View>
  );
}