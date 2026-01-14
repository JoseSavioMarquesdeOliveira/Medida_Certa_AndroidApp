import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView, Switch } from 'react-native';
import { addBudgetObservation, updateBudgetObservation } from '../db';

const BudgetObservationFormScreen = ({ navigation, route }) => {
    const { budgetId, observation: existingObservation } = route.params;

    const [text, setText] = useState(existingObservation?.text || '');
    const [isInternal, setIsInternal] = useState(existingObservation?.is_internal === 1);

    const isEditing = !!existingObservation;

    useEffect(() => {
        navigation.setOptions({ title: isEditing ? 'Editar Observação' : 'Adicionar Observação' });
    }, [isEditing]);

    const handleSave = async () => {
        if (!text.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira o texto da observação.');
            return;
        }

        const observationData = {
            budget_id: budgetId,
            text,
            is_internal: isInternal ? 1 : 0,
        };

        try {
            if (isEditing) {
                await updateBudgetObservation(existingObservation.id, observationData);
                Alert.alert('Sucesso', 'Observação atualizada com sucesso.');
            } else {
                await addBudgetObservation(budgetId, observationData);
                Alert.alert('Sucesso', 'Observação adicionada com sucesso.');
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar observação:", error);
            Alert.alert('Erro', 'Não foi possível salvar a observação.');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Observação *</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Ex: Prazo de entrega em 15 dias úteis."
                    placeholderTextColor="#999"
                    value={text}
                    onChangeText={setText}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                />
            </View>

            <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>Observação Interna (não visível ao cliente)</Text>
                <Switch
                    onValueChange={setIsInternal}
                    value={isInternal}
                    trackColor={{ false: "#d9e2ec", true: "#334e68" }}
                    thumbColor={isInternal ? "#fff" : "#f4f3f4"}
                />
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{isEditing ? 'Atualizar Observação' : 'Adicionar Observação'}</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    contentContainer: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#486581',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        fontSize: 16,
        color: '#334e68',
    },
    textArea: {
        minHeight: 100,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        marginBottom: 20,
    },
    switchLabel: {
        fontSize: 16,
        color: '#334e68',
        fontWeight: '600',
    },
    saveButton: {
        backgroundColor: '#334e68',
        padding: 16,
        borderRadius: 50,
        alignItems: 'center',
        marginTop: 20,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default BudgetObservationFormScreen;