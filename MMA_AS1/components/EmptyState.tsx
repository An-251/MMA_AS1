/*
PURPOSE:
Hiển thị khi không có dữ liệu.

Ví dụ:

"No task found"

Dùng cho:

Todo page
Completed page

Lý do tạo:
Tránh lặp UI empty.
*/

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

interface EmptyStateProps {
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = "Tap the + button to add your first task.",
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📋</Text>
      <Text style={styles.title}>No Tasks Yet</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  icon: {
    fontSize: 56,
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.fontSize.lg,
    fontWeight: "700",
    color: theme.colors.text,
    textAlign: "center",
  },
  message: {
    fontSize: theme.fontSize.md,
    color: theme.colors.subtext,
    textAlign: "center",
    lineHeight: 24,
  },
});