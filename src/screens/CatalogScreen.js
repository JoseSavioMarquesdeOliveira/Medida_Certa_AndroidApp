import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, TouchableOpacity, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCatalogItems, deleteCatalogItem } from '../db';

const CatalogScreen = ({ navigation }) => {
    const [catalogItems, setCatalogItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState(null); // 'service', 'product', 'observation'

    const loadCatalogItems = async () => {
        setIsLoading(true);
        try {
            const items = await getCatalogItems(filterType);
            setCatalogItems(items);
        } catch (error) {
            console.error("Erro ao carregar itens do catálogo:", error);
            Alert.alert("Erro", "Não foi possível carregar os itens do catálogo.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadCatalogItems();
        }, [filterType]) // Reload when filterType changes
    );

    const handleAddItem = () => {
        navigation.navigate('CatalogItemForm');
    };

    const handleEditItem = (item) => {
        navigation.navigate('CatalogItemForm', { item: item });
    };

    const handleDeleteItem = async (itemId) => {
        Alert.alert(
            "Apagar Item do Catálogo",
            "Tem certeza que deseja apagar este item do catálogo? Esta ação não pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Apagar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteCatalogItem(itemId);
                            Alert.alert("Sucesso", "Item do catálogo apagado com sucesso.");
                            loadCatalogItems(); // Reload list
                        } catch (error) {
                            console.error("Erro ao apagar item do catálogo:", error);
                            Alert.alert("Erro", error.message || "Não foi possível apagar o item do catálogo.");
                        }
                    }
                }
            ]
        );
    };

    const filteredItems = catalogItems.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const renderCatalogItem = ({ item }) => (
        <TouchableOpacity style={styles.catalogItemCard} onPress={() => handleEditItem(item)}>
            {item.photo_uri && <Image source={{ uri: item.photo_uri }} style={styles.itemPhoto} />}
            <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                {item.unit && <Text style={styles.itemUnit}>{item.unit}</Text>}
                {item.unit_price !== undefined && item.unit_price !== null && (
                    <Text style={styles.itemPrice}>R$ {item.unit_price.toFixed(2)}</Text>
                )}
                {item.description && <Text style={styles.itemDescription}>{item.description}</Text>}
            </View>
            <TouchableOpacity onPress={() => handleDeleteItem(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>X</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#334e68" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar itens do catálogo..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
            />

            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === null && styles.filterButtonSelected]}
                    onPress={() => setFilterType(null)}
                >
                    <Text style={[styles.filterButtonText, filterType === null && styles.filterButtonTextSelected]}>Todos</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'service' && styles.filterButtonSelected]}
                    onPress={() => setFilterType('service')}
                >
                    <Text style={[styles.filterButtonText, filterType === 'service' && styles.filterButtonTextSelected]}>Serviços</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'product' && styles.filterButtonSelected]}
                    onPress={() => setFilterType('product')}
                >
                    <Text style={[styles.filterButtonText, filterType === 'product' && styles.filterButtonTextSelected]}>Produtos</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'observation' && styles.filterButtonSelected]}
                    onPress={() => setFilterType('observation')}
                >
                    <Text style={[styles.filterButtonText, filterType === 'observation' && styles.filterButtonTextSelected]}>Obs.</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredItems}
                keyExtractor={item => item.id.toString()}
                renderItem={renderCatalogItem}
                ListEmptyComponent={<Text style={styles.noItemsText}>Nenhum item no catálogo.</Text>}
            />

            <TouchableOpacity style={styles.fab} onPress={handleAddItem}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        padding: 10,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchInput: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#d9e2ec',
        fontSize: 16,
        color: '#334e68',
        marginBottom: 10,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 5,
        borderWidth: 1,
        borderColor: '#d9e2ec',
    },
    filterButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 10,
        alignItems: 'center',
    },
    filterButtonSelected: {
        backgroundColor: '#334e68',
    },
    filterButtonText: {
        fontSize: 14,
        color: '#334e68',
        fontWeight: 'bold',
    },
    filterButtonTextSelected: {
        color: '#fff',
    },
    catalogItemCard: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    itemPhoto: {
        width: 60,
        height: 60,
        borderRadius: 10,
        marginRight: 10,
        backgroundColor: '#eef2f7', // Placeholder background
    },
    itemDetails: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#102a43',
    },
    itemUnit: {
        fontSize: 14,
        color: '#627d98',
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#334e68',
    },
    itemDescription: {
        fontSize: 13,
        color: '#486581',
        marginTop: 5,
    },
    deleteButton: {
        backgroundColor: '#e53e3e',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        marginLeft: 10,
    },
    deleteButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    noItemsText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#627d98',
    },
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#334e68',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
    },
    fabText: {
        color: '#fff',
        fontSize: 30,
        lineHeight: 32,
    },
});

export default CatalogScreen;