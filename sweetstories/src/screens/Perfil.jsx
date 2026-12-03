import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

function Perfil({ navigation }) {

    // ---------- Dados (troque por dados vindos do seu back-end) ----------
    const usuario = {
        nome: 'Beatriz Henrique',
        email: 'beatrizhenrique@gmail.com',
        nivel: '⭐ Cliente Sweet Gold 💫',
        pedidos: 12,
        pontos: 240,
        favoritos: 5,
    };

    const resumo = [
        { id: 1, icone: '📦', valor: usuario.pedidos, rotulo: 'Pedidos' },
        { id: 2, icone: '⭐', valor: usuario.pontos, rotulo: 'Pontos' },
        { id: 3, icone: '❤️', valor: usuario.favoritos, rotulo: 'Favoritos' },
    ];

    const pedidosRecentes = [
        { id: 1, codigo: '#WK02945', valor: 18.90 },
        { id: 2, codigo: '#QW95863', valor: 18.90 },
        { id: 3, codigo: '#OIT05674', valor: 18.90 },
    ];

    // ---------- Funções auxiliares ----------
    function formatarPreco(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function sairDaConta() {
        // Aqui você também pode limpar os dados de login (ex.: AsyncStorage)
        navigation.navigate('Home');
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>Perfil</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* PERFIL */}
                <View style={styles.perfilContainer}>
                    <View style={styles.perfilFoto}>
                        <Ionicons name="person" size={36} color="#111" />
                    </View>
                    <View>
                        <Text style={styles.perfilNome}>{usuario.nome}</Text>
                        <Text style={styles.perfilEmail}>{usuario.email}</Text>
                        <Text style={styles.perfilNivel}>{usuario.nivel}</Text>
                    </View>
                </View>

                {/* RESUMO */}
                <View style={styles.resumoContainer}>
                    {resumo.map((item) => (
                        <View key={item.id} style={styles.resumoItem}>
                            <Text style={styles.resumoIcone}>{item.icone}</Text>
                            <Text style={styles.resumoValor}>{item.valor}</Text>
                            <Text style={styles.resumoRotulo}>{item.rotulo}</Text>
                        </View>
                    ))}
                </View>

                {/* SEÇÃO PEDIDOS RECENTES */}
                <Text style={styles.secaoTitulo}>Pedidos Recentes</Text>
                <View style={styles.pedidosLista}>
                    {pedidosRecentes.map((pedido) => (
                        <View key={pedido.id} style={styles.pedido}>
                            <View style={styles.pedidoStatus}>
                                <Ionicons name="checkmark" size={20} color="#fff" />
                            </View>
                            <Text style={styles.pedidoCodigo}>{pedido.codigo}</Text>
                            <Text style={styles.pedidoValor}>{formatarPreco(pedido.valor)}</Text>
                        </View>
                    ))}
                </View>

                {/* BOTÃO SAIR */}
                <Pressable
                    onPress={sairDaConta}
                    style={({ pressed }) => [
                        styles.btnSair,
                        { opacity: pressed ? 0.75 : 1 }
                    ]}
                >
                    <Text style={styles.btnSairTexto}>Sair da conta</Text>
                </Pressable>

            </ScrollView>
        </View>
    );
}

export default Perfil;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3EAD2',
        paddingTop: 40,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    header: {
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111',
    },
    perfilContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 15,
        padding: 20,
        borderRadius: 16,
        backgroundColor: '#F6C4B8',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    perfilFoto: {
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 2,
        borderColor: '#fff',
        backgroundColor: '#F28AA6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    perfilNome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#111',
    },
    perfilEmail: {
        fontSize: 13,
        color: '#555',
        marginBottom: 8,
    },
    perfilNivel: {
        fontSize: 13,
        fontWeight: '500',
        color: '#111',
    },
    resumoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    resumoItem: {
        flex: 1,
        marginHorizontal: 4,
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    resumoIcone: {
        fontSize: 26,
    },
    resumoValor: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#D9298B',
        marginTop: 4,
    },
    resumoRotulo: {
        fontSize: 12,
        color: '#555',
    },
    secaoTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginLeft: 15,
        marginBottom: 10,
    },
    pedidosLista: {
        paddingHorizontal: 15,
    },
    pedido: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    pedidoStatus: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#22C55E',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    pedidoCodigo: {
        flex: 1,
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
    },
    pedidoValor: {
        fontWeight: 'bold',
        color: '#D9298B',
    },
    btnSair: {
        marginHorizontal: 15,
        marginTop: 12,
        padding: 14,
        borderWidth: 2,
        borderColor: '#D9298B',
        borderRadius: 16,
        alignItems: 'center',
    },
    btnSairTexto: {
        color: '#D9298B',
        fontWeight: '600',
        fontSize: 14,
    },
});
