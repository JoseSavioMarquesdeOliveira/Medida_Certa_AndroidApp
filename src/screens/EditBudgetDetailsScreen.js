import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, StyleSheet, ScrollView,
    TouchableOpacity, Alert, ActivityIndicator, Switch
} from 'react-native';
import { getBudget, updateBudget, getProfile } from '../db';
import { useFocusEffect } from '@react-navigation/native';

const EditBudgetDetailsScreen = ({ navigation, route }) => {
    const { budgetId } = route.params;
    const [budget, setBudget] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [title, setTitle] = useState('');
    const [clientName, setClientName] = useState('');
    const [locationText, setLocationText] = useState('');
    const [totalDiscountType, setTotalDiscountType] = useState('percentage');
    const [totalDiscountValue, setTotalDiscountValue] = useState('0');
    const [profile, setProfile] = useState(null); // Needed to get profile_id for budget if it's new

    const loadBudgetDetails = async () => {
        setIsLoading(true);
        try {
            const fetchedBudget = await getBudget(budgetId);
            const fetchedProfile = await getProfile();
            if (fetchedBudget && fetchedProfile) {
                setBudget(fetchedBudget);
                setProfile(fetchedProfile);
                setTitle(fetchedBudget.title);
                setClientName(fetchedBudget.client_name || '');
                setLocationText(fetchedBudget.location_text || '');
                setTotalDiscountType(fetchedBudget.total_discount_type || 'percentage');
                setTotalDiscountValue(fetchedBudget.total_discount_value?.toString() || '0');
            } else {
                Alert.alert("Erro", "Orçamento não encontrado.");
                navigation.goBack();
            }
        } catch (error) {
            console.error("Erro ao carregar detalhes do orçamento:", error);
            Alert.alert("Erro", "Não foi possível carregar os detalhes do orçamento.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadBudgetDetails();
        }, [])
    );

    const handleSaveDetails = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'O título do orçamento é obrigatório.');
            return;
        }

        const updatedData = {
            title: title.trim(),
            client_name: clientName.trim() || null,
            location_text: locationText.trim() || null,
            total_discount_type: totalDiscountType,
            total_discount_value: parseFloat(totalDiscountValue) || 0,
        };

        try {
            await updateBudget(budgetId, updatedData);
            Alert.alert('Sucesso', 'Detalhes do orçamento atualizados.');
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar detalhes do orçamento:", error);
            Alert.alert('Erro', 'Não foi possível salvar os detalhes do orçamento.');
        }
    };

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#334e68" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Título do Orçamento *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Orçamento para Casa do Cliente X"
                    placeholderTextColor="#999"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Nome do Cliente</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: João da Silva"
                    placeholderTextColor="#999"
                    value={clientName}
                    onChangeText={setClientName}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Localização (Uso Interno)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Rua X, nº Y"
                    placeholderTextColor="#999"
                    value={locationText}
                    onChangeText={setLocationText}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Desconto Total</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Valor do desconto (ex: 10 ou 5.5)"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={totalDiscountValue}
                    onChangeText={setTotalDiscountValue}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tipo de Desconto</Text>
                <View style={styles.radioGroup}>
                    <TouchableOpacity
                        style={[styles.radioButton, totalDiscountType === 'percentage' && styles.radioButtonSelected]}
                        onPress={() => setTotalDiscountType('percentage')}
                    >
                        <Text style={[styles.radioText, totalDiscountType === 'percentage' && styles.radioTextSelected]}>Percentual (%)</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.radioButton, totalDiscountType === 'fixed' && styles.radioButtonSelected]}
                        onPress={() => setTotalDiscountType('fixed')}
                    >
                        <Text style={[styles.radioText, totalDiscountType === 'fixed' && styles.radioTextSelected]}>Valor Fixo (R$)</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSaveDetails}>
                <Text style={styles.saveButtonText}>Salvar Detalhes</Text>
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
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
    radioGroup: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        overflow: 'hidden',
    },
    radioButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    radioButtonSelected: {
        backgroundColor: '#334e68',
    },
    radioText: {
        fontSize: 16,
        color: '#334e68',
        fontWeight: '600',
    },
    radioTextSelected: {
        color: '#fff',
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

export default EditBudgetDetailsScreen;