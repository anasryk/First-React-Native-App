import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

export default function Profile() {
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

  const stats = [
    { label: "Recipes", value: "24", icon: "📖" },
    { label: "Followers", value: "1.2K", icon: "👥" },
    { label: "Following", value: "890", icon: "❤️" },
  ];

  const menuItems = [
    { id: 1, title: "My Recipes", subtitle: "View all your recipes", icon: "chef" },
    { id: 2, title: "Settings", subtitle: "App preferences", icon: "settings" },
    { id: 3, title: "Help & Support", subtitle: "Get assistance", icon: "help" },
    { id: 4, title: "About", subtitle: "App information", icon: "info" },
  ];

  const achievements = [
    { id: 1, title: "First Recipe", icon: "🏆", color: "#FFD700" },
    { id: 2, title: "10 Saves", icon: "⭐", color: "#FF6B6B" },
    { id: 3, title: "Master Chef", icon: "👨‍🍳", color: "#4ECDC4" },
  ];

  const renderIcon = (type) => {
    switch(type) {
      case "chef":
        return (
          <View style={styles.menuIconContainer}>
            <View style={[styles.chefHat, { backgroundColor: "#FF6B6B" }]} />
          </View>
        );
      case "settings":
        return (
          <View style={styles.menuIconContainer}>
            <View style={styles.settingsGear}>
              <View style={styles.gearCenter} />
            </View>
          </View>
        );
      case "help":
        return (
          <View style={styles.menuIconContainer}>
            <View style={styles.helpCircle}>
              <View style={styles.questionMark} />
            </View>
          </View>
        );
      case "info":
        return (
          <View style={styles.menuIconContainer}>
            <View style={styles.infoCircle}>
              <View style={styles.infoI} />
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Background */}
      <View style={styles.headerBackground} />

      {/* Profile Section */}
      <Animated.View 
        style={[
          styles.profileSection,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
        ]}
      >
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: "https://i.ibb.co/9b5Q3yF/profile.jpg" }}
            style={styles.avatar}
          />
          <View style={styles.avatarBorder} />
          <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
            <View style={styles.cameraIcon}>
              <View style={styles.cameraBody} />
              <View style={styles.cameraLens} />
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>Chef Anas</Text>
        <Text style={styles.bio}>Food lover | Cooking since 2018</Text>

        <TouchableOpacity style={styles.editProfileButton} activeOpacity={0.8}>
          <View style={styles.editIcon}>
            <View style={styles.pencilBody} />
          </View>
          <Text style={styles.editProfileText}>Edit Profile</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Stats Section */}
      <Animated.View 
        style={[
          styles.statsContainer,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        {stats.map((stat, index) => (
          <TouchableOpacity key={index} style={styles.statItem} activeOpacity={0.8}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Achievements */}
      <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievementsContainer}>
          {achievements.map((achievement) => (
            <View key={achievement.id} style={[styles.achievementBadge, { borderColor: achievement.color }]}>
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Menu Items */}
      <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={item.id} 
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.menuItemLast
              ]}
              activeOpacity={0.8}
            >
              {renderIcon(item.icon)}
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <View style={styles.chevronIcon}>
                <View style={styles.chevronLine1} />
                <View style={styles.chevronLine2} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* Logout Button */}
      <Animated.View style={[styles.logoutSection, { opacity: fadeAnim }]}>
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <View style={styles.logoutIcon}>
            <View style={styles.logoutArrow} />
            <View style={styles.logoutDoor} />
          </View>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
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
  headerBackground: {
    height: 200,
    backgroundColor: "#FF6B6B",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileSection: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 24,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#FFF",
  },
  avatarBorder: {
    position: "absolute",
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
    top: -4,
    left: -4,
  },
  editButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFF",
  },
  cameraIcon: {
    width: 18,
    height: 18,
    position: "relative",
  },
  cameraBody: {
    width: 16,
    height: 12,
    backgroundColor: "#FFF",
    borderRadius: 3,
    position: "absolute",
    bottom: 0,
  },
  cameraLens: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#FFF",
    position: "absolute",
    top: 4,
    left: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFF",
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 20,
  },
  editProfileButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    gap: 8,
  },
  editIcon: {
    width: 16,
    height: 16,
    position: "relative",
  },
  pencilBody: {
    width: 14,
    height: 14,
    backgroundColor: "#FF6B6B",
    transform: [{ rotate: "45deg" }],
    borderRadius: 2,
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2D2D2D",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 16,
  },
  achievementsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  achievementBadge: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2D2D2D",
    textAlign: "center",
  },
  menuContainer: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  chefHat: {
    width: 20,
    height: 16,
    borderRadius: 8,
  },
  settingsGear: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#666",
    position: "relative",
  },
  gearCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#666",
    position: "absolute",
    top: 4,
    left: 4,
  },
  helpCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#4ECDC4",
    justifyContent: "center",
    alignItems: "center",
  },
  questionMark: {
    width: 2,
    height: 10,
    backgroundColor: "#4ECDC4",
    borderRadius: 1,
  },
  infoCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#FFD93D",
    justifyContent: "center",
    alignItems: "center",
  },
  infoI: {
    width: 2,
    height: 10,
    backgroundColor: "#FFD93D",
    borderRadius: 1,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    color: "#999",
  },
  chevronIcon: {
    width: 8,
    height: 14,
    position: "relative",
  },
  chevronLine1: {
    width: 8,
    height: 2,
    backgroundColor: "#CCC",
    position: "absolute",
    top: 3,
    transform: [{ rotate: "45deg" }],
    borderRadius: 1,
  },
  chevronLine2: {
    width: 8,
    height: 2,
    backgroundColor: "#CCC",
    position: "absolute",
    bottom: 3,
    transform: [{ rotate: "-45deg" }],
    borderRadius: 1,
  },
  logoutSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FF6B6B",
    gap: 10,
  },
  logoutIcon: {
    width: 20,
    height: 20,
    position: "relative",
  },
  logoutArrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderRightWidth: 6,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderRightColor: "#FF6B6B",
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    position: "absolute",
    left: 0,
    top: 6,
  },
  logoutDoor: {
    width: 12,
    height: 14,
    borderWidth: 2,
    borderColor: "#FF6B6B",
    borderRadius: 2,
    position: "absolute",
    right: 0,
    top: 3,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FF6B6B",
  },
  bottomSpace: {
    height: 30,
  },
});