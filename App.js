import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View, Button, ScrollView, TouchableOpacity } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [tamanho, setTamanho] = useState("");
  const [sabores, setSabores] = useState([]);
  const [borda, setBorda] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const handleSaborChange = (sabor) => {
    if (sabores.includes(sabor)) {
      setSabores(sabores.filter((item) => item !== sabor));
    } else {
      setSabores([...sabores, sabor]);
    }
  };

  const enviarPedido = () => {
    alert(`Pedido enviado!\nCliente: ${nome}\nTelefone: ${telefone}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Pedido de Pizza 🍕</Text>

      <Text style={styles.label}>Nome do Cliente:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: João Silva"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Telefone:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: (11) 99999-9999"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />

      <Text style={styles.label}>Endereço:</Text>
      <TextInput
        style={[styles.input, { height: 60 }]}
        multiline
        placeholder="Rua, número, bairro, etc"
        value={endereco}
        onChangeText={setEndereco}
      />

      <Text style={styles.label}>Tamanho da pizza:</Text>
      {["Pequena", "Média", "Grande"].map((item) => (
        <TouchableOpacity key={item} onPress={() => setTamanho(item)}>
          <Text style={tamanho === item ? styles.selected : styles.option}>{item}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Sabores:</Text>
      {["Mussarela", "Calabresa", "Portuguesa", "Frango com catupiry"].map((item) => (
        <TouchableOpacity key={item} onPress={() => handleSaborChange(item)}>
          <Text style={sabores.includes(item) ? styles.selected : styles.option}>{item}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Borda:</Text>
      {["Normal", "Catupiry", "Cheddar", "Chocolate"].map((item) => (
        <TouchableOpacity key={item} onPress={() => setBorda(item)}>
          <Text style={borda === item ? styles.selected : styles.option}>{item}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Observações:</Text>
      <TextInput
        style={[styles.input, { height: 60 }]}
        multiline
        placeholder="Ex: Sem cebola, borda extra recheada"
        value={observacoes}
        onChangeText={setObservacoes}
      />

      <TouchableOpacity style={styles.botao} onPress={enviarPedido}>
        <Text style={styles.botaoTexto}>Enviar pedido</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#d32f2f",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8,
    marginTop: 5,
  },
  option: {
    fontSize: 15,
    padding: 5,
  },
  selected: {
    fontSize: 15,
    padding: 5,
    color: "#fff",
    backgroundColor: "#d32f2f",
    borderRadius: 5,
  },
  botao: {
    backgroundColor: "#d32f2f",
    padding: 12,
    borderRadius: 5,
    marginTop: 20,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
});
