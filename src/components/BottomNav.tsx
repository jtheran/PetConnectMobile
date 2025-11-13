import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../styles/global";

export default function BottomNav({ state, descriptors, navigation }) {
  if (!state || !state.routes) {
    console.warn("⚠️ BottomNav: no se recibieron props del Tab.Navigator");
    return null;
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
      <View style={styles.navContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;
          let iconName;

          if (route.name === "Home") iconName = isFocused ? "home" : "home-outline";
          else if (route.name === "Map") iconName = isFocused ? "map" : "map-outline";
          else if (route.name === "Create") iconName = "add";
          else if (route.name === "Messages")
            iconName = isFocused ? "chatbubble" : "chatbubble-outline";
          else if (route.name === "Profile")
            iconName = isFocused ? "person" : "person-outline";

          const color = isFocused ? colors.primary : "#666";

          const onPress = () => {
            const event = navigation.emit({ type: "tabPress", target: route.key });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (route.name === "Create") {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.centerButton}
                activeOpacity={0.7}
              >
                <Ionicons name={iconName} size={32} color="#fff" />
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.7}
            >
              <Ionicons name={iconName} size={26} color={color} />
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    height: 70,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
  },
  centerButton: {
    backgroundColor: colors.primary,
    borderRadius: 50,
    padding: 16,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
});
