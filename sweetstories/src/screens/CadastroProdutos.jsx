import React, { useState } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Picker } from '@react-native-picker/picker';
import { View, TextInput, Pressable, StyleSheet, Alert, Text, ImageBackground } from 'react-native';
import imgFundo from '../../res/imagens/Captura de tela 2026-09-08 151314.png';

const Cadastro = () => {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [peso, setPeso] = useState('');
  const [codigo, setCodigo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descricao, setDescricao] = useState('');

  const handleForm = async () => {
    try {
      if (!nome || !preco || !peso || !codigo || !categoria || !descricao) {
        Alert.alert('Erro', 'Por favor, preencha todos os campos.');
        return;
      }

      const data = {
        nome,
        preco,
        peso,
        codigo,
        categoria,
        descricao,
      };

      const response = await fetch('http://10.0.2.2:3001/cadastrar-produtos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.status === 201) {
        Alert.alert("Produto cadastrado com sucesso!");

      } else {
        Alert.alert(
          'Erro',
          'Ocorreu um erro ao cadastrar um produto. Por favor, tente novamente.'
        );
      }
    } catch (error) {
      console.error('Erro no cadastro:', error);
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
          <Ionicons name="pricetag-outline" size={28} color="#F2BE5C" />
          <TextInput
            style={styles.input}
            placeholder="Preço"
            onChangeText={setPreco}
            value={preco}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="scale-outline" size={28} color="#F2BE5C" />
          <TextInput
            style={styles.input}
            placeholder="Peso"
            onChangeText={setPeso}
            value={peso}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="key-outline" size={28} color="#F2BE5C" />
          <TextInput
            style={styles.input}
            placeholder="Código"
            onChangeText={setCodigo}
            value={codigo}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="menu-outline" size={28} color="#F2BE5C" />
          <Picker
            selectedValue={categoria}
            onValueChange={(itemValue) => setCategoria(itemValue)}
            style={styles.picker}
            dropdownIconColor="#F2BE5C"
          >
            <Picker.Item label="Selecione uma categoria..." value="" enabled={false} style={{ color: 'grey' }} />
            <Picker.Item label="Chocolates" value="chocolates" />
            <Picker.Item label="Pirulitos" value="pirulitos" />
            <Picker.Item label="Gomas" value="gomas" />
            <Picker.Item label="Balas" value="balas" />
          </Picker>
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="create-outline" size={28} color="#F2BE5C" />
          <TextInput
            style={styles.input}
            placeholder="Descrição"
            onChangeText={setDescricao}
            value={descricao}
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
    elevation: 3, // Substituído boxShadow por propriedades nativas do RN se necessário
  },
  input: {
    flex: 1,
    height: '100%',
    color: 'grey',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  picker: {
    flex: 1,
    height: '100%',
    color: 'grey',
  },
  botao: {
    alignSelf: 'center',
    backgroundColor: '#F2BE5C',
    width: 190,
    height: 40,
    borderRadius: 15,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
});