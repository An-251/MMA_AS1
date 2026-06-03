/*
PURPOSE:
Component hiển thị 1 task.

Dùng tại:

index.tsx
completed.tsx

Chứa:

Title
Detail

Edit
Delete
Complete

Lý do tạo:
Tránh viết UI card nhiều lần.
*/

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { theme } from "../constants/theme";

interface FABProps {
  onPress: () => void;
}

export const FAB: React.FC<FABProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityLabel="Add new task"
      accessibilityRole="button"
    >
      <Ionicons name="add" size={32} color={theme.colors.secondary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: theme.spacing.xl,
    right: theme.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    // Android shadow
    elevation: 8,
  },
});