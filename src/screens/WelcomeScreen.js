import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
    return (
        <ImageBackground
            source={require('../../assets/Main.png')}
            style={styles.background}
        >
            <View style={styles.overlay}>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>Medida Certa</Text>
                    <Text style={styles.subtitle}>Orçamentos simples para obras e serviços</Text>
                </View>
                <TouchableOpacity
                    style={styles.startButton}
                    onPress={() => navigation.navigate('Config')}
                >
                    <Text style={styles.startButtonText}>Começar</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)', // Overlay escuro para legibilidade
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    textContainer: {
        flex: 1,
        justifyContent: 'flex-end', // Push content to the bottom
        alignItems: 'center',
        width: '100%',
        marginBottom: 120, // Add some margin above the button
    },
    title: {
        color: 'white',
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 10,
    },
    subtitle: {
        color: '#e0e0e0',
        fontSize: 20,
        textAlign: 'center',
        marginTop: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.9)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 8,
    },
    startButton: {
        backgroundColor: 'white',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 50,
        position: 'absolute',
        bottom: 60,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    startButtonText: {
        color: '#333',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default WelcomeScreen;