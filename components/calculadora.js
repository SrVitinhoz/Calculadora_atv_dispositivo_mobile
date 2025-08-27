import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const validarNumeros = () => {
    const valor1 = parseFloat(num1);
    const valor2 = parseFloat(num2);

    if (isNaN(valor1) || isNaN(valor2)) {
      setResultado("Por favor, insira números válidos.");
      return null;
    }
    return { valor1, valor2 };
  };

  const somar = () => {
    const valores = validarNumeros();
    if (!valores) return;
    setResultado(valores.valor1 + valores.valor2);
  };

  const subtrair = () => {
    const valores = validarNumeros();
    if (!valores) return;
    setResultado(valores.valor1 - valores.valor2);
  };

  const multiplicar = () => {
    const valores = validarNumeros();
    if (!valores) return;
    setResultado(valores.valor1 * valores.valor2);
  };

  const dividir = () => {
    const valores = validarNumeros();
    if (!valores) return;

    if (valores.valor2 === 0) {
      setResultado("Não é possível dividir por zero.");
      return;
    }

    setResultado(valores.valor1 / valores.valor2);
  };

  const limpar = () => {
    setNum1("");
    setNum2("");
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o primeiro número"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o segundo número"
        value={num2}
        onChangeText={setNum2}
      />

      <TouchableOpacity style={styles.button} onPress={somar}>
        <Text style={styles.buttonText}>Somar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={subtrair}>
        <Text style={styles.buttonText}>Subtrair</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={multiplicar}>
        <Text style={styles.buttonText}>Multiplicar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={dividir}>
        <Text style={styles.buttonText}>Dividir</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={limpar}>
        <Text style={styles.buttonText}>Limpar</Text>
      </TouchableOpacity>

      {resultado !== null && (
        <Text style={styles.result}>Resultado: {resultado}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "80%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  button: {
    width: "80%",
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#4CAF50",
    alignItems: "center",
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: "#FF5252",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "600",
  },
});
