import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { addProject } from '../db';

const CreateProjectScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [client, setClient] = useState('');

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira um título para o projeto.');
            return;
        }

        const newProject = {
            title,
            client,
            date: new Date().toISOString(),
            status: 'Em andamento', // Status padrão
        };

        try {
            await addProject(newProject);
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar projeto:", error);
            Alert.alert('Erro', 'Não foi possível salvar o projeto.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Novo Projeto</Text>

            <TextInput
                style={styles.input}
                placeholder="Título do Projeto *"
                placeholderTextColor="#999"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Nome do Cliente"
                placeholderTextColor="#999"
                value={client}
                onChangeText={setClient}
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Salvar Projeto</Text>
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

export default CreateProjectScreen;
