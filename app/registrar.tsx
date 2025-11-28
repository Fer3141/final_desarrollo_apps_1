import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Register() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  async function handleRegister() {
    if (!nombre || !email || !user || !pass)
      return Alert.alert("Error", "Completa todos los campos");

    const saved = await AsyncStorage.getItem("users");
    const list = saved ? JSON.parse(saved) : [];

    if (list.length >= 10)
      return Alert.alert("Límite", "Solo se permiten 10 usuarios");

    // Agregamos el nuevo usuario a la lista general
    const nuevoUsuario = { nombre, email, user, pass };
    list.push(nuevoUsuario);
    await AsyncStorage.setItem("users", JSON.stringify(list));

    // 👇 Guardamos al usuario recién creado como sesión actual
    await AsyncStorage.setItem("currentUser", JSON.stringify(nuevoUsuario));

    Alert.alert("Listo", "Usuario registrado");
    router.push("/paises"); // entra directo a la lista de países
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro</Text>
      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Correo"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Usuario"
        value={user}
        onChangeText={setUser}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
        style={styles.input}
      />
      <Button title="Guardar" onPress={handleRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 26, textAlign: "center", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
});
