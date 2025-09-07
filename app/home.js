import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  const modules = [
    { id: 1, name: "Profile", route: "/profile" },
    { id: 2, name: "Pets", route: "/pets" },
    { id: 3, name: "Appointments", route: "/appointments" },
    { id: 4, name: "Shop", route: "/shop" },
    { id: 5, name: "Settings", route: "/settings" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Bhaow 🐾</Text>
      <Text style={styles.subtitle}>Choose a module:</Text>

      <View style={styles.moduleContainer}>
        {modules.map((mod) => (
          <TouchableOpacity
            key={mod.id}
            style={styles.card}
            onPress={() => router.push(mod.route)}
          >
            <Text style={styles.cardText}>{mod.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  moduleContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#ff6f61",
    width: "48%",
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
