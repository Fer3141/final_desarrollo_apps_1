import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { Alert, Button, Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Country() {
  const { name, official, capital, population, flag, alt } = useLocalSearchParams();

  async function handleSave() {
    try {
      // 🔹 1. Obtener el usuario actual desde AsyncStorage
      const cu = await AsyncStorage.getItem("currentUser");
      const current = cu ? JSON.parse(cu) : null;
      const username = current?.user ?? "anon"; // si no hay usuario, usa "anon"

      // 🔹 2. Construir una clave única por usuario
      const key = `savedCountries:${username}`;

      // 🔹 3. Leer la lista actual del usuario
      const saved = await AsyncStorage.getItem(key);
      const list = saved ? JSON.parse(saved) : [];

      // 🔹 4. Evitar duplicados
      if (list.some((c: any) => c.name === name)) {
        return Alert.alert("Ya existe", "Este país ya está guardado");
      }

      // 🔹 5. Agregar el nuevo país con todos sus datos
      list.push({ name, official, capital, population, flag, alt });

      // 🔹 6. Guardar la nueva lista bajo la clave del usuario actual
      await AsyncStorage.setItem(key, JSON.stringify(list));

      Alert.alert("Guardado", `${name} agregado a tus guardados`);
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el país.");
      console.error(error);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Image source={{ uri: String(flag) }} style={styles.flag} />
      <Text>Nombre oficial: {official}</Text>
      <Text>Capital: {capital}</Text>
      <Text>Población: {population}</Text>
      <Text>Descripción: {alt}</Text>
      <View style={{ height: 12 }} />
      <Button title="Guardar" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  flag: { width: 200, height: 120, resizeMode: "contain", marginBottom: 10 },
  
});
