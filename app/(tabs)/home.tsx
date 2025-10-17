import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Animated, FlatList } from "react-native";
import React, { useEffect, useRef } from "react";

export default function Home() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const filters = [
    { id: '1', name: 'All', icon: '🍽️', active: true },
    { id: '2', name: 'Breakfast', icon: '🥞' },
    { id: '3', name: 'Lunch', icon: '🍕' },
    { id: '4', name: 'Dinner', icon: '🍝' },
    { id: '5', name: 'Dessert', icon: '🍰' },
  ];

  const stories = [
    { id: '1', name: 'Italian', image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=400&q=80', gradient: ['#FF6B6B', '#FF8E8E'] },
    { id: '2', name: 'Asian', image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80', gradient: ['#4ECDC4', '#6FE7DD'] },
    { id: '3', name: 'Mexican', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80', gradient: ['#FFD93D', '#FFE66D'] },
    { id: '4', name: 'Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', gradient: ['#FF6B9D', '#FF8FAB'] },
    { id: '5', name: 'American', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', gradient: ['#C9A0DC', '#D4B0E8'] },
  ];

  const recipes = [
    {
      id: '1',
      title: 'Creamy Alfredo Pasta',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80',
      time: '30',
      difficulty: 'Easy',
      rating: '4.8',
    },
    {
      id: '2',
      title: 'Margherita Pizza',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      time: '45',
      difficulty: 'Medium',
      rating: '4.9',
    },
    {
      id: '3',
      title: 'Fluffy Pancakes',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
      time: '20',
      difficulty: 'Easy',
      rating: '4.7',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Animated.View 
        style={[
          styles.header,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        <View>
          <Text style={styles.appName}>Recipe Finder</Text>
          <Text style={styles.subtitle}>Find & Cook Delicious Meals</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Filter Carousel */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filters}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.filtersContainer}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.filterChip, item.active && styles.filterChipActive]}
              activeOpacity={0.7}
            >
              <Text style={styles.filterIcon}>{item.icon}</Text>
              <Text style={[styles.filterText, item.active && styles.filterTextActive]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </Animated.View>

      {/* Stories Section */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={styles.sectionTitle}>Cuisines 🌍</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={stories}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.storiesContainer}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.storyItem} activeOpacity={0.8}>
              <View style={[styles.storyBorder, { borderColor: item.gradient[0] }]}>
                <Image source={{ uri: item.image }} style={styles.storyImage} />
              </View>
              <Text style={styles.storyName}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </Animated.View>

      {/* Recipes Section */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={styles.recipesHeader}>
          <Text style={styles.sectionTitle}>Popular Recipes 🔥</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.recipesContainer}>
          {recipes.map((recipe, index) => (
            <Animated.View 
              key={recipe.id}
              style={{
                transform: [{
                  scale: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  })
                }],
                opacity: fadeAnim,
              }}
            >
              <TouchableOpacity style={styles.recipeCard} activeOpacity={0.9}>
                <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                <View style={styles.recipeOverlay} />
                
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>⭐ {recipe.rating}</Text>
                </View>

                <View style={styles.recipeContent}>
                  <Text style={styles.recipeTitle}>{recipe.title}</Text>
                  <View style={styles.recipeInfo}>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoIcon}>⏱️</Text>
                      <Text style={styles.infoText}>{recipe.time} min</Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoIcon}>👨‍🍳</Text>
                      <Text style={styles.infoText}>{recipe.difficulty}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </Animated.View>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FF6B6B",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileIcon: {
    fontSize: 20,
  },
  filtersContainer: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  filterChipActive: {
    backgroundColor: "#FF6B6B",
  },
  filterIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  filterTextActive: {
    color: "#FFF",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D2D2D",
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
  },
  storiesContainer: {
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  storyItem: {
    alignItems: "center",
    marginRight: 16,
  },
  storyBorder: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  storyImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  storyName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
  recipesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: 16,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B6B",
  },
  recipesContainer: {
    paddingHorizontal: 24,
    marginTop: 8,
  },
  recipeCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  recipeImage: {
    width: "100%",
    height: 200,
  },
  recipeOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  ratingBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  recipeContent: {
    padding: 16,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 10,
  },
  recipeInfo: {
    flexDirection: "row",
    gap: 16,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  infoText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "500",
  },
  bottomSpace: {
    height: 30,
  },
});
