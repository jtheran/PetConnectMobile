import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const CreateScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const scaleAnim = new Animated.Value(0);

  const toggleModal = () => {
    if (modalVisible) {
      Animated.spring(scaleAnim, { toValue: 0, useNativeDriver: true }).start(() =>
        setModalVisible(false)
      );
    } else {
      setModalVisible(true);
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
    }
  };

  const OptionButton = ({ icon, label, onPress }: any) => (
    <TouchableOpacity style={styles.optionButton} onPress={onPress}>
      <Ionicons name={icon} size={22} color="#fff" style={styles.optionIcon} />
      <Text style={styles.optionText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Botón flotante */}
      <TouchableOpacity style={styles.fabButton} onPress={toggleModal}>
        <Ionicons name={modalVisible ? "close" : "add"} size={30} color="#fff" />
      </TouchableOpacity>

      {/* Modal de opciones */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <TouchableOpacity
          style={styles.modalBackground}
          activeOpacity={1}
          onPress={toggleModal}
        >
          <Animated.View
            style={[
              styles.modalContainer,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Text style={styles.modalTitle}>Crear nuevo</Text>

            <OptionButton
              icon="document-text-outline"
              label="Reporte"
              onPress={() => console.log("Crear reporte")}
            />
            <OptionButton
              icon="create-outline"
              label="Post"
              onPress={() => console.log("Crear post")}
            />
            <OptionButton
              icon="people-outline"
              label="Grupo"
              onPress={() => console.log("Crear grupo")}
            />
            <OptionButton
              icon="paw-outline"
              label="Mascota"
              onPress={() => console.log("Agregar mascota")}
            />
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  fabButton: {
    backgroundColor: "#ff7f32", // Naranja brillante
    width: 65,
    height: 65,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 25,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: 260,
    backgroundColor: "#1E1E1E",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 12,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2C2C2C",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    width: "100%",
    marginTop: 10,
  },
  optionIcon: { marginRight: 12 },
  optionText: { color: "#fff", fontSize: 16 },
});

export default CreateScreen;
