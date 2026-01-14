import React, { useState } from 'react';
import {
    View, Text, TextInput, StyleSheet, ScrollView,
    TouchableOpacity, Image, Platform, Alert
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { saveProfile } from '../../src/db';

const ConfigScreen = ({ navigation }) => {
    const [logo, setLogo] = useState(null);
    const [company, setCompany] = useState('');
    const [owner, setOwner] = useState('');
    const [profession, setProfession] = useState('');
    const [phone, setPhone] = useState('');

    const handlePhoneChange = (text) => {
        let value = text.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        if (value.length > 7) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else if (value.length > 2) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length > 0) {
            value = `(${value}`;
        }
        setPhone(value);
    };

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permissão necessária', 'Precisamos de permissão para acessar sua galeria.');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setLogo(result.assets[0].uri);
        }
    };
    
    const handleContinue = async () => {
        if (!owner.trim() || !profession.trim()) {
            Alert.alert('Campos Obrigatórios', 'Por favor, preencha seu nome e sua profissão.');
            return;
        }

        // Capitaliza a primeira letra da profissão
        const finalProfession = profession.charAt(0).toUpperCase() + profession.slice(1);

        const profileData = {
            company_name: company,
            user_name: owner,
            profession: finalProfession,
            contact_phone: phone,
            logo_uri: logo,
            contact_email: null, // Not in the form, so null for now
            cpf_cnpj: null, // Not in the form, so null for now
        };

        try {
            await saveProfile(profileData);
            Alert.alert('Sucesso!', 'Suas configurações foram salvas.');
            navigation.reset({
                index: 0,
                routes: [{ name: 'Main' }],
            });
        } catch (error) {
            console.error("Erro ao salvar configuração:", error);
            Alert.alert('Erro', 'Não foi possível salvar suas configurações.');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Configurações Iniciais</Text>
                <Text style={styles.headerSubtitle}>Vamos personalizar seu perfil</Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nome da Empresa</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Construções Silva"
                        placeholderTextColor="#999"
                        value={company}
                        onChangeText={setCompany}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Logo da Empresa</Text>
                    <TouchableOpacity style={styles.uploadContainer} onPress={pickImage}>
                        {logo ? (
                            <Image source={{ uri: logo }} style={styles.logoPreview} />
                        ) : (
                            <View style={styles.uploadBox}>
                                <Text style={styles.plus}>+</Text>
                                <Text style={styles.uploadText}>Adicionar</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nome do Responsável</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Seu nome completo"
                        placeholderTextColor="#999"
                        value={owner}
                        onChangeText={setOwner}
                    />
                </View>
                
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Profissão / Especialidade</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Pedreiro, Arquiteto..."
                        placeholderTextColor="#999"
                        value={profession}
                        onChangeText={setProfession}
                    />
                     
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Número de Contato</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="(00) 00000-0000"
                        placeholderTextColor="#999"
                        value={phone}
                        onChangeText={handlePhoneChange}
                        keyboardType="phone-pad"
                        maxLength={15}
                    />
                </View>

                {/* Temporary button for Measurement Formulas */}
                <TouchableOpacity style={styles.tempButton} onPress={() => navigation.navigate('MeasurementFormulas')}>
                    <Text style={styles.tempButtonText}>Gerenciar Fórmulas de Medida (TEMP)</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                    <Text style={styles.continueButtonText}>Continuar</Text>
                </TouchableOpacity>
            </View>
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
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    headerTitle: {
        marginTop: 30,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#102a43',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#627d98',
        marginTop: 5,
    },
    form: {
        width: '100%',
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
    uploadContainer: {
        alignItems: 'flex-start',
    },
    uploadBox: {
        width: 100,
        height: 100,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    plus: {
        fontSize: 30,
        color: '#486581',
    },
    uploadText: {
        fontSize: 14,
        color: '#486581',
        marginTop: 5,
    },
    logoPreview: {
        width: 100,
        height: 100,
        borderRadius: 16,
    },
    hintText: {
        fontSize: 12,
        color: '#627d98',
        marginTop: 5,
    },
    continueButton: {
        backgroundColor: '#334e68',
        padding: 16,
        borderRadius: 50,
        alignItems: 'center',
        marginTop: 20,
    },
    continueButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    tempButton: { // NEW STYLE
        backgroundColor: '#627d98',
        padding: 16,
        borderRadius: 50,
        alignItems: 'center',
        marginTop: 10,
    },
    tempButtonText: { // NEW STYLE
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ConfigScreen;