import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

const recipeData = {
  "1": {
    title: "Spaghetti Carbonara",
    image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
    ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Black Pepper"],
    steps: [
      "Cook spaghetti until al dente.",
      "Fry pancetta until crispy.",
      "Mix eggs and cheese, then add pasta.",
      "Combine all with pancetta and serve.",
    ],
  },
  "2": {
    title: "Chicken Curry",
    image: "https://www.themealdb.com/images/media/meals/1529444830.jpg",
    ingredients: ["Chicken", "Onion", "Garlic", "Curry Paste", "Coconut Milk"],
    steps: [
      "Fry onion and garlic.",
      "Add curry paste and stir.",
      "Add chicken and cook thoroughly.",
      "Pour coconut milk and simmer 20 min.",
    ],
  },
  "3": {
    title: "Beef Tacos",
    image: "https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg",
    ingredients: ["Beef", "Taco Shells", "Lettuce", "Cheese", "Tomato"],
    steps: [
      "Cook beef with seasoning.",
      "Fill shells with beef and toppings.",
      "Serve immediately.",
    ],
  },
};

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const recipe = recipeData[id];

  if (!recipe) {
    return <Text style={{ textAlign: "center", marginTop: 50 }}>Recipe not found</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <Text style={styles.title}>{recipe.title}</Text>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index} style={styles.item}>• {item}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {recipe.steps.map((step, index) => (
        <Text key={index} style={styles.item}>{index + 1}. {step}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", flex: 1, padding: 20 },
  image: { width: "100%", height: 200, borderRadius: 15 },
  title: { fontSize: 26, fontWeight: "bold", marginVertical: 15 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  item: { fontSize: 16, marginTop: 5 },
});
