import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabs from "./BottomTabs";
import { LoginScreen } from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

// Tipos del stack principal
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const isAuthenticated = true; // 🔒 Mock: luego reemplaza con tu lógica real de login

  return (
    <Stack.Navigator
      screenOptions={{
      headerShown: false,
      animation: "fade",
      gestureEnabled: true, // ✅ habilita gestos nativos
      fullScreenGestureEnabled: true, // ✅ gestos tipo edge-to-edge (iOS/Android)
    }}
    >
      {isAuthenticated ? (
        <Stack.Screen name="Main" component={BottomTabs} />
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};
