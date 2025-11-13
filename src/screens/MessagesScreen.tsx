import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/global";

export default function MessagesScreen() {
  const [activeTab, setActiveTab] = useState<"Privados" | "Grupos">("Privados");

  // Datos de ejemplo (reemplazables)
  const privateChats = [
    {
      id: "1",
      name: "Laura Gómez",
      lastMessage: "¿Confirmamos la reunión de mañana?",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: "2",
      name: "Carlos Ruiz",
      lastMessage: "Perfecto, ya quedó todo listo.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
  ];

  const groupChats = [
    {
      id: "1",
      name: "Equipo de Ventas 💼",
      lastMessage: "Revisemos los resultados trimestrales.",
      avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140061.png",
    },
    {
      id: "2",
      name: "Amigos del Fútbol ⚽",
      lastMessage: "¡Partido el sábado a las 5 PM!",
      avatar: "https://cdn-icons-png.flaticon.com/512/194/194938.png",
    },
  ];

  const renderChat = ({ item }) => (
    <TouchableOpacity style={styles.chatCard}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.chatInfo}>
        <Text style={styles.chatName}>{item.name}</Text>
        <Text style={styles.chatMessage}>{item.lastMessage}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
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
        {["Privados", "Grupos"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as "Privados" | "Grupos")}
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

      {/* Chats */}
      <FlatList
        data={activeTab === "Privados" ? privateChats : groupChats}
        renderItem={renderChat}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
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

  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  avatar: { width: 55, height: 55, borderRadius: 27, marginRight: 12 },
  chatInfo: { flex: 1 },
  chatName: { fontWeight: "bold", fontSize: 15, color: "#333" },
  chatMessage: { color: "#777", marginTop: 2, fontSize: 13 },
});
