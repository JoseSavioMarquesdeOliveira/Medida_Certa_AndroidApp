import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getConfig, deleteDatabase, initDatabase, getProjects } from '../db';

const MainScreen = ({ navigation }) => {
    const [config, setConfig] = useState(null);
    const [projects, setProjects] = useState([]);

    const loadData = async () => {
        try {
            const storedConfig = await getConfig();
            if (storedConfig) {
                setConfig(storedConfig);
                const storedProjects = await getProjects();
                setProjects(storedProjects);
            } else {
                // Isso não deveria acontecer se a lógica de navegação estiver correta,
                // mas é bom ter um fallback.
                navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
            }
        } catch (error) {
            console.error("Erro ao carregar dados na MainScreen:", error);
        }
    };

    // useFocusEffect para recarregar os dados toda vez que a tela ganhar foco
    useFocusEffect(
        React.useCallback(() => {
            loadData();
        }, [])
    );

    const handleReset = async () => {
        Alert.alert(
            "Resetar App",
            "Tem certeza? Isso apagará todos os dados salvos e reiniciará o app.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Resetar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteDatabase();
                            // Re-inicializa para criar as tabelas novamente para a próxima vez
                            await initDatabase(); 
                            navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
                        } catch (error) {
                            console.error("Erro ao resetar o banco de dados:", error);
                            Alert.alert("Erro", "Não foi possível resetar o aplicativo.");
                        }
                    }
                }
            ]
        );
    };

    if (!config) {
        // Mostra um loader simples enquanto os dados carregam
        return <View style={styles.centered}><Text>Carregando...</Text></View>;
    }

    const renderProjectItem = ({ item }) => (
        <View style={styles.projectItem}>
            <Text style={styles.projectTitle}>{item.title}</Text>
            {item.client ? <Text style={styles.projectClient}>{item.client}</Text> : null}
            <View style={styles.projectFooter}>
                <Text style={styles.projectDate}>{new Date(item.date).toLocaleDateString()}</Text>
                <Text style={styles.projectStatus}>{item.status}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                {config.logo ? (
                    <Image source={{ uri: config.logo }} style={styles.logo} />
                ) : (
                    <View style={[styles.logo, styles.logoPlaceholder]} />
                )}
                <View style={styles.headerText}>
                    <Text style={styles.companyName}>{config.company || 'Minha Empresa'}</Text>
                    <Text style={styles.ownerName}>{config.owner}</Text>
                </View>
            </View>

            <FlatList
                contentContainerStyle={styles.listContentContainer}
                data={projects}
                keyExtractor={item => item.id.toString()}
                renderItem={renderProjectItem}
                ListHeaderComponent={<Text style={styles.mainTitle}>Meus Projetos</Text>}
                ListEmptyComponent={
                    <View style={styles.noProjectsContainer}>
                        <Text style={styles.noProjectsText}>Nenhum projeto encontrado.</Text>
                        <Text style={styles.noProjectsSubText}>Clique no '+' para adicionar seu primeiro projeto.</Text>
                    </View>
                }
            />

            {/* Botão de Adicionar Projeto (FAB) */}
            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateProject')}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            {/* Botão de Reset (Debug) */}
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#d9e2ec',
    },
    logo: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    logoPlaceholder: {
        backgroundColor: '#d9e2ec',
    },
    headerText: {
        marginLeft: 15,
    },
    companyName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#102a43',
    },
    ownerName: {
        fontSize: 16,
        color: '#627d98',
    },
    listContentContainer: {
        padding: 20,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#102a43',
        marginBottom: 20,
    },
    noProjectsContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
        backgroundColor: '#fff',
        borderRadius: 16,
    },
    noProjectsText: {
        fontSize: 18,
        color: '#486581',
        marginBottom: 5,
    },
    noProjectsSubText: {
        fontSize: 14,
        color: '#627d98',
    },
    projectItem: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    projectTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#334e68',
    },
    projectClient: {
        fontSize: 16,
        color: '#627d98',
        marginTop: 5,
    },
    projectFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#eef2f7',
        paddingTop: 10,
    },
    projectDate: {
        fontSize: 12,
        color: '#829ab1',
    },
    projectStatus: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#334e68',
        backgroundColor: '#d9e2ec',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
        overflow: 'hidden', // clips the background color
    },
    fab: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#334e68',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
    },
    fabText: {
        color: '#fff',
        fontSize: 30,
        lineHeight: 32,
    },
    resetButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        paddingHorizontal: 15,
        paddingVertical: 8,
        backgroundColor: '#e53e3e',
        borderRadius: 8,
    },
    resetButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default MainScreen;