import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const products = [
  { id: "1", name: "Dog Food", price: "$20", img: "https://placekitten.com/200/200" },
  { id: "2", name: "Leash", price: "$15", img: "https://placekitten.com/201/200" },
  { id: "3", name: "Dog Toy", price: "$10", img: "https://placekitten.com/202/200" },
];

export default function Shop() {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.productImage} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#f1f8ff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 2,
  },
  productImage: { width: 100, height: 100, marginBottom: 10, borderRadius: 12 },
  name: { fontSize: 18, fontWeight: "bold" },
  price: { fontSize: 16, color: "#333", marginBottom: 10 },
  button: {
    backgroundColor: "#ff6f61",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
