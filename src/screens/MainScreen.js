import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getProfile, getAllBudgets } from '../db';

const MainScreen = ({ navigation }) => {
    const [budgets, setBudgets] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const loadData = async () => {
        try {
            // Verifica se o perfil existe para decidir se fica na tela ou volta ao Welcome
            const storedProfile = await getProfile();
            if (!storedProfile) {
                navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
                return;
            }
            const storedBudgets = await getAllBudgets();
            setBudgets(storedBudgets);
        } catch (error) {
            console.error("Erro ao carregar dados na MainScreen:", error);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadData();
        }, [])
    );

    const renderBudgetItem = ({ item }) => {
        const scheduledDate = item.scheduled_at
            ? new Date(item.scheduled_at).toLocaleDateString()
            : "Não agendado";

        let calendarStatusColor = '#829ab1'; // default
        if (item.status === 'confirmed') {
            calendarStatusColor = '#4CAF50'; // Green for confirmed
        } else if (item.status === 'draft') {
            calendarStatusColor = '#FFC107'; // Yellow for draft
        }

        return (
            <TouchableOpacity
                style={styles.projectCard}
                onPress={() => navigation.navigate('BudgetDetail', { budgetId: item.id, budgetTitle: item.title })}
            >
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardTotalValue}>{`R$ ${item.grand_total.toFixed(2)}`}</Text>

                <View style={styles.cardDetails}>
                    <Text style={styles.cardCreationDate}>Criado em: {new Date(item.created_at).toLocaleDateString()}</Text>
                    {item.scheduled_at && (
                        <View style={styles.scheduledDateContainer}>
                            <View style={[styles.calendarStatusIndicator, { backgroundColor: calendarStatusColor }]} />
                            <Text style={styles.cardScheduledDate}>Agendado: {scheduledDate}</Text>
                        </View>
                    )}
                </View>

                {item.client_name ? <Text style={styles.cardClient}>Cliente: {item.client_name}</Text> : null}
            </TouchableOpacity>
        );
    };

    const filteredBudgets = budgets.filter(budget =>
        budget.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (budget.client_name && budget.client_name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar orçamentos..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
            />

            <FlatList
                contentContainerStyle={styles.listContentContainer}
                data={filteredBudgets}
                keyExtractor={item => item.id.toString()}
                renderItem={renderBudgetItem}
                ListHeaderComponent={<Text style={styles.mainTitle}>Meus Orçamentos</Text>}
                ListEmptyComponent={
                    <View style={styles.noProjectsContainer}>
                        <Text style={styles.noProjectsText}>Nenhum orçamento encontrado.</Text>
                        <Text style={styles.noProjectsSubText}>Clique no '+' para adicionar seu primeiro orçamento.</Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateBudget')}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchInput: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#d9e2ec',
        fontSize: 16,
        color: '#334e68',
        marginHorizontal: 20,
        marginTop: 15,
        marginBottom: 10,
    },
    listContentContainer: {
        paddingHorizontal: 20,
        paddingBottom: 80, // Add padding to the bottom
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 20,
        marginTop: 10,
    },
    noProjectsContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
        backgroundColor: '#fff',
        borderRadius: 16,
    },
    noProjectsText: {
        fontSize: 18,
        color: '#486581',
        marginBottom: 5,
    },
    noProjectsSubText: {
        fontSize: 14,
        color: '#627d98',
    },
    projectCard: {
        backgroundColor: '#fff',
        padding: 18,
        borderRadius: 16,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 8,
    },
    cardTotalValue: {
        fontSize: 18,
        fontWeight: '600',
        color: '#334e68',
        marginBottom: 10,
    },
    cardDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eef2f7',
        paddingTop: 10,
        marginTop: 10,
    },
    cardCreationDate: {
        fontSize: 13,
        color: '#829ab1',
    },
    scheduledDateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    calendarStatusIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 7,
    },
    cardScheduledDate: {
        fontSize: 13,
        color: '#829ab1',
        fontWeight: '600',
    },
    cardClient: {
        fontSize: 14,
        color: '#627d98',
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#eef2f7',
        paddingTop: 10,
    },
    fab: {
        position: 'absolute',
        bottom: 20, // Adjusted position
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

export default MainScreen;