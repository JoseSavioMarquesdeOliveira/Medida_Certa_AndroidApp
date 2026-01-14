import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { createDraftBudget, getProfile, updateBudget } from '../db';

const CreateBudgetScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [clientName, setClientName] = useState('');
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const loadProfile = async () => {
            const storedProfile = await getProfile();
            setProfile(storedProfile);
        };
        loadProfile();
    }, []);

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira um título para o orçamento.');
            return;
        }

        if (!profile) {
            Alert.alert('Erro', 'Perfil não encontrado. Reinicie o aplicativo.');
            return;
        }

        try {
            const newBudgetId = await createDraftBudget(title, profile.id);
            if (clientName.trim()) {
                await updateBudget(newBudgetId, { client_name: clientName });
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao criar rascunho do orçamento:", error);
            Alert.alert('Erro', 'Não foi possível criar o rascunho do orçamento.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Novo Orçamento</Text>

            <TextInput
                style={styles.input}
                placeholder="Título do Orçamento *"
                placeholderTextColor="#999"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Nome do Cliente"
                placeholderTextColor="#999"
                value={clientName}
                onChangeText={setClientName}
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Criar Rascunho</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 20,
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
        marginBottom: 15,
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

export default CreateBudgetScreen;
