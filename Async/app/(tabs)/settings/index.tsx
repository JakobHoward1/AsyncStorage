import {
  StyleSheet,
  Text,
  View,
  Switch,
  Pressable,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppCard from "@/components/app-card";
import { theme } from "@/styles/theme";
import * as storage from "@/lib/storage";

const Settings = () => {
  const [notification, setNotification] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const loadSettings = async () => {
      const savedNotifications = await storage.get<boolean>(
        storage.STORAGE_KEY.NOTIFICATIONS,
      );
      if (savedNotifications !== null) {
        setNotification(savedNotifications);
      }
      const savedTheme = await storage.get<boolean>(
        storage.STORAGE_KEY.THEME,
      );
      if (savedTheme !== null) {
        setDarkMode(savedTheme);
      }

      setIsLoading(false);
    };
    loadSettings();
  }, []);

  const handleToggle = async (value: boolean) => {
    setNotification(value);
    await storage.set(storage.STORAGE_KEY.NOTIFICATIONS, value);
  };

  const handleDarkModeToggle = async (value: boolean) => {
    setDarkMode(value);
    await storage.set(storage.STORAGE_KEY.THEME, value);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.color.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Setting</Text>

      <AppCard
        title="Notifications"
        subtitle="Enable app notifications"
        right={<Switch value={notification} onValueChange={handleToggle} />}
      />

      <AppCard
        title="Dark Mode"
        subtitle="Use dark theme"
        right={<Switch value={darkMode} onValueChange={handleDarkModeToggle} />}
      />
      <Text style={styles.storedLabel}>Stored: {String(darkMode)}</Text>

      <Pressable onPress={() => router.push("/(tabs)/settings/profile")}>
        <AppCard
          title="Account"
          subtitle="Update profile settings"
          right={
            <Ionicons
              name="chevron-forward"
              size={24}
              color={theme.color.primary}
            />
          }
        />
      </Pressable>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.screen,
    backgroundColor: theme.color.bg,
  },
  h1: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
    color: theme.color.text,
  },
  storedLabel: {
    fontSize: 12,
    color: theme.color.text,
    marginBottom: 8,
    opacity: 0.6,
  },
});
