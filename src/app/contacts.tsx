import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Contact = { id: string; name: string; phone: string };

const STORAGE_KEY = "trusted-contacts";
const MAX_CONTACTS = 5;

export default function Contacts() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const saved = await SecureStore.getItemAsync(STORAGE_KEY);
        if (saved) setContacts(JSON.parse(saved));
        setReady(true);
      } catch {
        Alert.alert("Could not load contacts", "Close the app and open it again.");
      }
    }
    load();
  }, []);

  async function save(next: Contact[]) {
    try {
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(next));
      setContacts(next);
      return true;
    } catch {
      Alert.alert("Could not save", "Your change was not saved. Please try again.");
      return false;
    }
  }

  async function addContact() {
    if (!ready) return;
    if (contacts.length >= MAX_CONTACTS) {
      Alert.alert("List is full", `You can add up to ${MAX_CONTACTS} contacts.`);
      return;
    }
    const cleanName = name.trim().slice(0, 40);
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!cleanName || !/^(\+251|0)[79]\d{8}$/.test(cleanPhone)) {
      Alert.alert("Check the details", "Enter a name and an Ethiopian mobile number.");
      return;
    }
    const added = { id: Date.now().toString(), name: cleanName, phone: cleanPhone };
    if (await save([...contacts, added])) {
      setName("");
      setPhone("");
    }
  }

  function removeContact(contact: Contact) {
    Alert.alert("Remove contact?", contact.name, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => save(contacts.filter((item) => item.id !== contact.id)),
      },
    ]);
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
        <Text style={styles.note}>Contacts are saved on this phone only.</Text>
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#52627A" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Phone number" placeholderTextColor="#52627A" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <Pressable style={styles.button} onPress={addContact} accessibilityRole="button">
          <Text style={styles.buttonText}>Add contact</Text>
        </Pressable>
        {contacts.length === 0 && <Text style={styles.note}>No contacts yet.</Text>}
        {contacts.map((contact) => (
          <View key={contact.id} style={styles.card}>
            <Pressable onPress={() => call(contact.phone)} accessibilityRole="button">
              <Text style={styles.name}>{contact.name}</Text>
              <Text style={styles.note}>{contact.phone} · Tap to call</Text>
            </Pressable>
            <Pressable style={styles.remove} onPress={() => removeContact(contact)} accessibilityRole="button">
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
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
  remove: { alignSelf: "flex-end", minHeight: 44, justifyContent: "center", paddingHorizontal: 8 },
  removeText: { color: "#B3261E", fontWeight: "bold" },
});
