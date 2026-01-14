import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { getBudget, deleteBudget, updateBudget, removeBudgetItem, removeBudgetObservation, getProfile } from '../db';
import { useFocusEffect } from '@react-navigation/native';
import { calculateBudgetTotals } from '../utils/budgetCalculator';
import { generateAndSharePdf } from '../utils/pdfGenerator';

const BudgetDetailScreen = ({ navigation, route }) => {
    const { budgetId } = route.params;
    const [budget, setBudget] = useState(null);
    const [profile, setProfile] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const fetchedBudget = await getBudget(budgetId);
            const fetchedProfile = await getProfile();
            if (fetchedBudget && fetchedProfile) {
                const { grand_total, items: calculatedItems } = calculateBudgetTotals(fetchedBudget);
                setBudget({ ...fetchedBudget, grand_total, items: calculatedItems });
                setProfile(fetchedProfile);
                await updateBudget(budgetId, { grand_total: grand_total });
            } else {
                 setBudget(null);
                 setProfile(null);
            }
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            Alert.alert("Erro", "Não foi possível carregar os detalhes do orçamento ou perfil.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadData();
        }, [])
    );

    const handleAddItem = () => {
        navigation.navigate('BudgetItemForm', { budgetId: budgetId });
    };

    const handleEditItem = (item) => {
        navigation.navigate('BudgetItemForm', { budgetId: budgetId, item: item });
    };

    const handleRemoveItem = async (itemId) => {
        Alert.alert(
            "Remover Item",
            "Tem certeza que deseja remover este item do orçamento?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Remover",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await removeBudgetItem(itemId);
                            Alert.alert("Sucesso", "Item removido com sucesso.");
                            loadData(); // Reload all data to update totals
                        } catch (error) {
                            console.error("Erro ao remover item:", error);
                            Alert.alert("Erro", "Não foi possível remover o item.");
                        }
                    }
                }
            ]
        );
    };

    const handleAddObservation = () => {
        navigation.navigate('BudgetObservationForm', { budgetId: budgetId });
    };

    const handleEditObservation = (observation) => {
        navigation.navigate('BudgetObservationForm', { budgetId: budgetId, observation: observation });
    };

    const handleRemoveObservation = async (obsId) => {
        Alert.alert(
            "Remover Observação",
            "Tem certeza que deseja remover esta observação?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Remover",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await removeBudgetObservation(obsId);
                            Alert.alert("Sucesso", "Observação removida com sucesso.");
                            loadData(); // Reload all data
                        } catch (error) {
                            console.error("Erro ao remover observação:", error);
                            Alert.alert("Erro", "Não foi possível remover a observação.");
                        }
                    }
                }
            ]
        );
    };

    const handleGeneratePdf = async () => {
        if (!budget || !profile) {
            Alert.alert("Erro", "Dados do orçamento ou perfil não carregados.");
            return;
        }
        await generateAndSharePdf(budget, profile);
    };

    const handleDeleteBudget = async () => {
        Alert.alert(
            "Apagar Orçamento",
            "Tem certeza que deseja apagar este orçamento? Esta ação não pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Apagar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteBudget(budgetId);
                            Alert.alert("Sucesso", "Orçamento apagado com sucesso.");
                            navigation.goBack();
                        } catch (error) {
                            console.error("Erro ao apagar orçamento:", error);
                            Alert.alert("Erro", "Não foi possível apagar o orçamento.");
                        }
                    }
                }
            ]
        );
    };

    const handleEditBudget = () => {
        navigation.navigate('EditBudgetDetails', { budgetId: budgetId });
    };

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#334e68" />
            </View>
        );
    }

    if (!budget || !profile) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Orçamento não encontrado ou perfil não carregado.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{budget.title}</Text>
                {budget.client_name && <Text style={styles.client}>Cliente: {budget.client_name}</Text>}
                {budget.grand_total !== undefined && (
                    <Text style={styles.total}>Total: R$ {budget.grand_total.toFixed(2)}</Text>
                )}
                <Text style={styles.status}>Status: {budget.status}</Text>
                <Text style={styles.date}>Criado em: {new Date(budget.created_at).toLocaleDateString()}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Itens do Orçamento</Text>
                {budget.items && budget.items.length > 0 ? (
                    budget.items.map((item, index) => (
                        <TouchableOpacity key={item.id} onPress={() => handleEditItem(item)} style={styles.itemRow}>
                            <View style={styles.itemDetails}>
                                <Text style={styles.itemText}>{item.title} ({item.quantity} {item.unit})</Text>
                                {item.subtotal !== undefined && <Text style={styles.itemSubtotal}>R$ {item.subtotal.toFixed(2)}</Text>}
                            </View>
                            <TouchableOpacity onPress={() => handleRemoveItem(item.id)} style={styles.removeItemButton}>
                                <Text style={styles.removeItemButtonText}>X</Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))
                ) : (
                    <Text style={styles.noDataText}>Nenhum item adicionado.</Text>
                )}
                 <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
                    <Text style={styles.addButtonText}>Adicionar Item</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Observações</Text>
                {budget.observations && budget.observations.length > 0 ? (
                    budget.observations.map((obs) => (
                        <TouchableOpacity key={obs.id} onPress={() => handleEditObservation(obs)} style={styles.observationRow}>
                            <View style={styles.observationDetails}>
                                <Text style={styles.observationText}>{obs.text} {obs.is_internal ? '(Interna)' : ''}</Text>
                            </View>
                            <TouchableOpacity onPress={() => handleRemoveObservation(obs.id)} style={styles.removeObservationButton}>
                                <Text style={styles.removeObservationButtonText}>X</Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))
                ) : (
                    <Text style={styles.noDataText}>Nenhuma observação.</Text>
                )}
                 <TouchableOpacity style={styles.addButton} onPress={handleAddObservation}>
                    <Text style={styles.addButtonText}>Adicionar Observação</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.actionButton, styles.editButton]} onPress={handleEditBudget}>
                    <Text style={styles.actionButtonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.pdfButton]} onPress={handleGeneratePdf}>
                    <Text style={styles.actionButtonText}>Gerar PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={handleDeleteBudget}>
                    <Text style={styles.actionButtonText}>Apagar Orçamento</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        padding: 20,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontSize: 18,
        color: '#e53e3e',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 5,
    },
    client: {
        fontSize: 18,
        color: '#486581',
        marginBottom: 5,
    },
    total: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#334e68',
        marginTop: 10,
    },
    status: {
        fontSize: 16,
        color: '#627d98',
        marginTop: 5,
    },
    date: {
        fontSize: 14,
        color: '#829ab1',
        marginTop: 5,
    },
    section: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eef2f7',
        paddingBottom: 10,
    },
    itemContainer: { // This is the old itemContainer
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f4f8',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f4f8',
    },
    itemDetails: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: 10,
    },
    itemText: {
        fontSize: 16,
        color: '#334e68',
        flexShrink: 1,
    },
    itemSubtotal: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#486581',
        marginLeft: 10,
    },
    removeItemButton: {
        backgroundColor: '#e53e3e',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
    },
    removeItemButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    observationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f4f8',
    },
    observationDetails: {
        flex: 1,
        marginRight: 10,
    },
    removeObservationButton: {
        backgroundColor: '#e53e3e',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
    },
    removeObservationButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    observationContainer: {
        paddingVertical: 5,
    },
    observationText: {
        fontSize: 16,
        color: '#334e68',
    },
    noDataText: {
        fontStyle: 'italic',
        color: '#829ab1',
        marginBottom: 10,
    },
    addButton: {
        backgroundColor: '#d9e2ec',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 15,
    },
    addButtonText: {
        color: '#334e68',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 20,
        marginBottom: 40,
    },
    actionButton: {
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 5,
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    editButton: {
        backgroundColor: '#334e68',
    },
    pdfButton: { // NEW STYLE
        backgroundColor: '#28a745', // Green color for PDF
    },
    deleteButton: {
        backgroundColor: '#e53e3e',
    },
});

export default BudgetDetailScreen;