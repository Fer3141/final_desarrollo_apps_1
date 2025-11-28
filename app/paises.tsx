import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Button,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type PaisItem = {
  name: string;
  official: string;
  capital: string;
  population: number;
  flag: string;
  alt: string;
};

type RestCountry = {
  name?: { common?: string; official?: string };
  capital?: string[];
  population?: number;
  flags?: { png?: string; svg?: string; alt?: string };
  region?: string;
};

export default function Paises() {
  const router = useRouter();
  const { nombreUsuario } = useLocalSearchParams<{ nombreUsuario?: string }>();

  const [countries, setCountries] = useState<PaisItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const url =
          "https://restcountries.com/v3.1/all?fields=name,capital,population,flags,region";
        const res = await fetch(url, { headers: { Accept: "application/json" } });

        if (!res.ok) {
          const text = await res.text();
          Alert.alert(
            "Error de API",
            `Status: ${res.status} ${res.statusText}\n${text.slice(0, 200)}...`
          );
          return;
        }

        const data: unknown = await res.json();
        if (!Array.isArray(data)) {
          Alert.alert("Formato inesperado", "La respuesta no es una lista.");
          return;
        }

        const list: PaisItem[] = (data as RestCountry[]).map((c): PaisItem => ({
          name: c?.name?.common ?? "N/D",
          official: c?.name?.official ?? "N/D",
          capital:
            Array.isArray(c?.capital) && c.capital.length ? c.capital[0] : "N/A",
          population: Number(c?.population ?? 0),
          flag: c?.flags?.png ?? "",
          alt: c?.flags?.alt ?? "N/D",
        }));

        const ordenados = list
          .filter((p) => p.name !== "N/D")
          .sort((a, b) => a.name.localeCompare(b.name, "es"));

        if (alive) setCountries(ordenados);
      } catch (e) {
        Alert.alert(
          "Error",
          "No se pudieron cargar los países. Verifica la conexión e intentá de nuevo."
        );
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  if (!loading && countries.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
        <Text>No se encontraron países.</Text>
        <View style={{ height: 10 }} />
        <Button title="Ver guardados" onPress={() => router.push("/guardado")} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, paddingTop: 10  }}>
      <Text style={styles.usuario}>Usuario: {nombreUsuario ?? "—"}</Text>
      <Button title="Ver guardados" onPress={() => router.push("/guardado")} />
      <FlatList
        data={countries}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "/pais", params: { ...item } })}
          >
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderBottomWidth: 1, borderColor: "#ddd" },
  text: { fontSize: 16 },

  usuario: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 8,
  paddingHorizontal: 12,
},

});
