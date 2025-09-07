import { FlatList, StyleSheet, Text, View } from "react-native";

const appointments = [
  { id: "1", date: "2025-09-05", time: "10:30 AM", doctor: "Dr. Smith" },
  { id: "2", date: "2025-09-12", time: "2:00 PM", doctor: "Dr. Johnson" },
];

export default function Appointments() {
  return (
    <FlatList
      data={appointments}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.time}>{item.time}</Text>
          <Text style={styles.doctor}>With {item.doctor}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#e8f5e9",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  date: { fontSize: 18, fontWeight: "bold" },
  time: { fontSize: 16, color: "#333" },
  doctor: { fontSize: 14, color: "#666" },
});
