import { router } from "expo-router";
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TOPICS = [
  "Understanding abuse",
  "Safety planning",
  "Your legal rights",
  "Support organizations",
];

export default function Support() {
  function quickExit() {
    router.replace("/");
    Linking.openURL("https://www.google.com");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.exit} onPress={quickExit} accessibilityRole="button">
          <Text style={styles.exitText}>Quick exit</Text>
        </Pressable>
        <Text style={styles.title}>Support</Text>
        <Text style={styles.note}>Free for everyone. No proof needed.</Text>
        {TOPICS.map((topic) => (
          <View key={topic} style={styles.card}>
            <Text style={styles.topic}>{topic}</Text>
            <Text style={styles.note}>Content under review. Not available yet.</Text>
          </View>
        ))}
        <Text style={styles.note}>Quick exit does not erase history, remove this app from recent apps or stop phone monitoring.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC" },
  content: { padding: 20, paddingBottom: 100, gap: 12 },
  exit: { alignSelf: "flex-end", borderWidth: 2, borderColor: "#17365D", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 20 },
  exitText: { color: "#17365D", fontWeight: "bold" },
  title: { fontSize: 26, fontWeight: "bold", color: "#17365D" },
  note: { fontSize: 14, lineHeight: 20, color: "#52627A" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, gap: 4 },
  topic: { fontSize: 18, fontWeight: "bold", color: "#172B4D" },
});
