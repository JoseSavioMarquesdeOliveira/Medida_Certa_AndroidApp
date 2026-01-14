import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, StyleSheet, ScrollView,
    TouchableOpacity, Image, Platform, Alert, ActivityIndicator
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getProfile, saveProfile } from '../db';
import { useFocusEffect } from '@react-navigation/native';

const ProfileScreen = ({ navigation }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [profileId, setProfileId] = useState(null);
    const [logoUri, setLogoUri] = useState(null);
    const [companyName, setCompanyName] = useState('');
    const [userName, setUserName] = useState('');
    const [profession, setProfession] = useState('');
    const [contactPhone, setContactPhone] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [cpfCnpj, setCpfCnpj] = useState('');

    const loadProfileData = async () => {
        setIsLoading(true);
        try {
            const fetchedProfile = await getProfile();
            if (fetchedProfile) {
                setProfileId(fetchedProfile.id);
                setLogoUri(fetchedProfile.logo_uri);
                setCompanyName(fetchedProfile.company_name);
                setUserName(fetchedProfile.user_name);
                setProfession(fetchedProfile.profession);
                setContactPhone(fetchedProfile.contact_phone);
                setContactEmail(fetchedProfile.contact_email);
                setCpfCnpj(fetchedProfile.cpf_cnpj);
            }
        } catch (error) {
            console.error("Erro ao carregar perfil:", error);
            Alert.alert("Erro", "Não foi possível carregar os dados do perfil.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadProfileData();
        }, [])
    );

    const handlePhoneChange = (text) => {
        let value = text.replace(/\D/g, '');
        // Basic formatting, could be more robust
        if (value.length > 11) value = value.slice(0, 11);
        if (value.length > 7) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else if (value.length > 2) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length > 0) {
            value = `(${value}`;
        }
        setContactPhone(value);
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
            setLogoUri(result.assets[0].uri);
        }
    };
    
    const handleSave = async () => {
        if (!userName.trim() || !profession.trim()) {
            Alert.alert('Campos Obrigatórios', 'Por favor, preencha seu nome e sua profissão.');
            return;
        }

        const finalProfession = profession.charAt(0).toUpperCase() + profession.slice(1);

        const profileData = {
            id: profileId, // Pass ID if updating
            company_name: companyName,
            user_name: userName,
            profession: finalProfession,
            contact_phone: contactPhone,
            contact_email: contactEmail,
            cpf_cnpj: cpfCnpj,
            logo_uri: logoUri,
        };

        try {
            await saveProfile(profileData);
            Alert.alert('Sucesso!', 'Seu perfil foi salvo.');
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar perfil:", error);
            Alert.alert('Erro', 'Não foi possível salvar seu perfil.');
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
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Editar Perfil</Text>
                <Text style={styles.headerSubtitle}>Atualize suas informações</Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nome da Empresa</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Construções Silva"
                        placeholderTextColor="#999"
                        value={companyName}
                        onChangeText={setCompanyName}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Logo da Empresa</Text>
                    <TouchableOpacity style={styles.uploadContainer} onPress={pickImage}>
                        {logoUri ? (
                            <Image source={{ uri: logoUri }} style={styles.logoPreview} />
                        ) : (
                            <View style={styles.uploadBox}>
                                <Text style={styles.plus}>+</Text>
                                <Text style={styles.uploadText}>Adicionar</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nome do Responsável *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Seu nome completo"
                        placeholderTextColor="#999"
                        value={userName}
                        onChangeText={setUserName}
                    />
                </View>
                
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Profissão / Especialidade *</Text>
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
                        value={contactPhone}
                        onChangeText={handlePhoneChange}
                        keyboardType="phone-pad"
                        maxLength={15}
                    />
                </View>

                 <View style={styles.inputGroup}>
                    <Text style={styles.label}>Email de Contato</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="seu@email.com"
                        placeholderTextColor="#999"
                        value={contactEmail}
                        onChangeText={setContactEmail}
                        keyboardType="email-address"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>CPF/CNPJ</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="000.000.000-00 ou 00.000.000/0000-00"
                        placeholderTextColor="#999"
                        value={cpfCnpj}
                        onChangeText={setCpfCnpj}
                        keyboardType="numeric"
                    />
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Salvar Perfil</Text>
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
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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

export default ProfileScreen;