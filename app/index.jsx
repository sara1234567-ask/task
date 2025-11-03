import { View, Text, Button, TextInput, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function IndexScreen() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      const storedName = await AsyncStorage.getItem("userName");
      if (storedName) setName(storedName);
    };
    loadData();
  }, []);

  const saveName = async () => {
    await AsyncStorage.setItem("userName", name);
    alert("Имя сохранено!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Главный экран 👋</Text>

      <TextInput
        style={styles.input}
        placeholder="Введите имя"
        value={name}
        onChangeText={setName}
      />
      <Button title="💾 Сохранить имя" onPress={saveName} />

      <Text style={styles.counter}>Счётчик: {count}</Text>
      <Button title="+1" onPress={() => setCount(count + 1)} />

      <View style={{ marginTop: 20 }}>
        <Button title="Перейти в профиль →" onPress={() => router.push("/profile")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 10 },
  title: { fontSize: 22, fontWeight: "bold" },
  counter: { fontSize: 18 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 8,
    width: 200,
    textAlign: "center",
  },
});
