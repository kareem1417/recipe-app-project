import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DetailsScreen() {
    const { title, image, time, ingredients, instructions, url } = useLocalSearchParams();
    return (
        <View style={styles.container}>
            <View style={styles.imageHeader}>
                <Image source={{ uri: image as string }} style={styles.coverImage} />
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
            >
                <Text style={styles.title}>{title}</Text>

                <View style={styles.timeContainer}>
                    <Ionicons name="time-outline" size={20} color="#ff4b4b" />
                    <Text style={styles.timeText}>{time} Minutes to prepare</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Ingredients Required</Text>
                <Text style={styles.ingredientsText}>
                    {ingredients ? (ingredients as string).split(', ').map(item => `• ${item}\n`).join('') : "Ingredients not available."}
                </Text>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Preparation Steps</Text>
                <Text style={styles.instructionsText}>
                    {instructions}
                </Text>

            </ScrollView>

            <TouchableOpacity
                style={styles.cookBtn}
                onPress={() => url ? Linking.openURL(url as string) : alert('Link not available')}
            >
                <Text style={styles.cookBtnText}>Read Full Recipe</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    imageHeader: { height: 300, position: "relative" },
    coverImage: { width: "100%", height: "100%", resizeMode: "cover" },
    backBtn: { position: "absolute", top: 50, left: 20, backgroundColor: "#fff", width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center", elevation: 3 },
    contentContainer: { flex: 1, padding: 25, backgroundColor: "#fff", borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30 },
    title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 15 },
    timeContainer: { flexDirection: "row", alignItems: "center", marginBottom: 20, backgroundColor: "#ffecec", alignSelf: "flex-start", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
    timeText: { fontSize: 14, color: "#ff4b4b", marginLeft: 8, fontWeight: "bold" },
    divider: { height: 1, backgroundColor: "#eee", marginVertical: 20 },
    sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 15 },
    ingredientsText: { fontSize: 16, color: "#555", lineHeight: 26 },
    instructionsText: { fontSize: 16, color: "#444", lineHeight: 28, textAlign: "justify" }, // ستايل النص الجديد
    cookBtn: { backgroundColor: "#ff4b4b", margin: 20, marginBottom: 40, paddingVertical: 18, borderRadius: 30, alignItems: "center" },
    cookBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});