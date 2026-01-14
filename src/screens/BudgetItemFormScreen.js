import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { addBudgetItem, updateBudgetItem } from '../db';

const BudgetItemFormScreen = ({ navigation, route }) => {
    const { budgetId, item: existingItem } = route.params;

    const [title, setTitle] = useState(existingItem?.title || '');
    const [description, setDescription] = useState(existingItem?.description || '');
    const [type, setType] = useState(existingItem?.type || 'service'); // 'service' or 'product'
    const [unit, setUnit] = useState(existingItem?.unit || '');
    const [quantity, setQuantity] = useState(existingItem?.quantity?.toString() || '');
    const [unitPrice, setUnitPrice] = useState(existingItem?.unit_price?.toString() || '');
    const [priceType, setPriceType] = useState(existingItem?.price_type || 'per_unit');
    const [itemDiscountValue, setItemDiscountValue] = useState(existingItem?.item_discount_value?.toString() || '0');
    const [itemDiscountType, setItemDiscountType] = useState(existingItem?.item_discount_type || 'percentage');

    const isEditing = !!existingItem;

    useEffect(() => {
        navigation.setOptions({ title: isEditing ? 'Editar Item' : 'Adicionar Item' });
    }, [isEditing]);

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira um título para o item.');
            return;
        }
        if (!quantity.trim() || isNaN(parseFloat(quantity))) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira uma quantidade válida.');
            return;
        }

        const itemData = {
            budget_id: budgetId,
            type,
            title,
            description,
            unit,
            quantity: parseFloat(quantity),
            unit_price: parseFloat(unitPrice) || 0,
            price_type: priceType,
            measurements_json: null, // Placeholder for future custom measurements
            item_discount_type: itemDiscountType,
            item_discount_value: parseFloat(itemDiscountValue) || 0,
            subtotal: 0, // Will be calculated by the budget calculator
        };

        try {
            if (isEditing) {
                await updateBudgetItem(existingItem.id, itemData);
                Alert.alert('Sucesso', 'Item atualizado com sucesso.');
            } else {
                await addBudgetItem(budgetId, itemData);
                Alert.alert('Sucesso', 'Item adicionado com sucesso.');
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar item:", error);
            Alert.alert('Erro', 'Não foi possível salvar o item.');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Título do Item *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Instalação de piso"
                    placeholderTextColor="#999"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Descrição</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Detalhes adicionais"
                    placeholderTextColor="#999"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tipo</Text>
                <View style={styles.radioGroup}>
                    <TouchableOpacity
                        style={[styles.radioButton, type === 'service' && styles.radioButtonSelected]}
                        onPress={() => setType('service')}
                    >
                        <Text style={[styles.radioText, type === 'service' && styles.radioTextSelected]}>Serviço</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.radioButton, type === 'product' && styles.radioButtonSelected]}
                        onPress={() => setType('product')}
                    >
                        <Text style={[styles.radioText, type === 'product' && styles.radioTextSelected]}>Produto</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Unidade (Opcional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: m², un, h"
                    placeholderTextColor="#999"
                    value={unit}
                    onChangeText={setUnit}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Quantidade *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 10.5"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={quantity}
                    onChangeText={setQuantity}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Preço Unitário</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 50.00"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={unitPrice}
                    onChangeText={setUnitPrice}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tipo de Preço</Text>
                <View style={styles.radioGroup}>
                    <TouchableOpacity
                        style={[styles.radioButton, priceType === 'per_unit' && styles.radioButtonSelected]}
                        onPress={() => setPriceType('per_unit')}
                    >
                        <Text style={[styles.radioText, priceType === 'per_unit' && styles.radioTextSelected]}>Por Unidade</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.radioButton, priceType === 'fixed' && styles.radioButtonSelected]}
                        onPress={() => setPriceType('fixed')}
                    >
                        <Text style={[styles.radioText, priceType === 'fixed' && styles.radioTextSelected]}>Fixo</Text>
                    </TouchableOpacity>
                     <TouchableOpacity
                        style={[styles.radioButton, priceType === 'tbd' && styles.radioButtonSelected]}
                        onPress={() => setPriceType('tbd')}
                    >
                        <Text style={[styles.radioText, priceType === 'tbd' && styles.radioTextSelected]}>A Combinar</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Valor do Desconto</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 10 (valor ou percentual)"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={itemDiscountValue}
                    onChangeText={setItemDiscountValue}
                />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tipo de Desconto</Text>
                <View style={styles.radioGroup}>
                    <TouchableOpacity
                        style={[styles.radioButton, itemDiscountType === 'percentage' && styles.radioButtonSelected]}
                        onPress={() => setItemDiscountType('percentage')}
                    >
                        <Text style={[styles.radioText, itemDiscountType === 'percentage' && styles.radioTextSelected]}>Percentual (%)</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.radioButton, itemDiscountType === 'fixed' && styles.radioButtonSelected]}
                        onPress={() => setItemDiscountType('fixed')}
                    >
                        <Text style={[styles.radioText, itemDiscountType === 'fixed' && styles.radioTextSelected]}>Valor Fixo (R$)</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{isEditing ? 'Atualizar Item' : 'Adicionar Item'}</Text>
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

export default BudgetItemFormScreen;