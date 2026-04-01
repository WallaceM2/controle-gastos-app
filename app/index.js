import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💰 Controle de Gastos</Text>

      <View style={styles.botoes}>
        <Button
          title="Adicionar gasto"
          onPress={() => router.push("/adicionar")}
        />

        <Button title="Ver gastos" onPress={() => router.push("/lista")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  botoes: {
    gap: 10,
    width: "80%",
  },
});
