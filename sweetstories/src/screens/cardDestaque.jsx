import { View, Pressable, StyleSheet, Text, Image } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

const ProdutoCardD = ({ item }) => {
    const tagCores = {
        'Novidade': { bg: '#E2F2E4', text: '#4CAF50' },
        'Doce': { bg: '#E2F2E4', text: '#4CAF50' },
        'Mais vendidos': { bg: '#FADAE8', text: '#D9298B' },
        'Premium': { bg: '#FADAE8', text: '#D9298B' }
    };

    const coresAtuais = tagCores[item.tag] || { bg: '#FADAE8', text: '#D9298B' };

    return (
        <View style={styles.produtoCardVertical}>
            <View style={styles.imagemProdutoContainerVertical}>
                
                <Image 
                    source={item.imagem} 
                    style={styles.placeholderImagem}
                    resizeMode="cover"
                />
                
                {item.tag && (
                    <View style={[styles.tagProduto, { backgroundColor: coresAtuais.bg }]}>
                        <Text style={[styles.tagTexto, { color: coresAtuais.text }]}>{item.tag}</Text>
                    </View>
                )}

                <Pressable style={styles.favoritoBotao}>
                    <Ionicons name="heart-outline" size={16} color="#aaa" />
                </Pressable>
            </View>

            <View style={styles.produtoInfoVertical}>
                <Text style={styles.produtoNome}>{item.nome}</Text>

                <View style={styles.avaliacaoLinha}>

                    {[...Array(5)].map((_, i) => (
                        <Ionicons key={i} name="star" size={11} color="#F2BE5C" />
                    ))}
                    <Text style={styles.avaliacaoTexto}>({item.avaliacoes || 189})</Text>
                </View>

                <Text style={styles.produtoPeso}>{item.peso}</Text>

                <View style={styles.precoLinha}>
                    <Text style={styles.produtoPreco}>R$ {item.preco}</Text>
                    <Pressable style={styles.addBotao}>
                        <Text style={styles.addBotaoTexto}>+ Add</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
};

export default ProdutoCardD;

const styles = StyleSheet.create({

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
        fontSize: 12,
        fontWeight: 'bold',
    },
    categoriasScroll: {
        paddingLeft: 15,
        marginBottom: 20,
        flexDirection: 'row',
    },
    categoriaCardContainer: {
        alignItems: 'center',
        marginRight: 15,
    },
    categoriaIconCard: {
        width: 55,
        height: 55,
        borderRadius: 15,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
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
        fontSize: 11,
        color: '#777',
        fontWeight: '600',
    },
    categoriaTextoAtivo: {
        color: '#D9298B',
        fontWeight: 'bold',
    },
    destaquesScroll: {
        paddingLeft: 15,
        paddingBottom: 15,
    },
    produtoCardHorizontal: {
        width: 160,
        backgroundColor: '#fff',
        borderRadius: 15,
        marginRight: 15,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    imagemProdutoContainer: {
        width: '100%',
        height: 100,
        backgroundColor: '#f0f0f0',
        position: 'relative',
    },
    placeholderImagem: {
        width: '100%',
        height: '100%',
        backgroundColor: '#eadecc',
    },
    tagProduto: {
        position: 'absolute',
        top: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
    },
    tagTexto: {
        fontSize: 9,
        fontWeight: 'bold',
    },
    favoritoBotao: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#fff',
        padding: 4,
        borderRadius: 12,
        elevation: 1,
    },
    produtoInfo: {
        padding: 10,
    },
    produtoNome: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 2,
    },
    avaliacaoLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    avaliacaoTexto: {
        fontSize: 10,
        color: '#aaa',
        marginLeft: 4,
    },
    produtoPeso: {
        fontSize: 10,
        color: '#999',
        marginBottom: 8,
    },
    precoLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    produtoPreco: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#D9298B',
    },
    addBotao: {
        backgroundColor: '#D9298B',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    addBotaoTexto: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    produtosGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    produtoCardVertical: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 15,
        marginBottom: 15,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    imagemProdutoContainerVertical: {
        width: '100%',
        height: 110,
        backgroundColor: '#f0f0f0',
        position: 'relative',
    },
    produtoInfoVertical: {
        padding: 10,
    },
    navBarInferior: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingBottom: 5,
    },
    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    navTexto: {
        fontSize: 10,
        color: '#888',
        marginTop: 2,
    },
});