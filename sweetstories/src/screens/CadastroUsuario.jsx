import React, { useState } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { View, TextInput, Pressable, StyleSheet, Alert, Text, navigation, ImageBackground } from 'react-native';
import imgFundo from '../../res/imagens/Captura de tela 2026-09-08 151314.png';

const Cadastro = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [endereco, setEndereco] = useState('');

  const handleForm = async () => {
    try {
      if (!nome || !email || !senha || !endereco) {
        Alert.alert('Erro', 'Por favor, preencha todos os campos.');
        return;
      }

      const data = {
        nome,
        email,
        senha,
        endereco,
      };

      const response = await fetch('http://10.0.2.2:3001/cadastrar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.status === 201) {

        Alert.alert("Cadastro realizado com sucesso",)
        navigation.navigate("Login");

      } else {
        Alert.alert(
          'Erro',
          'Ocorreu um erro ao fazer o cadastro. Por favor, tente novamente.'
        );
      }
    } catch (error) {
      console.error('Erro no cadastro:', error);
      console.log(error)
      Alert.alert(
        'Erro',
        'Não foi possível conectar ao servidor. Por favor, tente novamente.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={imgFundo} resizeMode="cover" style={styles.image}>
      <View style={styles.inputContainer}>
        <Ionicons name="person-circle-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Nome"
          onChangeText={setNome}
          value={nome}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="mail-open-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={setEmail}
          value={email}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="finger-print-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          onChangeText={setSenha}
          value={senha}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="location-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Endereço"
          onChangeText={setEndereco}
          value={endereco}
        />
      </View>

      <Pressable onPress={handleForm} style={({ pressed }) => [styles.botao, { opacity: pressed ? 0.85 : 1 }]}>
        <Text style={styles.textBotao}>CADASTRAR</Text>
      </Pressable>
    </ImageBackground>
    </View>

  );
};

export default Cadastro;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2EAD0',
  },
  logo: {
    width: 250,
    height: 50,
    marginBottom: 50,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    height: 40,
    borderColor: 'white',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    boxShadow: '0 1px 5px 0 rgba(0, 0, 0, 0.25)',
  },
  input: {
    flex: 1,
    height: '100%',
    color: 'grey',
    fontWeight: 'bold',
  },
  botao: {
    alignSelf: 'center',
    backgroundColor: '#F2BE5C',
    width: 190,
    height: 40,
    borderRadius: 15,
    marginTop: 10,
    boxShadow: '0 1px 5px 0 rgba(0, 0, 0, 0.25)',
  },
  textBotao: {
    color: '#fff',
    fontWeight: 'bold',
    alignSelf: 'center',
    marginTop: 10,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  seta: {
    width: "100%",
  }
});