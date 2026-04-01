import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { adicionarGasto } from "../services/gastos";

export default function Adicionar() {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const router = useRouter();

  const salvarGasto = () => {
    if (!descricao || !valor) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    adicionarGasto({
      descricao,
      valor: parseFloat(valor),
    });

    setDescricao("");
    setValor("");

    Alert.alert("Sucesso", "Gasto adicionado!");
    router.push("/lista"); // vai pra lista
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Gasto 💸</Text>
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />
      <TextInput
        style={styles.input}
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />
      <Button title="Salvar" onPress={salvarGasto} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});
