import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const metaDiaria = 2000;
  const metaAtingida = agua >= metaDiaria;

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function resetarContador(): void {
    setAgua(0);
  }

  function trocarModo(): void {
    setDarkMode(!darkMode);
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        darkMode ? styles.darkContainer : styles.lightContainer,
      ]}
    >
      <Text
        style={[
          styles.titulo,
          darkMode ? styles.darkText : styles.lightText,
        ]}
      >
        Controle de Água
      </Text>

      <Text
        style={[
          styles.meta,
          darkMode ? styles.darkText : styles.lightText,
        ]}
      >
        Meta diária: {metaDiaria} ml
      </Text>

      <Text
        style={[
          styles.valor,
          metaAtingida ? styles.metaConcluida : null,
        ]}
      >
        {agua} ml
      </Text>

      {metaAtingida && (
        <Text style={styles.sucesso}>
          Meta atingida 🎉
        </Text>
      )}

      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.darkButton : styles.lightButton,
        ]}
        onPress={adicionarAgua}
      >
        <Text style={styles.botaoTexto}>Beber Água</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.darkButton : styles.lightButton,
        ]}
        onPress={removerAgua}
      >
        <Text style={styles.botaoTexto}>Remover Água</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.botao,
          darkMode ? styles.darkButton : styles.lightButton,
        ]}
        onPress={trocarModo}
      >
        <Text style={styles.botaoTexto}>Trocar Modo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.resetButton]}
        onPress={resetarContador}
      >
        <Text style={styles.botaoTexto}>Resetar Contador</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  lightContainer: {
    backgroundColor: "#F5F5F5",
  },

  darkContainer: {
    backgroundColor: "#121212",
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  meta: {
    fontSize: 18,
    marginBottom: 10,
  },

  valor: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 10,
  },

  sucesso: {
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
    marginBottom: 20,
  },

  metaConcluida: {
    color: "green",
  },

  lightText: {
    color: "#000",
  },

  darkText: {
    color: "#FFF",
  },

  botao: {
    width: 230,
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 8,
    alignItems: "center",
  },

  lightButton: {
    backgroundColor: "#000",
  },

  darkButton: {
    backgroundColor: "#333",
  },

  resetButton: {
    backgroundColor: "#D62828",
  },

  botaoTexto: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});