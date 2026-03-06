import React from "react";
import { StyleSheet, Text, View } from "react-native";

const MapaNoticias: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mapa de Notícias Aqui</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000",
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: "#fff",
    fontSize: 18,
  },
});

export default MapaNoticias;