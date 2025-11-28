import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [estadoRed, setEstadoRed] = useState("Verificando conexión...");

  useEffect(() => {
    const unsub = NetInfo.addEventListener((state) => {
      if (!state.isConnected) setEstadoRed("Sin conexión a Internet");
      else if (state.type === "wifi") setEstadoRed("Conectado por WiFi");
      else if (state.type === "cellular") setEstadoRed("Conectado por Datos móviles");
      else setEstadoRed("Conectado");
    });
    return () => unsub();
  }, []);

  async function handleLogin() {
    if (!usuario || !password) return Alert.alert("Error", "Completa todos los campos");

    const saved = await AsyncStorage.getItem("users");
    const list = saved ? JSON.parse(saved) : [];
    const found = list.find((u: any) => u.user === usuario && u.pass === password);

    if (found) {
        await AsyncStorage.setItem("currentUser", JSON.stringify(found));
        Alert.alert("Bienvenido", `Hola ${found.nombre}`);
        router.push({ pathname: "/paises", params: { nombreUsuario: found.nombre } });
    } else {
      Alert.alert("Error", "Usuario o contraseña incorrectos");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Usuario</Text>
      <TextInput
        style={styles.input}
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Aceptar" onPress={handleLogin} />

      <View style={{ height: 10 }} />
      <Button title="Registrarme" color="#007AFF" onPress={() => router.push("/registrar")} />

      <View style={{ height: 20 }} />
      <Text style={styles.estado}>{estadoRed}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  label: { fontWeight: "bold", marginBottom: 5, fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  estado: {
    textAlign: "center",
    color: "#444",
    fontSize: 14,
  },
});
