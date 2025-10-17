import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Animated } from "react-native";
import React, { useEffect, useRef, useState } from "react";

export default function Saved() {
  const [hasSavedRecipes, setHasSavedRecipes] = useState(true); // Set to false for empty state
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Sample saved recipes data
  const savedRecipes = [
    {
      id: "1",
      title: "Spaghetti Carbonara",
      image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
      category: "Italian",
      time: "25",
      rating: "4.8",
      savedDate: "2 days ago",
    },
    {
      id: "2",
      title: "Chicken Curry",
      image: "https://www.themealdb.com/images/media/meals/1529444830.jpg",
      category: "Indian",
      time: "40",
      rating: "4.7",
      savedDate: "5 days ago",
    },
    {
      id: "3",
      title: "Beef Tacos",
      image: "https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg",
      category: "Mexican",
      time: "30",
      rating: "4.9",
      savedDate: "1 week ago",
    },
    {
      id: "4",
      title: "Pad Thai",
      image: "https://www.themealdb.com/images/media/meals/1529446352.jpg",
      category: "Asian",
      time: "35",
      rating: "4.8",
      savedDate: "1 week ago",
    },
  ];

  const EmptyState = () => (
    <Animated.View 
      style={[
        styles.emptyContainer,
        { 
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }
      ]}
    >
      <View style={styles.emptyIconContainer}>
        <View style={styles.bookmarkEmptyIcon}>
          <View style={styles.bookmarkShape} />
        </View>
      </View>
      <Text style={styles.emptyTitle}>No Saved Recipes Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start saving your favorite recipes{"\n"}to cook them later!
      </Text>
      <TouchableOpacity style={styles.exploreButton} activeOpacity={0.8}>
        <Text style={styles.exploreButtonText}>Explore Recipes</Text>
        <View style={styles.arrowIcon}>
          <View style={styles.arrowLine} />
          <View style={styles.arrowHead} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  if (!hasSavedRecipes) {
    return (
      <View style={styles.container}>
        <Animated.View 
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <Text style={styles.title}>Saved Recipes</Text>
          <Text style={styles.subtitle}>Your favorite meals in one place</Text>
        </Animated.View>
        <EmptyState />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Animated.View 
        style={[
          styles.header,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        <View>
          <Text style={styles.title}>Saved Recipes</Text>
          <Text style={styles.subtitle}>{savedRecipes.length} recipes saved</Text>
        </View>
        <TouchableOpacity style={styles.sortButton}>
          <View style={styles.settingsIcon}>
            <View style={styles.settingsDot} />
            <View style={styles.settingsDot} />
            <View style={styles.settingsDot} />
          </View>
        </TouchableOpacity>
      </Animated.View>

      {/* Filter Tabs */}
      <Animated.View style={[styles.tabsContainer, { opacity: fadeAnim }]}>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Text style={[styles.tabText, styles.tabTextActive]}>All</Text>
          <View style={styles.tabBadge}>
            <Text style={styles.tabBadgeText}>{savedRecipes.length}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Quick</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Favorites</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Saved Recipes Grid */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.grid, { opacity: fadeAnim }]}>
          {savedRecipes.map((recipe, index) => (
            <Animated.View
              key={recipe.id}
              style={{
                transform: [{
                  scale: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  })
                }],
              }}
            >
              <TouchableOpacity style={styles.recipeCard} activeOpacity={0.9}>
                <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                <View style={styles.imageOverlay} />
                
                {/* Bookmark Icon */}
                <TouchableOpacity style={styles.bookmarkButton} activeOpacity={0.8}>
                  <View style={styles.heartIcon}>
                    <View style={styles.heartLeft} />
                    <View style={styles.heartRight} />
                  </View>
                </TouchableOpacity>

                {/* Rating Badge */}
                <View style={styles.ratingBadge}>
                  <View style={styles.starIcon}>
                    <View style={styles.starPoint} />
                  </View>
                  <Text style={styles.ratingText}>{recipe.rating}</Text>
                </View>

                {/* Recipe Info */}
                <View style={styles.recipeCardContent}>
                  <Text style={styles.recipeCardTitle} numberOfLines={2}>
                    {recipe.title}
                  </Text>
                  
                  <View style={styles.recipeCardMeta}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{recipe.category}</Text>
                    </View>
                    <View style={styles.timeContainer}>
                      <View style={styles.clockIcon}>
                        <View style={styles.clockCircle} />
                        <View style={styles.clockHand} />
                      </View>
                      <Text style={styles.timeText}>{recipe.time}m</Text>
                    </View>
                  </View>

                  <Text style={styles.savedDate}>Saved {recipe.savedDate}</Text>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>

        {/* Add More Section */}
        <Animated.View style={[styles.addMoreSection, { opacity: fadeAnim }]}>
          <TouchableOpacity style={styles.addMoreCard} activeOpacity={0.8}>
            <View style={styles.addMoreIcon}>
              <View style={styles.plusIconVertical} />
              <View style={styles.plusIconHorizontal} />
            </View>
            <Text style={styles.addMoreText}>Discover More Recipes</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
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
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2D2D2D",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  sortButton: {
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
  settingsIcon: {
    gap: 3,
  },
  settingsDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#666",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 12,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabActive: {
    backgroundColor: "#FF6B6B",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  tabTextActive: {
    color: "#FFF",
  },
  tabBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 6,
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFF",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  grid: {
    paddingHorizontal: 24,
  },
  recipeCard: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 16,
  },
  recipeImage: {
    width: "100%",
    height: 180,
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  bookmarkButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  heartIcon: {
    width: 16,
    height: 16,
    position: "relative",
  },
  heartLeft: {
    position: "absolute",
    width: 8,
    height: 12,
    backgroundColor: "#FF6B6B",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    left: 0,
    top: 2,
    transform: [{ rotate: "-45deg" }],
  },
  heartRight: {
    position: "absolute",
    width: 8,
    height: 12,
    backgroundColor: "#FF6B6B",
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    right: 0,
    top: 2,
    transform: [{ rotate: "45deg" }],
  },
  ratingBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
    position: "relative",
  },
  starPoint: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FFB800",
    position: "absolute",
    top: 0,
    left: 0,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  recipeCardContent: {
    padding: 12,
  },
  recipeCardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 8,
    lineHeight: 22,
  },
  recipeCardMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryTag: {
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryTagText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#666",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  clockIcon: {
    width: 14,
    height: 14,
    position: "relative",
  },
  clockCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#666",
  },
  clockHand: {
    position: "absolute",
    width: 1,
    height: 5,
    backgroundColor: "#666",
    top: 2,
    left: 6.5,
  },
  timeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#666",
  },
  savedDate: {
    fontSize: 10,
    color: "#999",
    fontStyle: "italic",
  },
  addMoreSection: {
    paddingHorizontal: 24,
    marginTop: 16,
  },
  addMoreCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: "#F0F0F0",
    borderStyle: "dashed",
  },
  addMoreIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    position: "relative",
  },
  plusIconVertical: {
    width: 3,
    height: 24,
    backgroundColor: "#FFF",
    borderRadius: 2,
    position: "absolute",
  },
  plusIconHorizontal: {
    width: 24,
    height: 3,
    backgroundColor: "#FFF",
    borderRadius: 2,
    position: "absolute",
  },
  addMoreText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  bookmarkEmptyIcon: {
    width: 50,
    height: 50,
    position: "relative",
  },
  bookmarkShape: {
    width: 50,
    height: 60,
    backgroundColor: "#FF6B6B",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    position: "relative",
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
  },
  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 25,
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
    marginRight: 8,
  },
  arrowIcon: {
    width: 16,
    height: 16,
    position: "relative",
  },
  arrowLine: {
    width: 12,
    height: 2,
    backgroundColor: "#FFF",
    position: "absolute",
    left: 0,
    top: 7,
  },
  arrowHead: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 6,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderLeftColor: "#FFF",
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    position: "absolute",
    right: 0,
    top: 4,
  },
});