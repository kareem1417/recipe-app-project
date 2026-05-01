import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* أيقونة شيك بدل الصورة */}
                <View style={styles.iconContainer}>
                    <Ionicons name="restaurant" size={100} color="#fff" />
                </View>

                <View style={styles.textContainer}>
                    <Text style={styles.title}>Recipe Master</Text>
                    <Text style={styles.subtitle}>
                        Find the best and most delicious recipes based on what you already have at home.
                    </Text>
                </View>

                <TouchableOpacity style={styles.button} onPress={() => router.replace("/")}>
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ff4b4b" // اللون الأساسي بتاع التطبيق عشان يكون متناسق
    },
    content: {
        flex: 1,
        justifyContent: "space-between",
        padding: 40,
        paddingBottom: 60
    },
    iconContainer: {
        marginTop: 80,
        alignItems: "center"
    },
    textContainer: {
        marginBottom: 20
    },
    title: {
        fontSize: 42,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 10
    },
    subtitle: {
        fontSize: 18,
        color: "#ffecec",
        textAlign: "center",
        lineHeight: 26
    },
    button: {
        backgroundColor: "#fff",
        paddingVertical: 18,
        borderRadius: 35,
        alignItems: "center",
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5
    },
    buttonText: {
        color: "#ff4b4b",
        fontSize: 20,
        fontWeight: "bold"
    },
});