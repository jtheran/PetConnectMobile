import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/global";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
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

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.profilePicWrapper}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=5" }}
            style={styles.profilePic}
          />
          <TouchableOpacity style={styles.editIcon}>
            <Ionicons name="pencil" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>Alex Johnson</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>Mascotas</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>1.2k</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>340</Text>
            <Text style={styles.statLabel}>Siguiendo</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.followBtn}>
          <Text style={styles.followText}>Seguir</Text>
        </TouchableOpacity>
      </View>

      {/* My Pets Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Mascotas</Text>
        <View style={styles.petsRow}>
          {[
            {
              name: "Buddy",
              breed: "Golden Retriever",
              image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400",
            },
            {
              name: "Max",
              breed: "German Shepherd",
              image: "https://images.unsplash.com/photo-1601758064220-0f3ceaa8c9c5?w=400",
            },
          ].map((pet, index) => (
            <View key={index} style={styles.petCard}>
              <Image source={{ uri: pet.image }} style={styles.petImage} />
              <Text style={styles.petName}>{pet.name}</Text>
              <Text style={styles.petBreed}>{pet.breed}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* My Posts Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Publicaciones</Text>
        <View style={styles.postsRow}>
          {[
            "https://images.unsplash.com/photo-1601758124263-3c28cc3e1d6c?w=400",
            "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400",
            "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=400",
          ].map((img, idx) => (
            <Image key={idx} source={{ uri: img }} style={styles.postImage} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    paddingHorizontal: 16,
  },
  logo: { fontSize: 20, fontWeight: "bold", color: colors.primary },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 10,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarSmall: {
    width: 34,
    height: 34,
    borderRadius: 50,
  },
  profileSection: {
    alignItems: "center",
    marginVertical: 10,
  },
  profilePicWrapper: {
    position: "relative",
  },
  profilePic: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  editIcon: {
    position: "absolute",
    right: 4,
    bottom: 4,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 10,
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
  },
  statLabel: {
    color: "#777",
    fontSize: 13,
  },
  followBtn: {
    marginTop: 10,
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  followText: {
    color: "#fff",
    fontWeight: "bold",
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  petsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  petCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  petImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 6,
  },
  petName: {
    fontWeight: "600",
    color: "#333",
  },
  petBreed: {
    color: "#777",
    fontSize: 12,
  },
  postsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  postImage: {
    width: "32%",
    height: 90,
    borderRadius: 10,
  },
});
