import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const pets = [
  { id: "1", name: "Bella", type: "Golden Retriever", img: require("../assets/images/goldenretriver.jpg") },
  { id: "2", name: "Charlie", type: "Pug", img: require("../assets/images/pug.jpg") },
  { id: "3", name: "Lucy", type: "German Shepherd", img: require("../assets/images/germanshephard.jpg") },
];

export default function Pets() {
  return (
    <FlatList
      data={pets}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={item.img} style={styles.petImage} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.type}>{item.type}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#fffbf0",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 2,
  },
  petImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold" },
  type: { fontSize: 14, color: "#666" },
});
