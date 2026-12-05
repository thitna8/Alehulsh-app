import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  // null = not started, 1 to 5 = counting, 0 = finished
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (seconds === null || seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>አለሁልሽ</Text>
      <Text style={styles.subtitle}>I am here for you</Text>
      {seconds === null && (
        <Pressable style={styles.sosButton} onPress={() => setSeconds(5)} accessibilityRole="button" accessibilityLabel="SOS, ask for help">
          <Text style={styles.sosText}>SOS</Text>
        </Pressable>
      )}

      {seconds !== null && seconds > 0 && (
        <View style={styles.panel}>
          <Text style={styles.count}>{seconds}</Text>
          <Pressable style={styles.action} onPress={() => setSeconds(null)} accessibilityRole="button">
            <Text style={styles.actionText}>Cancel</Text>
          </Pressable>
        </View>
      )}

      {seconds === 0 && (
        <View style={styles.panel}>
          <Text style={styles.warning}>No one has been contacted. Worker dispatch is under development. If you are in danger, call emergency services or someone you trust.</Text>
          <Pressable style={styles.action} onPress={() => router.push("/contacts")} accessibilityRole="button">
            <Text style={styles.actionText}>Open trusted contacts</Text>
          </Pressable>
          <Pressable style={styles.action} onPress={() => setSeconds(null)} accessibilityRole="button">
            <Text style={styles.actionText}>Back</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F7F9FC",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#17365D",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 18,
    color: "#172B4D",
  },
  sosButton: {
    marginTop: 40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#E53935",
    justifyContent: "center",
    alignItems: "center",
  },
  panel: { marginTop: 32, alignSelf: "stretch", paddingHorizontal: 24, gap: 16 },
  count: { fontSize: 72, fontWeight: "bold", color: "#E53935", textAlign: "center" },
  warning: { fontSize: 18, lineHeight: 26, color: "#172B4D", textAlign: "center" },
  action: { backgroundColor: "#17365D", borderRadius: 12, padding: 16, alignItems: "center" },
  actionText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  sosText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
