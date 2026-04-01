import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { gastos, removerGastos } from "../services/gastos";

export default function Lista() {
  const [atualizar, setAtualizar] = useState(false);

  const excluirGasto = (index) => {
    removerGastos(index);
    setAtualizar(!atualizar); // força atualização da lista
  };
  const total = gastos.reduce((soma, item) => soma + item.valor, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Lista de Gastos 💸</Text>
      {gastos.length === 0 ? (
        <Text>Nenhum gasto cadastrado.</Text>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.item}>
              <Text>
                {item.descricao} - R$ {item.valor}
              </Text>
              <Button tittle="Excluir" onPress={() => excluir(index)} />
            </View>
          )}
        />
      )}
      <Text style={styles.total}>Total: R$ {total} </Text>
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
  item: {
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderRaius: 5,
  },
  total: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});
