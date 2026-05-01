import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  extendedIngredients: { name: string }[];
  sourceUrl: string;
  instructions?: string;
  analyzedInstructions?: { steps: { step: string }[] }[];
}

export default function RecipesScreen() {
  const { ingredients } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const API_KEY = "a64ffd1aa764425297789d81cea93798";

        const url = `https://api.spoonacular.com/recipes/complexSearch?includeIngredients=${ingredients}&addRecipeInformation=true&fillIngredients=true&number=10&apiKey=${API_KEY}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.results) {
          setRecipes(data.results);
        }
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    if (ingredients) {
      fetchRecipes();
    }
  }, [ingredients]);

  const openRecipeDetails = (recipe: Recipe) => {
    let cleanInstructions = "Instructions not available for this recipe. You can read the full recipe from the original source below.";

    if (recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0) {
      cleanInstructions = recipe.analyzedInstructions[0].steps
        .map((s, index) => `${index + 1}. ${s.step}`)
        .join('\n\n');
    }
    else if (recipe.instructions) {
      cleanInstructions = recipe.instructions.replace(/<[^>]*>?/gm, '');
    }

    router.push({
      pathname: "/details",
      params: {
        title: recipe.title,
        image: recipe.image,
        time: recipe.readyInMinutes,
        ingredients: recipe.extendedIngredients?.map(i => i.name).join(', '),
        instructions: cleanInstructions,
        url: recipe.sourceUrl
      }
    });
  };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#ff4b4b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recipe Suggestions</Text>
      </View>

      <Text style={styles.subText}>The recipes that are suitable for you are</Text>
      <Text style={{ fontSize: 12, color: 'gray', marginBottom: 15, paddingHorizontal: 20 }}>
        Based on: {ingredients}
      </Text>

      {/* Recipes List */}
      <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {loading ? (
          <ActivityIndicator size="large" color="#ff4b4b" style={{ marginTop: 50 }} />
        ) : recipes.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 50, color: '#777' }}>No recipes found. Try different ingredients!</Text>
        ) : (
          recipes.map((recipe) => (
            <View key={recipe.id} style={styles.card}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: recipe.image }} style={styles.image} />
                <TouchableOpacity style={styles.heartIcon}>
                  <Ionicons name="heart-outline" size={20} color="#000" />
                </TouchableOpacity>
              </View>

              <View style={styles.cardInfo}>
                <Text style={styles.recipeTitle} numberOfLines={1}>{recipe.title}</Text>

                {/* show ingredients*/}
                <Text style={styles.ingredientsText} numberOfLines={2}>
                  <Text style={{ fontWeight: 'bold' }}>Ingredients:</Text> {recipe.extendedIngredients?.map(i => i.name).join(', ')}
                </Text>

                <View style={styles.cardBottomRow}>
                  {/* time*/}
                  <View style={styles.timeContainer}>
                    <Ionicons name="time-outline" size={16} color="#777" />
                    <Text style={styles.timeText}>{recipe.readyInMinutes} mins</Text>
                  </View>

                  {/* details*/}
                  <TouchableOpacity
                    style={styles.detailsBtn}
                    onPress={() => openRecipeDetails(recipe)}
                  >
                    <Text style={styles.detailsBtnText}>Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Fake Bottom Tab Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home" size={24} color="#ff4b4b" />
          <Text style={[styles.tabText, { color: "#ff4b4b" }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="heart-outline" size={24} color="#aaa" />
          <Text style={styles.tabText}>Favorite</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="search-outline" size={24} color="#aaa" />
          <Text style={styles.tabText}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="person-outline" size={24} color="#aaa" />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, marginBottom: 15 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#ffecec", justifyContent: "center", alignItems: "center" },
  headerTitle: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "bold", color: "#ff4b4b", marginRight: 40 },
  subText: { paddingHorizontal: 20, fontSize: 14, color: "#333", fontWeight: "500", marginBottom: 5 },
  listContainer: { flex: 1, paddingHorizontal: 20 },
  card: { backgroundColor: "#f9f9f9", borderRadius: 20, marginBottom: 20, overflow: "hidden", elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  imageContainer: { position: "relative" },
  image: { width: "100%", height: 160, resizeMode: "cover" },
  heartIcon: { position: "absolute", top: 10, right: 10, backgroundColor: "#fff", width: 32, height: 32, borderRadius: 16, justifyContent: "center", alignItems: "center" },
  cardInfo: { padding: 15 },
  recipeTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 6 },
  ingredientsText: { fontSize: 12, color: "#666", marginBottom: 12, lineHeight: 18 },
  cardBottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  timeContainer: { flexDirection: "row", alignItems: "center" },
  timeText: { fontSize: 13, color: "#777", marginLeft: 4, fontWeight: "500" },
  detailsBtn: { backgroundColor: "#ff4b4b", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  detailsBtnText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  bottomBar: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 15, borderTopWidth: 1, borderColor: "#eee", backgroundColor: "#fff", paddingBottom: 25 },
  tabItem: { alignItems: "center" },
  tabText: { fontSize: 10, color: "#aaa", marginTop: 4 },
});