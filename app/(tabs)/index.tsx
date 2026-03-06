import { ScrollView, StatusBar, StyleSheet, Text } from "react-native";
import MapaNoticias from "../../components/MapaNoticias"; // caminho relativo correto

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Globo de Notícias</Text>
      <MapaNoticias />
      {/* Aqui você pode adicionar mais componentes ou notícias */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});