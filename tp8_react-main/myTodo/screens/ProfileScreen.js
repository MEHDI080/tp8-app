import { View, Text } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
    const { user } = useContext(AuthContext);
    const { theme } = useContext(ThemeContext);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View
                style={{
                    flex: 1,
                    padding: 20,
                    justifyContent: "center",
                }}
            >
                <View
                    style={{
                        backgroundColor: theme.card,
                        borderRadius: 24,
                        padding: 24,
                        borderWidth: 1,
                        borderColor: theme.primary + "33",
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 16 },
                        shadowOpacity: 0.35,
                        shadowRadius: 32,
                        elevation: 10,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 24,
                            color: theme.text,
                            fontWeight: "bold",
                            marginBottom: 8,
                        }}
                    >
                        Profil de Mehdi Azddou
                    </Text>
                    <Text
                        style={{
                            color: theme.text,
                            marginTop: 4,
                            fontSize: 14,
                        }}
                    >
                        Utilisateur connecté : {user.email}
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}
