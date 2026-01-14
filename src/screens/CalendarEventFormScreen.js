import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, StyleSheet, ScrollView,
    TouchableOpacity, Alert
} from 'react-native';
import { addCalendarEvent, updateCalendarEvent, getProfile } from '../db';
import DateTimePicker from '@react-native-community/datetimepicker'; // Assuming this library is installed for date picking

const CalendarEventFormScreen = ({ navigation, route }) => {
    const { event: existingEvent } = route.params || {};

    const [profileId, setProfileId] = useState(null);
    const [title, setTitle] = useState(existingEvent?.title || '');
    const [startTime, setStartTime] = useState(existingEvent?.start_time ? new Date(existingEvent.start_time) : new Date());
    const [endTime, setEndTime] = useState(existingEvent?.end_time ? new Date(existingEvent.end_time) : null);
    const [status, setStatus] = useState(existingEvent?.status || 'reminder');
    const [budgetId, setBudgetId] = useState(existingEvent?.budget_id?.toString() || '');

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [currentPickingDate, setCurrentPickingDate] = useState(null); // 'start' or 'end'

    const isEditing = !!existingEvent;

    useEffect(() => {
        navigation.setOptions({ title: isEditing ? 'Editar Evento' : 'Adicionar Evento' });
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

    const onDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) {
            if (currentPickingDate === 'start') {
                setStartTime(selectedDate);
            } else if (currentPickingDate === 'end') {
                setEndTime(selectedDate);
            }
        }
    };

    const showDatepicker = (mode) => {
        setShowDatePicker(true);
        setCurrentPickingDate(mode);
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira um título para o evento.');
            return;
        }
        if (!startTime) {
            Alert.alert('Campo Obrigatório', 'Por favor, insira a data e hora de início.');
            return;
        }
        if (!profileId) {
            Alert.alert('Erro', 'Perfil do usuário não carregado.');
            return;
        }

        const eventData = {
            profile_id: profileId,
            title,
            start_time: startTime.toISOString(),
            end_time: endTime ? endTime.toISOString() : null,
            status,
            budget_id: budgetId ? parseInt(budgetId) : null,
        };

        try {
            if (isEditing) {
                await updateCalendarEvent(existingEvent.id, eventData);
                Alert.alert('Sucesso', 'Evento atualizado com sucesso.');
            } else {
                await addCalendarEvent(eventData);
                Alert.alert('Sucesso', 'Evento adicionado com sucesso.');
            }
            navigation.goBack();
        } catch (error) {
            console.error("Erro ao salvar evento:", error);
            Alert.alert('Erro', 'Não foi possível salvar o evento.');
        }
    };

    const statusOptions = ['completed', 'attention', 'expired', 'reminder', 'mandatory'];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Título do Evento *</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Reunião com Cliente"
                    placeholderTextColor="#999"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Início do Evento *</Text>
                <TouchableOpacity onPress={() => showDatepicker('start')} style={styles.datePickerButton}>
                    <Text>{startTime.toLocaleString()}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Fim do Evento (Opcional)</Text>
                <TouchableOpacity onPress={() => showDatepicker('end')} style={styles.datePickerButton}>
                    <Text>{endTime ? endTime.toLocaleString() : 'Selecionar data e hora'}</Text>
                </TouchableOpacity>
            </View>

            {showDatePicker && (
                <DateTimePicker
                    value={currentPickingDate === 'start' ? startTime : (endTime || new Date())}
                    mode="datetime"
                    display="default"
                    onChange={onDateChange}
                />
            )}

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Status *</Text>
                <View style={styles.radioGroup}>
                    {statusOptions.map((opt) => (
                        <TouchableOpacity
                            key={opt}
                            style={[styles.radioButton, status === opt && styles.radioButtonSelected]}
                            onPress={() => setStatus(opt)}
                        >
                            <Text style={[styles.radioText, status === opt && styles.radioTextSelected]}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>ID do Orçamento Vinculado (Opcional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 123"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={budgetId}
                    onChangeText={setBudgetId}
                />
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{isEditing ? 'Atualizar Evento' : 'Adicionar Evento'}</Text>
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
    datePickerButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        justifyContent: 'center',
    },
    radioGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#d9e2ec',
        overflow: 'hidden',
    },
    radioButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        alignItems: 'center',
        marginVertical: 5,
        marginHorizontal: 5,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#d9e2ec',
    },
    radioButtonSelected: {
        backgroundColor: '#334e68',
        borderColor: '#334e68',
    },
    radioText: {
        fontSize: 14,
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

export default CalendarEventFormScreen;