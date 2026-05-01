import { Ionicons } from "@expo/vector-icons";
import Voice from "@react-native-voice/voice";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, PermissionsAndroid, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const data: Record<string, { name: string; emoji: string }[]> = {
  fruits: [
    { name: "Apple", emoji: "🍎" }, { name: "Banana", emoji: "🍌" },
    { name: "Mango", emoji: "🥭" }, { name: "Orange", emoji: "🍊" },
    { name: "Strawberry", emoji: "🍓" }, { name: "Grapes", emoji: "🍇" }
  ],
  vegetables: [
    { name: "Carrot", emoji: "🥕" }, { name: "Tomato", emoji: "🍅" },
    { name: "Potato", emoji: "🥔" }, { name: "Onion", emoji: "🧅" },
    { name: "Garlic", emoji: "🧄" }, { name: "Broccoli", emoji: "🥦" }
  ],
  dairy: [
    { name: "Milk", emoji: "🥛" }, { name: "Cheese", emoji: "🧀" },
    { name: "Butter", emoji: "🧈" }, { name: "Egg", emoji: "🥚" }
  ],
  meat: [
    { name: "Chicken", emoji: "🍗" }, { name: "Beef", emoji: "🥩" },
    { name: "Fish", emoji: "🐟" }
  ],
  grains: [
    { name: "Rice", emoji: "🍚" }, { name: "Bread", emoji: "🍞" },
    { name: "Pasta", emoji: "🍝" }
  ],
  nuts: [
    { name: "Almond", emoji: "🥜" }, { name: "Walnut", emoji: "🌰" }
  ],
};
export default function SearchScreen() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    try {
      if (Voice) {
        Voice.onSpeechResults = (event: any) => {
          if (event.value && event.value.length > 0) {
            setSearch(event.value[0]);
          }
          setIsListening(false);
        };
        Voice.onSpeechError = () => {
          setIsListening(false);
        };
      }
    } catch (e) {
      console.log("Voice init error", e);
    }

    return () => {
      try {
        if (Voice && Voice.destroy) {
          Voice.destroy().then(() => {
            if (Voice.removeAllListeners) Voice.removeAllListeners();
          });
        }
      } catch (e) { }
    };
  }, []);

  const requestMicPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const startListening = async () => {
    try {
      const hasPermission = await requestMicPermission();
      if (!hasPermission) return;

      setIsListening(true);
      await Voice.start("en-US");
    } catch (e) {
      setIsListening(false);
      Alert.alert(
        "ملاحظة تقنية",
        "مكتبة الصوت الحالية لا تتوافق مع الـ New Architecture في React Native. يرجى استخدام البحث النصي مؤقتاً."
      );
      console.log("Voice Module Not Linked Properly:", e);
    }
  };

  const toggleItem = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  const renderCategory = (title: string, items: { name: string; emoji: string }[]) => {
    return (
      <View style={{ marginBottom: 20 }} key={title}>
        <Text style={styles.categoryTitle}>{title}</Text>
        <View style={styles.grid}>
          {items
            .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
            .map((item, index) => {
              const isSelected = selected.includes(item.name);
              return (
                <TouchableOpacity key={index} style={styles.card} onPress={() => toggleItem(item.name)}>
                  <View style={[styles.avatar, isSelected && styles.selectedAvatar]}>
                    <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
                  </View>
                  <Text style={styles.label}>{item.name}</Text>
                </TouchableOpacity>
              );
            })}
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 150 }}>
        <Text style={styles.header}>Search your Ingredient</Text>
        <Text style={styles.sub}>Choose what you have at home</Text>

        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search ingredient..."
            placeholderTextColor="#fff"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity onPress={startListening}>
            <Ionicons name={isListening ? "mic-circle" : "mic"} size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        {Object.keys(data).map((key) => renderCategory(key.toUpperCase(), data[key]))}
      </ScrollView>

      {selected.length > 0 && (
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => router.push({ pathname: "/recipes", params: { ingredients: selected.join(",") } })}
        >
          <Text style={styles.submitButtonText}>Show Recipes ({selected.length})</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 60, backgroundColor: "#f5f5f5" },
  header: { fontSize: 22, fontWeight: "bold" },
  sub: { color: "#777", marginBottom: 10 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#ff4b4b", borderRadius: 30, paddingHorizontal: 15, marginBottom: 15 },
  searchInput: { flex: 1, color: "#fff", paddingVertical: 10 },
  categoryTitle: { fontWeight: "bold", marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  card: { width: "25%", alignItems: "center", marginBottom: 12 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#ffecec", justifyContent: "center", alignItems: "center", marginBottom: 5 },
  selectedAvatar: { borderWidth: 2, borderColor: "#ff4b4b" },
  label: { fontSize: 11 },
  submitButton: { backgroundColor: "#ff4b4b", padding: 18, margin: 20, borderRadius: 30, alignItems: "center", position: "absolute", bottom: 20, left: 0, right: 0 },
  submitButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 }
});