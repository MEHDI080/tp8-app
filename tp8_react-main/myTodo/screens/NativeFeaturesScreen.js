import { View, Text, TouchableOpacity, StyleSheet, Animated, Easing } from "react-native";
import { useContext, useEffect, useRef } from "react";
import { ThemeContext } from "../context/ThemeContext";
import AppBar from "../components/AppBar";

export default function NativeFeaturesScreen({ navigation }) {
    const { theme } = useContext(ThemeContext);
    const listAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(listAnim, {
            toValue: 1,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [listAnim]);

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <AppBar title="Fonctionnalités natives" />

            <Animated.View
                style={[
                    styles.container,
                    {
                        opacity: listAnim,
                        transform: [
                            {
                                translateY: listAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [20, 0],
                                }),
                            },
                        ],
                    },
                ]}
            >
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.card }]}
                    onPress={() => navigation.navigate("Caméra")}
                >
                    <Text style={[styles.buttonText, { color: theme.text }]}>
                        📷 Caméra
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.card }]}
                    onPress={() => navigation.navigate("Localisation")}
                >
                    <Text style={[styles.buttonText, { color: theme.text }]}>
                        📍 Géolocalisation
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.card }]}
                    onPress={() => navigation.navigate("Contacts")}
                >
                    <Text style={[styles.buttonText, { color: theme.text }]}>
                        👥 Contacts
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.card }]}
                    onPress={() => navigation.navigate("Notifications")}
                >
                    <Text style={[styles.buttonText, { color: theme.text }]}>
                        🔔 Notifications
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        gap: 16,
    },
    button: {
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginBottom: 0,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 6,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: "600",
    },
});
