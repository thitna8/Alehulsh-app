import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  function handleSos() {
    Alert.alert(
      "SOS is under development",
      "No one has been contacted and no help is coming from this app. If you are in danger, call emergency services or someone you trust."
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>አለሁልሽ</Text>
      <Text style={styles.subtitle}>I am here for you</Text>
      <Pressable
        style={styles.sosButton}
        onPress={handleSos}
        accessibilityRole="button"
        accessibilityLabel="SOS, ask for help"
      >
        <Text style={styles.sosText}>SOS</Text>
      </Pressable>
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
  sosText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
