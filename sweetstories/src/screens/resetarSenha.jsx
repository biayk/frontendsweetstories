import React, { useState } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { View, TextInput, StyleSheet, Alert, Text, Pressable, ImageBackground } from 'react-native';
import axios from 'axios';
import imgFundo from '../../res/imagens/Captura de tela 2026-09-08 151314.png'

const ResetSenha = () => {
    const [etapa, setEtapa] = useState(1); // 1 = email, 2 = código, 3 = redefinir senha
    const [email, setEmail] = useState('');
    const [codigo, setCodigo] = useState('');
    const [novaSenha, setNovaSenha] = useState('');

    const handleVerificarEmail = async () => {
        if (!email) {
            Alert.alert('Erro', 'Por favor, insira seu e-mail.');
            return;
        }

        try {
            const response = await axios.post('http://10.0.2.2:3001/esqueceu-senha', { email });

            console.log(response.status);
            if (response.status === 200) {
                Alert.alert('Sucesso', 'Um código foi enviado para o seu e-mail.');
                setEtapa(2);
            }
        } catch (error) {
            Alert.alert('Erro', 'E-mail não encontrado. Verifique e tente novamente.');
        }
    };

    const handleVerificarCodigo = async () => {
        if (!codigo) {
            Alert.alert('Erro', 'Por favor, insira o código recebido por e-mail.');
            return;
        }

        console.log(codigo);

        try {
            const response = await axios.post('http://10.0.2.2:3001/validar-codigo', { email, codigo });

            console.log(response);

            if (response.status === 200) {
                Alert.alert('Sucesso', 'Código verificado! Agora, redefina sua senha.');
                setEtapa(3);
            } else {
                Alert.alert('Erro', 'Código inválido.');
            }
        } catch (error) {
            Alert.alert('Erro', 'Código inválido ou expirado.');
        }
    };

    const handleRedefinirSenha = async () => {
        if (!novaSenha) {
            Alert.alert('Erro', 'Por favor, insira uma nova senha.');
            return;
        }

        try {
            const response = await axios.post('http://10.0.2.2:3001/resetar-senha', { email, codigo, novaSenha });
            if (response.status === 200) {
                Alert.alert('Sucesso', 'Senha redefinida com sucesso!');
                //navigation.navigate('Login');
            }
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível redefinir a senha. Tente novamente.');
        }
    };

    return (

        <View style={styles.container}>
            <ImageBackground source={imgFundo} resizeMode="cover" style={styles.image}>
                {etapa === 1 && (
                    <>
                        <Text style={styles.titulo}>Vamos encontrar {'\n'}      sua conta!</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons name="mail-open-outline" size={28} color="#F2BE5C" />
                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                onChangeText={setEmail}
                                value={email}
                            />
                        </View>

                        <Pressable onPress={handleVerificarEmail} style={({ pressed }) => [styles.botao, { opacity: pressed ? 0.85 : 1 }]}>
                            <Text style={styles.textBotao}>VALIDAR EMAIL</Text>
                        </Pressable>
                    </>
                )}

                {etapa === 2 && (
                    <>
                        <Text style={styles.titulo}>Informe o Código!</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons name="build-outline" size={28} color="#F2BE5C" />
                            <TextInput
                                style={styles.input}
                                placeholder="Código"
                                onChangeText={setCodigo}
                                value={codigo}
                            />
                        </View>

                        <Pressable onPress={handleVerificarCodigo} style={({ pressed }) => [styles.botao, { opacity: pressed ? 0.85 : 1 }]}>
                            <Text style={styles.textBotao}>VERIFICAR CÓDIGO</Text>
                        </Pressable>
                    </>
                )}

                {etapa === 3 && (
                    <>
                        <Text style={styles.titulo}>Informe sua Nova Senha!</Text>

                        <View style={styles.inputContainer}>
                            <Ionicons name="finger-print-outline" size={28} color="#F2BE5C" />
                            <TextInput
                                style={styles.input}
                                placeholder="Senha"
                                onChangeText={setNovaSenha}
                                value={novaSenha}
                            />
                        </View>

                        <Pressable onPress={handleRedefinirSenha} style={({ pressed }) => [styles.botao, { opacity: pressed ? 0.85 : 1 }]}>
                            <Text style={styles.textBotao}>REDEFINIR SENHA</Text>
                        </Pressable>
                    </>
                )}
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F2EAD0',
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#D9298B',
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
        padding: 10,
        borderRadius: 10,
    },
    textBotao: {
        color: '#fff',
        fontWeight: 'bold',
        alignSelf: 'center',
        marginTop: 5,
    },
    image: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
    },
});

export default ResetSenha;