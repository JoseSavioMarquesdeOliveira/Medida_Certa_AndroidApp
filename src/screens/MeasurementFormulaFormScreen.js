import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { addMeasurementFormula, updateMeasurementFormula, getProfile } from '../db';

const MeasurementFormulaFormScreen = ({ navigation, route }) => {
    const { formula: existingFormula } = route.params || {};

    const [profileId, setProfileId] = useState(null);
    const [name, setName] = useState(existingFormula?.name || '');
    const [formulaJson, setFormulaJson] = useState(existingFormula?.formula_json || '');

    const isEditing = !!existingFormula;

    useEffect(() => {
        navigation.setOptions({ title: isEditing ? 'Editar Fórmula' : 'Adicionar Fórmula' });
        const loadProfile = async () => {
            const profile = await getProfile();
            if (profile) {
                setProfileId(profile.id);
            } else {
                Alert.alert('Erro', 'Perfil do usuário não encontrado. Por favor, configure seu perfil.');
                navigation.goBack();
            }
        };
        loadProfile();
    }, [isEditing]);

    const handleSave = async () => {
        if (!name.trim() || !formulaJson.trim()) {
            Alert.alert('Campos Obrigatórios', 'Por favor, preencha o nome e a fórmula.');
            return;
        }
        if (!profileId) {
            Alert.alert('Erro', 'Perfil do usuário não carregado.');
            return;
        }

        const formulaData = {
            profile_id: profileId,
            name,
            formula_json: formulaJson,
        };

        try {
            if (isEditing) {
                await updateMeasurementFormula(existingFormula.id, formulaData);
                Alert.alert('Sucesso', 'Fórmula atualizada com sucesso.');
            } else {
                await addMeasurementFormula(formulaData);
                Alert.alert('Sucesso', 'Fórmula adicionada com sucesso.');
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar fórmula:", error);
            Alert.alert('Erro', 'Não foi possível salvar a fórmula.');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Nome da Fórmula *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Área Retangular"
                    placeholderTextColor="#999"
                    value={name}
                    onChangeText={setName}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Fórmula (JSON ou texto simples) *</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Ex: {'operation': 'multiply', 'operands': ['width', 'height']}"
                    placeholderTextColor="#999"
                    value={formulaJson}
                    onChangeText={setFormulaJson}
                    multiline
                    numberOfLines={6}
                    textAlignVertical="top"
                />
                <Text style={styles.hintText}>
                    Para a versão inicial, utilize texto simples como "width * height".
                    Futuramente, a criação será visual por blocos.
                </Text>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{isEditing ? 'Atualizar Fórmula' : 'Adicionar Fórmula'}</Text>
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
        minHeight: 120,
    },
    hintText: {
        fontSize: 12,
        color: '#627d98',
        marginTop: 5,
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

export default MeasurementFormulaFormScreen;