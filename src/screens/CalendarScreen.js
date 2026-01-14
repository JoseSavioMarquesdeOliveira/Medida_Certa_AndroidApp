import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCalendarEvents, deleteCalendarEvent } from '../db';

const CalendarScreen = ({ navigation }) => {
    const [events, setEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadEvents = async () => {
        setIsLoading(true);
        try {
            const fetchedEvents = await getCalendarEvents();
            setEvents(fetchedEvents);
        } catch (error) {
            console.error("Erro ao carregar eventos do calendário:", error);
            Alert.alert("Erro", "Não foi possível carregar os eventos do calendário.");
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            loadEvents();
        }, [])
    );

    const handleAddEvent = () => {
        navigation.navigate('CalendarEventForm');
    };

    const handleEditEvent = (event) => {
        navigation.navigate('CalendarEventForm', { event: event });
    };

    const handleDeleteEvent = async (eventId) => {
        Alert.alert(
            "Apagar Evento",
            "Tem certeza que deseja apagar este evento do calendário? Esta ação não pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Apagar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteCalendarEvent(eventId);
                            Alert.alert("Sucesso", "Evento apagado com sucesso.");
                            loadEvents(); // Reload list
                        } catch (error) {
                            console.error("Erro ao apagar evento:", error);
                            Alert.alert("Erro", "Não foi possível apagar o evento.");
                        }
                    }
                }
            ]
        );
    };

    const renderEventItem = ({ item }) => (
        <TouchableOpacity style={styles.eventCard} onPress={() => handleEditEvent(item)}>
            <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(item.status) }]} />
            <View style={styles.eventDetails}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventTime}>{new Date(item.start_time).toLocaleString()} - {item.end_time ? new Date(item.end_time).toLocaleString() : 'Não definido'}</Text>
                {item.budget_id && <Text style={styles.eventBudgetId}>Orçamento ID: {item.budget_id}</Text>}
                <Text style={styles.eventStatus}>Status: {item.status}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDeleteEvent(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>X</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return '#4CAF50'; // Green
            case 'attention': return '#FFC107'; // Yellow
            case 'expired': return '#F44336'; // Red
            case 'reminder': return '#2196F3'; // Blue
            case 'mandatory': return '#FF5722'; // Deep Orange
            default: return '#829ab1'; // Gray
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
        <View style={styles.container}>
            <FlatList
                data={events}
                keyExtractor={item => item.id.toString()}
                renderItem={renderEventItem}
                ListEmptyComponent={<Text style={styles.noEventsText}>Nenhum evento no calendário.</Text>}
                contentContainerStyle={styles.listContentContainer}
            />

            <TouchableOpacity style={styles.fab} onPress={handleAddEvent}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        padding: 10,
    },
    listContentContainer: {
        paddingVertical: 10,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    eventCard: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    statusIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    eventDetails: {
        flex: 1,
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#102a43',
    },
    eventTime: {
        fontSize: 14,
        color: '#627d98',
    },
    eventBudgetId: {
        fontSize: 12,
        color: '#829ab1',
    },
    eventStatus: {
        fontSize: 12,
        color: '#486581',
        fontWeight: 'bold',
        marginTop: 5,
    },
    deleteButton: {
        backgroundColor: '#e53e3e',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        marginLeft: 10,
    },
    deleteButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    noEventsText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#627d98',
    },
    fab: {
        position: 'absolute',
        bottom: 20,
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
});

export default CalendarScreen;