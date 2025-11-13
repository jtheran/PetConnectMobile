import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/global";

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<"Noticias" | "Reportes">("Noticias");

  const stories = [
    { id: "1", name: "Alex Johnson", image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: "2", name: "Maria", image: "https://randomuser.me/api/portraits/women/45.jpg" },
    { id: "3", name: "John Doe", image: "https://randomuser.me/api/portraits/men/12.jpg" },
  ];

  const posts = [
    {
      id: "1",
      petName: "Buddy 🐶",
      description: "Buddy disfrutando una caminata al aire libre.",
      image: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
    },
    {
      id: "2",
      petName: "Luna 🐱",
      description: "Luna descansando bajo el sol de la tarde.",
      image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6",
    },
    {
      id: "3",
      petName: "Rocky 🐕",
      description: "Rocky aprendiendo nuevos trucos con su dueño.",
      image: "https://images.unsplash.com/photo-1601758123927-1965c4c07e56",
    },
  ];

  const reports = [
    {
      id: "1",
      petName: "Toby",
      status: "Perdido",
      location: "Cartagena - Manga",
      image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987",
    },
    {
      id: "2",
      petName: "Mia",
      status: "Encontrada",
      location: "Cartagena - Bocagrande",
      image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238",
    },
  ];

  const renderStory = ({ item }) => (
    <View style={styles.storyItem}>
      <Image source={{ uri: item.image }} style={styles.storyCircle} />
      <Text style={styles.storyName}>{item.name}</Text>
    </View>
  );

  const renderPost = ({ item }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Text style={styles.petName}>{item.petName}</Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.postImage} />
      <Text style={styles.postDescription}>{item.description}</Text>
    </View>
  );

  const renderReport = ({ item }) => (
    <View style={styles.reportCard}>
      <Image source={{ uri: item.image }} style={styles.reportImage} />
      <View style={styles.reportInfo}>
        <Text style={styles.reportName}>{item.petName}</Text>
        <Text style={styles.reportLocation}>{item.location}</Text>
        <Text
          style={[
            styles.reportStatus,
            { color: item.status === "Perdido" ? "#E63946" : "#2A9D8F" },
          ]}
        >
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🐾 PetConnect</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="chatbubble-outline" size={22} color={colors.primary} />
          <Ionicons
            name="notifications-outline"
            size={22}
            color={colors.primary}
            style={{ marginLeft: 16 }}
          />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {["Noticias", "Reportes"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as "Noticias" | "Reportes")}
            style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
          >
            <Text
              style={[styles.tabText, activeTab === tab && styles.tabTextActive]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      {activeTab === "Noticias" ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Historias */}
          <View style={styles.section}>
            <FlatList
              data={stories}
              horizontal
              renderItem={renderStory}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
            />
          </View>

          {/* Posts */}
          <View style={styles.postsContainer}>
            {posts.map((post) => (
              <View key={post.id}>{renderPost({ item: post })}</View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={reports}
          renderItem={renderReport}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 10,
  },
  logo: { fontSize: 20, fontWeight: "bold", color: colors.primary },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 8,
  },
  tabButton: { paddingVertical: 6, paddingHorizontal: 20, borderRadius: 20 },
  tabButtonActive: { backgroundColor: colors.primary + "20" },
  tabText: { fontSize: 15, color: "#666", fontWeight: "500" },
  tabTextActive: { color: colors.primary, fontWeight: "700" },
  section: { paddingHorizontal: 16, marginTop: 10 },
  storyItem: { alignItems: "center", marginRight: 16 },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: colors.primary,
    marginBottom: 6,
  },
  storyName: { fontSize: 13, textAlign: "center" },
  postsContainer: { paddingHorizontal: 16, marginTop: 16 },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  petName: { fontWeight: "bold", fontSize: 16, color: "#333" },
  postImage: {
    height: 180,
    borderRadius: 12,
    marginBottom: 8,
  },
  postDescription: { color: "#555" },
  reportCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  reportImage: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },
  reportInfo: { flex: 1, justifyContent: "center" },
  reportName: { fontWeight: "bold", fontSize: 15, color: "#333" },
  reportLocation: { color: "#666", fontSize: 13, marginTop: 2 },
  reportStatus: { fontWeight: "600", marginTop: 4 },
});
