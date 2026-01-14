
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getProfile } from '../db';

const GlobalHeader = () => {
    const [profile, setProfile] = useState(null);
    const navigation = useNavigation();

    useFocusEffect(
        React.useCallback(() => {
            const loadProfile = async () => {
                try {
                    const storedProfile = await getProfile();
                    if (storedProfile) {
                        setProfile(storedProfile);
                    }
                } catch (error) {
                    console.error("Erro ao carregar perfil no GlobalHeader:", error);
                }
            };
            loadProfile();
        }, [])
    );

    const handlePhonePress = () => {
        if (!profile?.contact_phone) return;
        Alert.alert(
            "Contato do Prestador",
            `Número: ${profile.contact_phone}`,
            [
                { text: "Ligar", onPress: () => console.log("Ação 'Ligar' será implementada") },
                { text: "WhatsApp", onPress: () => console.log("Ação 'WhatsApp' será implementada") },
                { text: "Copiar", onPress: () => console.log("Ação 'Copiar' será implementada") },
                { text: "Cancelar", style: "cancel" },
            ]
        );
    };

    if (!profile) {
        return (
            <View style={[styles.header, styles.headerSkeleton]}>
                <View style={[styles.logo, styles.logoPlaceholder]} />
                <View style={styles.headerInfo}>
                    <View style={styles.skeletonTextLarge} />
                    <View style={styles.skeletonTextSmall} />
                </View>
            </View>
        );
    }

    return (
        <View style={styles.header}>
            {profile.logo_uri ? (
                <Image source={{ uri: profile.logo_uri }} style={styles.logo} />
            ) : (
                <View style={[styles.logo, styles.logoPlaceholder]} />
            )}
            <View style={styles.headerInfo}>
                <Text style={styles.companyName}>{profile.company_name || 'Minha Empresa'}</Text>
                <Text style={styles.ownerName}>Usuário: {profile.user_name}</Text>
                {profile.contact_phone ? (
                    <TouchableOpacity onPress={handlePhonePress}>
                        <Text style={styles.phoneNumber}>{profile.contact_phone}</Text>
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#fff',
        paddingVertical: 15,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#d9e2ec',
        paddingTop: 40, // Adiciona padding para evitar a barra de status
    },
    headerSkeleton: {
        justifyContent: 'flex-start',
    },
    logo: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    logoPlaceholder: {
        backgroundColor: '#d9e2ec',
    },
    headerInfo: {
        marginLeft: 15,
        justifyContent: 'center',
        flex: 1,
    },
    companyName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#102a43',
    },
    ownerName: {
        fontSize: 14,
        color: '#627d98',
    },
    phoneNumber: {
        fontSize: 14,
        color: '#102a43',
        marginTop: 2,
        textDecorationLine: 'underline',
    },
    skeletonTextLarge: {
        backgroundColor: '#e0e6ed',
        height: 18,
        width: '70%',
        borderRadius: 4,
        marginBottom: 6,
    },
    skeletonTextSmall: {
        backgroundColor: '#e0e6ed',
        height: 14,
        width: '50%',
        borderRadius: 4,
    },
});

export default GlobalHeader;
