import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function Saved() {
  const [saved, setSaved] = useState<any[]>([]);
  const [nombreUsuario, setNombreUsuario] = useState<string>("—");

  useFocusEffect(
    useCallback(() => {
      (async () => {
        // 🔹 Obtener el usuario actual
        const cu = await AsyncStorage.getItem("currentUser");
        const current = cu ? JSON.parse(cu) : null;
        const username = current?.user ?? "anon";
        setNombreUsuario(current?.nombre ?? username);

        // 🔹 Leer los países guardados del usuario actual
        const key = `savedCountries:${username}`;
        const s = await AsyncStorage.getItem(key);
        setSaved(s ? JSON.parse(s) : []);
      })();
    }, [])
  );

  if (saved.length === 0)
    return (
      <View style={styles.center}>
        <Text style={styles.usuario}>Usuario: {nombreUsuario}</Text>
        <Text>No hay países guardados.</Text>
      </View>
    );

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.usuario}>Usuario: {nombreUsuario}</Text>

      <FlatList
        data={saved}
        keyExtractor={(i) => i.name}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.flag }} style={styles.flag} />
            <View style={{ flex: 1 }}>
              <Text style={styles.text}>{item.name}</Text>
              <Text style={styles.sub}>{item.capital}</Text>
              <Text numberOfLines={2} style={styles.alt}>
                {item.alt}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  usuario: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 8,
  marginTop: 10,
  paddingHorizontal: 12,
},
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  flag: { width: 50, height: 30, marginRight: 10 },
  text: { fontSize: 16, fontWeight: "600" },
  sub: { fontSize: 14, color: "#555" },
  alt: { fontSize: 12, color: "#666", fontStyle: "italic" },
});
