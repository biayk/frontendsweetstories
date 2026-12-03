import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

function MeuCarrinho({ navigation }) {
    const [carrinho, setCarrinho] = useState([
        { id: 1, nome: "M&M's coloridos", peso: '200g', preco: 18.90, quantidade: 1, emoji: '🍬' },
        { id: 2, nome: 'Dentaduras', peso: '250g', preco: 12.50, quantidade: 1, emoji: '🦷' },
    ]);
    const [cupomTexto, setCupomTexto] = useState('');
    const [descontoPercentual, setDescontoPercentual] = useState(0);
    const [mensagemCupom, setMensagemCupom] = useState({ texto: '', tipo: '' });

    // Cupons válidos: código → percentual de desconto
    const cupons = { DOCE10: 10, SWEET20: 20 };

    // ---------- Funções auxiliares ----------
    function formatarPreco(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const desconto = subtotal * (descontoPercentual / 100);
    const total = subtotal - desconto;
    const itens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);

    // ---------- Ações do carrinho ----------
    function aumentarQuantidade(id) {
        setCarrinho(carrinho.map((item) =>
            item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
        ));
    }

    function diminuirQuantidade(id) {
        const item = carrinho.find((produto) => produto.id === id);

        if (item.quantidade === 1) {
            // com 1 unidade, o botão remove o produto
            setCarrinho(carrinho.filter((produto) => produto.id !== id));
        } else {
            setCarrinho(carrinho.map((produto) =>
                produto.id === id ? { ...produto, quantidade: produto.quantidade - 1 } : produto
            ));
        }
    }

    function aplicarCupom() {
        const codigo = cupomTexto.trim().toUpperCase();

        if (cupons[codigo]) {
            setDescontoPercentual(cupons[codigo]);
            setMensagemCupom({ texto: `Cupom aplicado: ${cupons[codigo]}% de desconto.`, tipo: 'ok' });
        } else {
            setDescontoPercentual(0);
            setMensagemCupom({ texto: 'Código inválido. Confira e tente de novo.', tipo: 'erro' });
        }
    }

    function finalizarPedido() {
        // Envia o carrinho para a tela de pagamento
        navigation.navigate('Pagamento', { carrinho });
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.titulo}>Meu Carrinho 🛒</Text>
                    <Text style={styles.contagem}>{itens === 1 ? '1 Item' : `${itens} Itens`}</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* LISTA DE PRODUTOS */}
                <View style={styles.produtosLista}>
                    {carrinho.length === 0 ? (
                        <Text style={styles.vazio}>Seu carrinho está vazio.</Text>
                    ) : (
                        carrinho.map((item) => (
                            <View key={item.id} style={styles.produto}>
                                <View style={styles.produtoImagem}>
                                    <Text style={{ fontSize: 35 }}>{item.emoji}</Text>
                                </View>

                                <View style={styles.produtoInfo}>
                                    <Text style={styles.produtoNome}>{item.nome}</Text>
                                    <Text style={styles.produtoPeso}>{item.peso}</Text>
                                    <Text style={styles.produtoPreco}>{formatarPreco(item.preco)}</Text>
                                </View>

                                <View style={styles.quantidade}>
                                    <Pressable onPress={() => diminuirQuantidade(item.id)}>
                                        <Ionicons
                                            name={item.quantidade === 1 ? 'trash-outline' : 'remove'}
                                            size={18}
                                            color="#111"
                                        />
                                    </Pressable>
                                    <Text style={styles.quantidadeTexto}>{item.quantidade}</Text>
                                    <Pressable onPress={() => aumentarQuantidade(item.id)}>
                                        <Ionicons name="add" size={18} color="#111" />
                                    </Pressable>
                                </View>
                            </View>
                        ))
                    )}
                </View>

                {/* CUPOM DE DESCONTO */}
                <View style={styles.cupomContainer}>
                    <TextInput
                        style={styles.cupomCampo}
                        placeholder="Código de Desconto"
                        autoCapitalize="characters"
                        value={cupomTexto}
                        onChangeText={setCupomTexto}
                    />
                    <Pressable
                        onPress={aplicarCupom}
                        style={({ pressed }) => [
                            styles.cupomBotao,
                            { opacity: pressed ? 0.75 : 1 }
                        ]}
                    >
                        <Text style={styles.cupomBotaoTexto}>Aplicar</Text>
                    </Pressable>
                </View>
                <Text
                    style={[
                        styles.cupomMensagem,
                        mensagemCupom.tipo === 'ok' && styles.cupomOk,
                        mensagemCupom.tipo === 'erro' && styles.cupomErro
                    ]}
                >
                    {mensagemCupom.texto}
                </Text>

                {/* RESUMO DO PEDIDO */}
                <View style={styles.resumoContainer}>
                    <Text style={styles.resumoTitulo}>Resumo do pedido</Text>
                    <View style={styles.resumoLinha}>
                        <Text style={styles.resumoTexto}>Subtotal</Text>
                        <Text style={styles.resumoTexto}>{formatarPreco(subtotal)}</Text>
                    </View>
                    <View style={styles.resumoLinha}>
                        <Text style={styles.resumoTexto}>Desconto</Text>
                        <Text style={styles.resumoTexto}>
                            {desconto > 0 ? `− ${formatarPreco(desconto)}` : formatarPreco(0)}
                        </Text>
                    </View>
                    <View style={styles.resumoTotal}>
                        <Text style={styles.resumoTotalRotulo}>Total</Text>
                        <Text style={styles.resumoTotalValor}>{formatarPreco(total)}</Text>
                    </View>
                </View>

                {/* BOTÃO FINALIZAR */}
                <Pressable
                    onPress={finalizarPedido}
                    disabled={carrinho.length === 0}
                    style={({ pressed }) => [
                        styles.btnFinalizar,
                        { opacity: carrinho.length === 0 ? 0.5 : pressed ? 0.75 : 1 }
                    ]}
                >
                    <Text style={styles.btnFinalizarTexto}>🎁 Finalizar Pedido</Text>
                </Pressable>

            </ScrollView>
        </View>
    );
}

