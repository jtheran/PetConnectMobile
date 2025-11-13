import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../styles/global";

const mockPlaces = [
  {
    id: 1,
    name: "Paws & Play Park",
    category: "Parque Canino",
    distance: "0.5 km",
    image:
      "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?w=800&q=80",
  },
  {
    id: 2,
    name: "The Purrfect Cup",
    category: "Café para gatos",
    distance: "1.8 km",
    image:
      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80",
  },
];

const mockServices = [
  {
    id: 1,
    name: "Pet Grooming Express",
    category: "Peluquería y baño",
    distance: "1.2 km",
    image:
      "https://images.unsplash.com/photo-1601758123927-1961e4f6b9a0?w=800&q=80",
  },
  {
    id: 2,
    name: "VetCare Clinic",
    category: "Clínica veterinaria",
    distance: "0.8 km",
    image:
      "https://images.unsplash.com/photo-1628009368237-5b86c69e6b2f?w=800&q=80",
  },
  {
    id: 3,
    name: "Happy Paws Shop",
    category: "Tienda de mascotas",
    distance: "2.3 km",
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
  },
];

export default function MapScreen() {
  const [selectedTab, setSelectedTab] = useState<"places" | "services">("places");

  const data = selectedTab === "places" ? mockPlaces : mockServices;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header similar al de HomeScreen */}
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

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#555" style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Buscar lugares o servicios..."
          placeholderTextColor="#888"
          style={styles.searchInput}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "places" && styles.tabButtonActive,
          ]}
          onPress={() => setSelectedTab("places")}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "places" && styles.tabTextActive,
            ]}
          >
            Lugares Pet Friendly
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "services" && styles.tabButtonActive,
          ]}
          onPress={() => setSelectedTab("services")}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "services" && styles.tabTextActive,
            ]}
          >
            Servicios y Productos
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de lugares/servicios */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.placesList}>
          {data.map((item) => (
            <View key={item.id} style={styles.placeCard}>
              <Image source={{ uri: item.image }} style={styles.placeImage} />
              <View style={styles.placeInfo}>
                <View style={styles.placeHeader}>
                  <Text style={styles.placeName}>{item.name}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.distance}</Text>
                  </View>
                </View>
                <Text style={styles.placeCategory}>{item.category}</Text>

                <View style={styles.buttonRow}>
                  <TouchableOpacity style={styles.smallButton}>
                    <Ionicons
                      name="navigate-outline"
                      size={16}
                      color={colors.primary}
                    />
                    <Text style={styles.buttonText}>Ubicación</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.smallButton}>
                    <Ionicons
                      name="person-circle-outline"
                      size={16}
                      color={colors.primary}
                    />
                    <Text style={styles.buttonText}>Perfil</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },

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

  placesList: {
    gap: 14,
    paddingHorizontal: 16,
  },
  placeCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  placeImage: {
    width: "100%",
    height: 160,
  },
  placeInfo: { padding: 12 },
  placeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  placeName: { fontSize: 16, fontWeight: "600", color: "#222" },
  badge: {
    backgroundColor: "#FFE9CF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: { color: colors.primary, fontWeight: "600", fontSize: 12 },
  placeCategory: { color: "#777", fontSize: 13, marginBottom: 8 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between" },
  smallButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  buttonText: { color: colors.primary, fontWeight: "500", fontSize: 13 },
});
