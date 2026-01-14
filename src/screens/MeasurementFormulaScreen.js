import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getMeasurementFormulas, deleteMeasurementFormula } from '../db';

const MeasurementFormulaScreen = ({ navigation }) => {
    const [formulas, setFormulas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadFormulas = async () => {
        setIsLoading(true);
        try {
            const fetchedFormulas = await getMeasurementFormulas();
            setFormulas(fetchedFormulas);
        } catch (error) {
            console.error("Erro ao carregar fórmulas de medida:", error);
            Alert.alert("Erro", "Não foi possível carregar as fórmulas de medida.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadFormulas();
        }, [])
    );

    const handleAddFormula = () => {
        navigation.navigate('MeasurementFormulaForm');
    };

    const handleEditFormula = (formula) => {
        navigation.navigate('MeasurementFormulaForm', { formula: formula });
    };

    const handleDeleteFormula = async (formulaId) => {
        Alert.alert(
            "Apagar Fórmula de Medida",
            "Tem certeza que deseja apagar esta fórmula? Esta ação não pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Apagar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteMeasurementFormula(formulaId);
                            Alert.alert("Sucesso", "Fórmula apagada com sucesso.");
                            loadFormulas(); // Reload list
                        } catch (error) {
                            console.error("Erro ao apagar fórmula:", error);
                            Alert.alert("Erro", "Não foi possível apagar a fórmula.");
                        }
                    }
                }
            ]
        );
    };

    const renderFormulaItem = ({ item }) => (
        <TouchableOpacity style={styles.formulaCard} onPress={() => handleEditFormula(item)}>
            <View style={styles.formulaDetails}>
                <Text style={styles.formulaName}>{item.name}</Text>
                <Text style={styles.formulaJson}>{item.formula_json}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDeleteFormula(item.id)} style={styles.deleteButton}>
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
            <FlatList
                data={formulas}
                keyExtractor={item => item.id.toString()}
                renderItem={renderFormulaItem}
                ListEmptyComponent={<Text style={styles.noFormulasText}>Nenhuma fórmula de medida encontrada.</Text>}
                contentContainerStyle={styles.listContentContainer}
            />

            <TouchableOpacity style={styles.fab} onPress={handleAddFormula}>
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
    listContentContainer: {
        paddingVertical: 10,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    formulaCard: {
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
    formulaDetails: {
        flex: 1,
    },
    formulaName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#102a43',
    },
    formulaJson: {
        fontSize: 14,
        color: '#627d98',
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
    noFormulasText: {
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

export default MeasurementFormulaScreen;