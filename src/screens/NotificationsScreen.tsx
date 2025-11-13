import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const NotificationsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.text}>🔔 No tienes notificaciones por ahora</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 16, color: "#444" },
});
