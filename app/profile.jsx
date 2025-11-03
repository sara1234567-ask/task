import { View, Text, Button, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const loadName = async () => {
      const storedName = await AsyncStorage.getItem("userName");
      if (storedName) setName(storedName);
    };
    loadName();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профиль 👤</Text>
      <Text style={styles.text}>
        Привет, {name || "Гость"}!
      </Text>
      <Button title="← Назад" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 10 },
  title: { fontSize: 22, fontWeight: "bold" },
  text: { fontSize: 18 },
});
