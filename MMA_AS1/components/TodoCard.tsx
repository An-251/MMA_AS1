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

import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "../constants/theme";
import { Todo } from "../types/todo";

interface TodoCardProps {
  todo: Todo;
  onEdit?: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onToggleComplete?: (id: string) => void;
}

export const TodoCard: React.FC<TodoCardProps> = ({
  todo,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  return (
    <View style={[styles.card, todo.completed && styles.cardCompleted]}>
      {/* Left accent bar for completed state */}
      {todo.completed && <View style={styles.completedAccentBar} />}

      {/* Card Body */}
      <View style={styles.body}>
        {/* Title */}
        <Text
          style={[styles.title, todo.completed && styles.titleCompleted]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {todo.title}
        </Text>

        {/* Detail */}
        {!!todo.detail && (
          <Text
            style={[styles.detail, todo.completed && styles.detailCompleted]}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {todo.detail}
          </Text>
        )}

        {/* Created Date */}
        <Text style={styles.date}>
          {new Date(todo.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Actions Row */}
      <View style={styles.actionsRow}>
        {/* Complete Button */}
        {onToggleComplete ? (
          <TouchableOpacity
            style={[
              styles.actionBtn,
              styles.completeBtn,
              todo.completed && styles.completeBtnActive,
            ]}
            onPress={() => {
              // Debug: log when complete button pressed
              try {
                // eslint-disable-next-line no-console
                console.log("TodoCard.complete pressed", { id: todo.id, completed: todo.completed });
              } catch (e) {}
              onToggleComplete(todo.id);
            }}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.actionBtnText,
                styles.completeBtnText,
                todo.completed && styles.completeBtnTextActive,
              ]}
            >
              {todo.completed ? "✓  Done" : "○  Complete"}
            </Text>
          </TouchableOpacity>
        ) : (
          <View
            style={[
              styles.actionBtn,
              styles.completeBtn,
              todo.completed && styles.completeBtnActive,
            ]}
            pointerEvents="none"
          >
            <Text
              style={[
                styles.actionBtnText,
                styles.completeBtnText,
                todo.completed && styles.completeBtnTextActive,
              ]}
            >
              {todo.completed ? "✓  Done" : "○  Complete"}
            </Text>
          </View>
        )}

        {/* Right side: Edit + Delete */}
        <View style={styles.rightActions}>
          {/* Edit Button */}
          {typeof onEdit === "function" && (
            <TouchableOpacity
              style={[styles.actionBtn, styles.editBtn]}
              onPress={() => onEdit(todo)}
              activeOpacity={0.7}
            >
              <Text style={[styles.actionBtnText, styles.editBtnText]}>
                ✎  Edit
              </Text>
            </TouchableOpacity>
          )}

          {/* Delete Button */}
          <TouchableOpacity
            style={[styles.actionBtn, styles.deleteBtn]}
            onPress={() => onDelete(todo.id)}
            activeOpacity={0.7}
          >
            <Text style={[styles.actionBtnText, styles.deleteBtnText]}>
              ✕  Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.sm,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
    // iOS shadow
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    // Android shadow
    elevation: 4,
  },
  cardCompleted: {
    borderColor: theme.colors.success + "66",
    opacity: 0.9,
  },
  completedAccentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: theme.colors.success,
    borderTopLeftRadius: theme.radius.lg,
    borderBottomLeftRadius: theme.radius.lg,
  },
  body: {
    paddingLeft: 6,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.md,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    letterSpacing: 0.1,
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: theme.colors.text,
  },
  detail: {
    fontSize: theme.fontSize.sm + 1,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: theme.spacing.sm,
  },
  detailCompleted: {
    color: theme.colors.text + "88",
  },
  date: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary + "AA",
    fontWeight: "500",
    marginTop: theme.spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginBottom: theme.spacing.sm,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rightActions: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  actionBtn: {
    paddingHorizontal: theme.spacing.sm + 4,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnText: {
    fontSize: theme.fontSize.sm + 1,
    fontWeight: "600",
  },
  completeBtn: {
    backgroundColor: theme.colors.success + "18",
    borderColor: theme.colors.success + "66",
  },
  completeBtnActive: {
    backgroundColor: theme.colors.success + "28",
    borderColor: theme.colors.success,
  },
  completeBtnText: {
    color: theme.colors.success,
  },
  completeBtnTextActive: {
    color: theme.colors.success,
  },
  editBtn: {
    backgroundColor: theme.colors.primary + "15",
    borderColor: theme.colors.primary + "66",
  },
  editBtnText: {
    color: theme.colors.primary,
  },
  deleteBtn: {
    backgroundColor: theme.colors.danger + "15",
    borderColor: theme.colors.danger + "66",
  },
  deleteBtnText: {
    color: theme.colors.danger,
  },
});