export default MeuCarrinho;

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
    contagem: {
        fontSize: 14,
        color: '#111',
        marginTop: 2,
    },
    produtosLista: {
        paddingHorizontal: 15,
    },
    produto: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    produtoImagem: {
        width: 76,
        height: 76,
        borderRadius: 12,
        backgroundColor: '#F7D6C8',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    produtoInfo: {
        flex: 1,
    },
    produtoNome: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111',
    },
    produtoPeso: {
        fontSize: 12,
        color: '#666',
    },
    produtoPreco: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#D9298B',
        marginTop: 6,
    },
    quantidade: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFE4C4',
        borderRadius: 20,
        paddingVertical: 4,
        paddingHorizontal: 10,
        alignSelf: 'flex-end',
    },
    quantidadeTexto: {
        fontSize: 14,
        fontWeight: '600',
        minWidth: 14,
        textAlign: 'center',
        marginHorizontal: 8,
        color: '#111',
    },
    vazio: {
        textAlign: 'center',
        color: '#666',
        paddingVertical: 32,
    },
    cupomContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        marginTop: 4,
    },
    cupomCampo: {
        flex: 1,
        minWidth: 0,
        padding: 14,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: '#D9298B',
        borderRadius: 16,
        backgroundColor: '#fff',
        fontSize: 13,
        marginRight: 12,
    },
    cupomBotao: {
        paddingHorizontal: 24,
        borderRadius: 16,
        backgroundColor: '#D9298B',
        justifyContent: 'center',
    },
    cupomBotaoTexto: {
        color: '#fff',
        fontWeight: '600',
    },
    cupomMensagem: {
        fontSize: 13,
        marginTop: 8,
        marginHorizontal: 15,
        minHeight: 18,
    },
    cupomOk: {
        color: '#15803D',
    },
    cupomErro: {
        color: '#B91C1C',
    },
    resumoContainer: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 15,
        marginTop: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    resumoTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    resumoLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    resumoTexto: {
        fontSize: 13,
        color: '#666',
    },
    resumoTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        paddingTop: 14,
        borderTopWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#ccc',
    },
    resumoTotalRotulo: {
        fontWeight: 'bold',
        color: '#111',
    },
    resumoTotalValor: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#D9298B',
    },
    btnFinalizar: {
        marginHorizontal: 15,
        marginTop: 24,
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#E8618C',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    btnFinalizarTexto: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
