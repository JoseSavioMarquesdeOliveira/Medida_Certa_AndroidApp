import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, StyleSheet, ScrollView,
    TouchableOpacity, Alert, Image
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { addCatalogItem, updateCatalogItem, getProfile } from '../db';

const CatalogItemFormScreen = ({ navigation, route }) => {
    const { item: existingItem } = route.params || {};

    const [profileId, setProfileId] = useState(null);
    const [title, setTitle] = useState(existingItem?.title || '');
    const [description, setDescription] = useState(existingItem?.description || '');
    const [type, setType] = useState(existingItem?.type || 'service'); // 'service', 'product', 'observation'
    const [unit, setUnit] = useState(existingItem?.unit || '');
    const [unitPrice, setUnitPrice] = useState(existingItem?.unit_price?.toString() || '');
    const [photoUri, setPhotoUri] = useState(existingItem?.photo_uri || null);
    // const [measurementFormulaId, setMeasurementFormulaId] = useState(existingItem?.measurement_formula_id || null); // Future implementation

    const isEditing = !!existingItem;

    useEffect(() => {
        navigation.setOptions({ title: isEditing ? 'Editar Item do Catálogo' : 'Adicionar Item ao Catálogo' });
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
            setPhotoUri(result.assets[0].uri);
        }
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira um título para o item.');
            return;
        }
        if (!profileId) {
            Alert.alert('Erro', 'Perfil do usuário não carregado.');
            return;
        }

        const itemData = {
            profile_id: profileId,
            title,
            description,
            type,
            unit,
            unit_price: parseFloat(unitPrice) || null,
            photo_uri: photoUri,
            measurement_formula_id: null, // Placeholder
        };

        try {
            if (isEditing) {
                await updateCatalogItem(existingItem.id, itemData);
                Alert.alert('Sucesso', 'Item do catálogo atualizado com sucesso.');
            } else {
                await addCatalogItem(itemData);
                Alert.alert('Sucesso', 'Item do catálogo adicionado com sucesso.');
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar item do catálogo:", error);
            Alert.alert('Erro', 'Não foi possível salvar o item do catálogo.');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Título do Item *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Assentamento de porcelanato"
                    placeholderTextColor="#999"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Descrição</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Detalhes adicionais sobre o serviço/produto"
                    placeholderTextColor="#999"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tipo *</Text>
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
                     <TouchableOpacity
                        style={[styles.radioButton, type === 'observation' && styles.radioButtonSelected]}
                        onPress={() => setType('observation')}
                    >
                        <Text style={[styles.radioText, type === 'observation' && styles.radioTextSelected]}>Observação</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Unidade (Ex: m², un, h)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: m²"
                    placeholderTextColor="#999"
                    value={unit}
                    onChangeText={setUnit}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Preço Unitário (apenas para Serviço/Produto)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 150.00"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={unitPrice}
                    onChangeText={setUnitPrice}
                    editable={type !== 'observation'} // Observations typically don't have a price
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Foto do Item (Opcional)</Text>
                <TouchableOpacity style={styles.uploadContainer} onPress={pickImage}>
                    {photoUri ? (
                        <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                    ) : (
                        <View style={styles.uploadBox}>
                            <Text style={styles.plus}>+</Text>
                            <Text style={styles.uploadText}>Adicionar Foto</Text>
                        </View>
                    )}
                </TouchableOpacity>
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
    textArea: {
        minHeight: 80,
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
    photoPreview: {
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

export default CatalogItemFormScreen;