import React, { useState } from 'react';
import imgB from '../../res/imagens/cb0ed0a67e3467639900c81edd82ce5b41a1fe3b.jpg'
import { View, Text, TextInput, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import ProdutoCard from '../components/card.jsx';

// Importando as Imagens
import imgMM from '../../res/imagens/M&Ms.jpg';
import imgMinho from '../../res/imagens/minhocasdoces.jpg';
import imgChocoS from '../../res/imagens/Chocolates.jpg';
import imgUsinho from '../../res/imagens/BaladeUrsinho.jpg';
import imgDocesS from '../../res/imagens/DocesSortidos.jpg';
import imgPirulito from '../../res/imagens/pirulito.jpg';

function Home({ navigation }) {
    const [busca, setBusca] = useState('');
    const [categoriaAtivaId, setCategoriaAtivaId] = useState(1);

    const categorias = [
        { id: 1, nome: 'Todos', icone: '🍬' },
        { id: 2, nome: 'Chocolates', icone: '🍫' },
        { id: 3, nome: 'Pirulitos', icone: '🍭' },
        { id: 4, nome: 'Gomas', icone: '🧸' },
        { id: 5, nome: 'Balas', icone: '🍬' },
    ];

    const destaques = [
        { id: 1, tag: 'Mais vendidos', nome: "M&M's coloridos", peso: '250g', preco: '16,90', avaliacao: '5.0', estrelas: 5, imagem: imgMM },
        { id: 2, tag: 'Novidade', nome: 'Balas sortidas', peso: '500g', preco: '12,50', avaliacao: '5.0', estrelas: 5, imagem: imgMinho },
    ];

    const todosProdutos = [
        { id: 1, tag: 'Mais vendidos', nome: "M&M's coloridos", peso: '250g', preco: '16,90', avaliacao: '5.0', imagem: imgMM },
        { id: 2, tag: 'Novidade', nome: 'Balas sortidas', peso: '500g', preco: '12,50', avaliacao: '5.0', imagem: imgMinho },
        { id: 3, tag: 'Doce', nome: 'Ursinho de goma', peso: '300g', preco: '15,90', avaliacao: '5.0', imagem: imgUsinho },
        { id: 4, tag: 'Premium', nome: 'Chocolates sortidos', peso: '500g', preco: '32,90', avaliacao: '5.0', imagem: imgChocoS },
        { id: 5, tag: null, nome: 'Pirulitos', peso: '200g', preco: '8,90', avaliacao: '5.0', imagem: imgPirulito },
        { id: 6, tag: null, nome: 'Kit presente doce', peso: '800g', preco: '89,90', avaliacao: '5.0', imagem: imgDocesS },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.localizacaoContainer}>
                    <Ionicons name="location-sharp" size={16} color="#D9298B" />
                    <View style={styles.localizacaoTexto}>
                        <Text style={styles.entregarEm}>Entregar em</Text>
                        <Text style={styles.endereco}>Rua Barão do rio branco, 233</Text>
                    </View>
                </View>
                <View style={styles.headerBotoes}>
                    <Pressable onPress={() => navigation.navigate('CadastroP')} style={styles.iconBotaoTop}><Ionicons name="add-circle" size={24} color="#D9298B" /></Pressable>
                    <Pressable onPress={() => navigation.navigate('Perfil')} style={styles.iconBotaoTop}><Ionicons name="person-outline" size={24} color="#555" /></Pressable>
                    <Pressable onPress={() => navigation.navigate('Carrinho')} style={styles.iconBotaoTop}><Ionicons name="cart-outline" size={24} color="#555" /></Pressable>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* BARRA DE PESQUISA */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search-outline" size={20} color="#888" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Buscar doces, chocolates..."
                        value={busca}
                        onChangeText={setBusca}
                    />
                </View>

                {/* BANNER PRINCIPAL */}
                <View style={styles.bannerContainer}>
                    <Image source={imgB} style={styles.bannerImage} />
                </View>

                {/* RECURSOS / INFO BADGES */}
                <View style={styles.infoBadgesContainer}>
                    <View style={[styles.badge, { backgroundColor: '#FADAE8' }]}>
                        <Text style={[styles.badgeTitle, { color: '#D9298B' }]}>Entrega grátis</Text>
                        <Text style={styles.badgeSub}>A partir de R$ 39</Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: '#FCEFD2' }]}>
                        <Text style={[styles.badgeTitle, { color: '#F2BE5C' }]}>Top qualidade</Text>
                        <Text style={styles.badgeSub}>Garantida</Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: '#FADAE8' }]}>
                        <Text style={[styles.badgeTitle, { color: '#D9298B' }]}>Promoções</Text>
                        <Text style={styles.badgeSub}>Todo dia</Text>
                    </View>
                </View>

                {/* SEÇÃO CATEGORIAS */}
                <Text style={styles.secaoTitulo}>Categorias HOME</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriasScroll}
                >
                    {categorias.map((cat) => {
                        const isAtivo = cat.id === categoriaAtivaId;

                        return (
                            <Pressable
                                key={cat.id}
                                onPress={() => {
                                    setCategoriaAtivaId(cat.id);

                                    if (cat.id === 2) {
                                        navigation.navigate("SessaoChocolates");
                                    }
                                    if (cat.id === 3) {
                                        navigation.navigate("SessaoPirulitos");
                                    }
                                    if (cat.id === 4) {
                                        navigation.navigate("SessaoGomas");
                                    }
                                     if (cat.id === 5) {
                                        navigation.navigate("SessaoBalas");
                                    }
                                }}
                                style={({ pressed }) => [
                                    styles.categoriaCardContainer,
                                    { opacity: pressed ? 0.75 : 1 }
                                ]}
                            >
                                <View
                                    style={[
                                        styles.categoriaIconCard,
                                        isAtivo && styles.categoriaAtiva
                                    ]}
                                >
                                    <Text style={{ fontSize: 20 }}>
                                        {cat.icone}
                                    </Text>
                                </View>

                                <Text
                                    style={[
                                        styles.categoriaTexto,
                                        isAtivo && styles.categoriaTextoAtivo
                                    ]}
                                >
                                    {cat.nome}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                {/* SEÇÃO DESTAQUES */}
                <View style={styles.margem}>
                    <Text style={styles.secaoTitulo}>Destaques</Text>
                    <View style={styles.produtosGrid}>
                        {destaques.map((produto) => (
                            <ProdutoCard key={produto.id} item={produto} />
                        ))}
                    </View>
                </View>

                {/* SEÇÃO TODOS OS PRODUTOS */}
                <View style={styles.margem}>
                    <Text style={styles.secaoTitulo}>Todos os produtos</Text>
                    <View style={styles.produtosGrid}>
                        {todosProdutos.map((produto) => (
                            <ProdutoCard key={produto.id} item={produto} />
                        ))}
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F4EB',
        paddingTop: 40,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 10,
    },
    localizacaoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    localizacaoTexto: {
        marginLeft: 5,
    },
    entregarEm: {
        fontSize: 10,
        color: '#888',
    },
    endereco: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333',
    },
    headerBotoes: {
        flexDirection: 'row',
    },
    iconBotaoTop: {
        marginLeft: 12,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 15,
        borderRadius: 20,
        paddingHorizontal: 15,
        height: 45,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        height: '100%',
        fontSize: 14,
    },
    bannerContainer: {
        marginHorizontal: 15,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 15,
    },
    bannerImage: {
        width: '100%',
        height: 170,
        backgroundColor: '#ddd',
    },
    infoBadgesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    badge: {
        flex: 1,
        marginHorizontal: 4,
        borderRadius: 12,
        padding: 8,
        alignItems: 'center',
    },
    badgeTitle: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    badgeSub: {
        fontSize: 9,
        color: '#666',
        marginTop: 2,
    },
    secaoTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginLeft: 15,
        marginBottom: 10,
    },
    tituloLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingRight: 15,
        marginTop: 10,
    },
    verTodos: {
        color: '#D9298B',
    },
    categoriasScroll: {
        paddingLeft: 15,
        paddingRight: 15,
        marginBottom: 20,
        flexDirection: 'row',
    },
    categoriaCardContainer: {
        alignItems: 'center',
        marginRight: 20,
    },
    categoriaIconCard: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 6,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    categoriaAtiva: {
        backgroundColor: '#D9298B',
    },
    categoriaTexto: {
        fontSize: 12,
        color: '#777',
        fontWeight: '600',
    },
    categoriaTextoAtivo: {
        color: '#D9298B',
        fontWeight: 'bold',
    },
    margem: {
        marginBottom: 10,
    },
    produtosGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
});