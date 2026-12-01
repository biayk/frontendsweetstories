import React, { useState } from 'react';
import axios from "axios";
import Ionicons from '@react-native-vector-icons/ionicons';
import { View, TextInput, StyleSheet, Alert, Text, Pressable, ImageBackground } from 'react-native';
import imgFundo from '../../res/imagens/Captura de tela 2026-08-25 081341.png'

function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3001/login', { email, senha });

      if (response.status === 200) {
        Alert.alert("Bem Vindo", `Seja bem-vindo(a)`);
        navigation.navigate("Home");
      }
      else {
        Alert.alert("Falha no Login", "Email ou senha incorretos");
      }
    } catch (erro) {
      console.log(erro)
      Alert.alert('Erro', 'Não foi possível conectar ao servidor. Por favor, tente novamente.');
    }

  }
  return (
    <View style={styles.container}>
      <ImageBackground source={imgFundo} resizeMode="cover" style={styles.image}>
        <View style={styles.conteudo}>
      <View style={styles.inputContainer}>
        <Ionicons name="mail-open-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={setEmail}
          value={email}
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="finger-print-outline" size={28} color="#F2BE5C" />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          onChangeText={setSenha}
          value={senha}
          secureTextEntry
        />
      </View>

      <Text onPress={() => navigation.navigate('ResetarSenha')} style={styles.esqueceuSenha}>Esqueceu sua senha?</Text>
      <Pressable onPress={handleLogin} style={({ pressed }) => [styles.botao, { opacity: pressed ? 0.85 : 1 }]}>
        <Text style={styles.textBotao}>ENTRAR</Text>
      </Pressable>
      <Text onPress={() => navigation.navigate('Cadastro')} style={styles.cadastrarText}>Nao tem uma conta? Cadastre-se</Text>
      </View>
      </ImageBackground>
    </View>

  );
}

export default Login;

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
  link: {
    marginTop: 10,
    color: 'blue',
  },
  esqueceuSenha: {
    alignSelf: 'flex-end',
    marginBottom: 15,
    color: '#D9298B',
    marginRight: 1,
    fontSize: 12,
    fontWeight: 'bold',
  },
  cadastrarText: {
    alignSelf: 'center',
    marginTop: 50,
    marginBottom: 10,
    color: '#D9298B',
    fontSize: 13,
    fontWeight: 'bold',
  },
  botao: {
    alignSelf: 'center',
    backgroundColor: '#F2BE5C',
    width: 190,
    height: 40,
    borderRadius: 15,
    boxShadow: '0 1px 5px 0 rgba(0, 0, 0, 0.25)',
  },
  textBotao: {
    color: '#fff',
    fontWeight: 'bold',
    alignSelf: 'center',
    marginTop: 10,
  },
  texto: {
    color: 'grey',
    fontWeight: 'bold',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  conteudo: {
    marginTop: 120,
  }
});