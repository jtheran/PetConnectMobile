import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const PostCard = ({ post }: { post: any }) => (
  <View style={styles.card}>
    <Text style={styles.author}>{post.author}</Text>
    <Text style={styles.text}>{post.text}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  author: { fontWeight: "bold", marginBottom: 4 },
  text: { color: "#333" },
});
