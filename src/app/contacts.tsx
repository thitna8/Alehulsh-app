import { useState } from "react";
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Contact = { id: string; name: string; phone: string };

export default function Contacts() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState<Contact[]>([]);

  function addContact() {
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!cleanName || !/^(\+251|0)[79]\d{8}$/.test(cleanPhone)) {
      Alert.alert("Check the details", "Enter a name and an Ethiopian mobile number.");
      return;
    }
    setContacts([...contacts, { id: Date.now().toString(), name: cleanName, phone: cleanPhone }]);
    setName("");
    setPhone("");
  }

  async function call(number: string) {
    try {
      await Linking.openURL(`tel:${number}`);
    } catch {
      Alert.alert("Could not open the dialer", `Please dial ${number} yourself.`);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Trusted contacts</Text>
        <Text style={styles.note}>Under development: contacts are not saved yet.</Text>
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#52627A" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Phone number" placeholderTextColor="#52627A" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <Pressable style={styles.button} onPress={addContact} accessibilityRole="button">
          <Text style={styles.buttonText}>Add contact</Text>
        </Pressable>
        {contacts.length === 0 && <Text style={styles.note}>No contacts yet.</Text>}
        {contacts.map((contact) => (
          <Pressable key={contact.id} style={styles.card} onPress={() => call(contact.phone)} accessibilityRole="button">
            <Text style={styles.name}>{contact.name}</Text>
            <Text style={styles.note}>{contact.phone} · Tap to call</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC" },
  content: { padding: 20, paddingBottom: 100, gap: 12 },
  title: { fontSize: 26, fontWeight: "bold", color: "#17365D" },
  note: { fontSize: 14, color: "#52627A" },
  input: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DCE5F0", borderRadius: 12, padding: 14, fontSize: 16, color: "#172B4D" },
  button: { backgroundColor: "#17365D", borderRadius: 12, padding: 16, alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, gap: 4 },
  name: { fontSize: 18, fontWeight: "bold", color: "#172B4D" },
});
