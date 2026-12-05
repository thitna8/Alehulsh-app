import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>አለሁልሽ</Text>
      <Text style={styles.subtitle}>I am here for you</Text>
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
});
