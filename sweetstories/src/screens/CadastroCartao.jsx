import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import imgFundo from '../../res/imagens/Captura de tela 2026-09-08 151314.png';

function CadastrarCartao({ navigation }) {
    const [valores, setValores] = useState({ numero: '', titular: '', validade: '', cvv: '' });
    const [erros, setErros] = useState({ numero: '', titular: '', validade: '', cvv: '' });
    const [campoFocado, setCampoFocado] = useState(null);
    const [sucesso, setSucesso] = useState('');

    const campos = [
        { id: 'numero', icone: 'card', placeholder: 'Número do Cartão', teclado: 'numeric', maxLength: 19, autoComplete: 'cc-number' },
        { id: 'titular', icone: 'person', placeholder: 'Nome do titular', teclado: 'default', maxLength: 60, autoComplete: 'cc-name' },
        { id: 'validade', icone: 'calendar', placeholder: 'Data de Validade (MM/AA)', teclado: 'numeric', maxLength: 5, autoComplete: 'cc-exp' },
        { id: 'cvv', icone: 'lock-closed', placeholder: 'CVV', teclado: 'numeric', maxLength: 4, autoComplete: 'cc-csc', senha: true },
    ];

    // ---------- Máscaras (formatam enquanto o usuário digita) ----------
    function somenteNumeros(texto) {
        return texto.replace(/\D/g, '');
    }

    function mascarar(nome, texto) {
        if (nome === 'numero') {
            const digitos = somenteNumeros(texto).slice(0, 16);
            return digitos.replace(/(.{4})/g, '$1 ').trim(); // 0000 0000 0000 0000
        }
        if (nome === 'validade') {
            const digitos = somenteNumeros(texto).slice(0, 4);
            return digitos.length > 2 ? `${digitos.slice(0, 2)}/${digitos.slice(2)}` : digitos;
        }
        if (nome === 'cvv') {
            return somenteNumeros(texto).slice(0, 4);
        }
        return texto;
    }

    function aoDigitar(nome, texto) {
        setValores({ ...valores, [nome]: mascarar(nome, texto) });
    }

    // ---------- Validações (retornam o texto do erro, ou "" se estiver ok) ----------
    function cartaoValidoPeloAlgoritmoDeLuhn(numero) {
        let soma = 0;
        [...numero].reverse().forEach((digito, posicao) => {
            let valor = Number(digito);
            if (posicao % 2 === 1) {
                valor *= 2;
                if (valor > 9) valor -= 9;
            }
            soma += valor;
        });
        return soma % 10 === 0;
    }

    function validarNumero(valor) {
        const numero = somenteNumeros(valor);
        if (numero.length !== 16) return 'Digite os 16 números do cartão.';
        if (!cartaoValidoPeloAlgoritmoDeLuhn(numero)) return 'Número de cartão inválido.';
        return '';
    }

    function validarTitular(valor) {
        return valor.trim().split(/\s+/).length >= 2 ? '' : 'Digite o nome completo, como está no cartão.';
    }

    function validarValidade(valor) {
        if (!/^\d{2}\/\d{2}$/.test(valor)) return 'Use o formato MM/AA.';

        const [mes, ano] = valor.split('/').map(Number);
        if (mes < 1 || mes > 12) return 'Mês inválido.';

        const hoje = new Date();
        const anoAtual = hoje.getFullYear() % 100;
        const mesAtual = hoje.getMonth() + 1;
        const vencido = ano < anoAtual || (ano === anoAtual && mes < mesAtual);
        return vencido ? 'Cartão vencido.' : '';
    }

    function validarCvv(valor) {
        return valor.length >= 3 ? '' : 'O CVV tem 3 ou 4 números.';
    }

    const validadores = {
        numero: validarNumero,
        titular: validarTitular,
        validade: validarValidade,
        cvv: validarCvv,
    };

    function validarFormulario() {
        const novosErros = {};
        let tudoCerto = true;

        for (const nome in valores) {
            const mensagem = validadores[nome](valores[nome]);
            novosErros[nome] = mensagem;
            if (mensagem) tudoCerto = false;
        }

        setErros(novosErros);
        return tudoCerto;
    }

    // ---------- Envio ----------
    function cadastrar() {
        if (!validarFormulario()) return;

        setSucesso('Pagamento Confirmado!');
        setTimeout(() => navigation.navigate('Home'), 1200);
    }

    return (
        <View style={styles.container}>
              <ImageBackground source={imgFundo} resizeMode="cover" style={styles.image}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.scrollContent}
            >

                {/* FORMULÁRIO */}
                {campos.map((campo) => (
                    <View key={campo.id}>
                        <View
                            style={[
                                styles.campo,
                                campoFocado === campo.id && styles.campoFocado,
                                erros[campo.id] !== '' && styles.campoInvalido
                            ]}
                        >
                            <Ionicons name={campo.icone} size={26} color="#F4BD5A" />
                            <TextInput
                                style={styles.campoInput}
                                placeholder={campo.placeholder}
                                placeholderTextColor="#888"
                                keyboardType={campo.teclado}
                                maxLength={campo.maxLength}
                                autoComplete={campo.autoComplete}
                                secureTextEntry={campo.senha}
                                value={valores[campo.id]}
                                onChangeText={(texto) => aoDigitar(campo.id, texto)}
                                onFocus={() => setCampoFocado(campo.id)}
                                onBlur={() => setCampoFocado(null)}
                            />
                        </View>
                        <Text style={styles.erro}>{erros[campo.id]}</Text>
                    </View>
                ))}

                {/* BOTÃO CADASTRAR */}
                <Pressable
                    onPress={cadastrar}
                    style={({ pressed }) => [
                        styles.btnCadastrar,
                        { opacity: pressed ? 0.75 : 1 }
                    ]}
                >
                    <Text style={styles.btnCadastrarTexto}>Cadastrar</Text>
                </Pressable>
                <Text style={styles.sucesso}>{sucesso}</Text>

            </ScrollView>
            </ImageBackground>
            </View>
    );
}

export default CadastrarCartao;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3EAD2',
        paddingTop: 40,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 80,
        paddingBottom: 100,
    },
    granulado: {
        position: 'absolute',
        width: 9,
        height: 28,
        borderRadius: 5,
    },
    onda: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40,
        backgroundColor: '#EC9DB3',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    campo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingHorizontal: 16,
        height: 52,
        borderWidth: 2,
        borderColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 5,
        elevation: 4,
    },
    campoFocado: {
        borderColor: '#F4BD5A',
    },
    campoInvalido: {
        borderColor: '#B91C1C',
    },
    campoInput: {
        flex: 1,
        height: '100%',
        marginLeft: 12,
        fontSize: 14,
        fontWeight: '500',
        color: '#555',
    },
    erro: {
        fontSize: 12,
        color: '#B91C1C',
        marginTop: 4,
        marginBottom: 12,
        marginLeft: 16,
        minHeight: 16,
    },
    btnCadastrar: {
        alignSelf: 'center',
        marginTop: 8,
        paddingVertical: 14,
        paddingHorizontal: 44,
        borderRadius: 20,
        backgroundColor: '#F4BD5A',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 5,
        elevation: 4,
    },
    btnCadastrarTexto: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    sucesso: {
        textAlign: 'center',
        fontWeight: '600',
        color: '#15803D',
        marginTop: 12,
        minHeight: 22,
    },
    image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    }
});
