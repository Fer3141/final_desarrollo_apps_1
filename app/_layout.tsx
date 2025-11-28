import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Layout() {
  return (
    <View style={styles.container}>
      <Stack screenOptions={{ headerStyle: { backgroundColor: "#e3f2fd" } }}>
        <Stack.Screen name="index" options={{ title: "Login" }} />
        <Stack.Screen name="registrar" options={{ title: "Registro" }} />
        <Stack.Screen name="paises" options={{ title: "Países" }} />
        <Stack.Screen name="pais" options={{ title: "Detalle" }} />
        <Stack.Screen name="guardado" options={{ title: "Guardados" }} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
