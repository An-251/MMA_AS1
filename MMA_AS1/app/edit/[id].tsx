/*
PURPOSE:
Màn hình chỉnh sửa task.

Route dynamic:

edit/1
edit/2

Nhận id từ route.

Chức năng:

- Load task
- Update task

Lý do tạo:
Cho phép sửa từng task riêng biệt.
*/
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ScreenHeader from "../../components/ScreenHeader";
import { theme } from "../../constants/theme";
import { useTodo } from "../../hooks/useTodo";

export default function EditTaskScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { todos, updateTodo } = useTodo();

  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  /** Prefill fields with existing todo data */
  useEffect(() => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      setTitle(todo.title);
      setDetail(todo.detail);
    } else {
      Alert.alert("Error", "Task not found.");
      router.back();
    }
  }, [id, todos]);

  const handleUpdate = () => {
    if (!title.trim()) {
      Alert.alert("Validation", "Title cannot be empty.");
      return;
    }
    updateTodo(id, title, detail);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScreenHeader title="Edit Task" subtitle="Update your task details" />

        {/* Form */}
        <View style={styles.form}>
          {/* Title Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter task title..."
              placeholderTextColor={theme.colors.subtext + "88"}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
              returnKeyType="next"
              autoFocus
            />
          </View>

          {/* Detail Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Detail</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Enter task details..."
              placeholderTextColor={theme.colors.subtext + "88"}
              value={detail}
              onChangeText={setDetail}
              maxLength={500}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              returnKeyType="done"
            />
          </View>

          {/* Actions: Update + Cancel (side-by-side) */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.btn, styles.updateBtn, styles.halfBtn]}
              onPress={handleUpdate}
              activeOpacity={0.8}
            >
              <Text style={styles.updateBtnText}>Update</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, styles.cancelBtn, styles.halfBtn]}
              onPress={() => router.back()}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.backgroundHeader,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  form: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  fieldGroup: {
    gap: theme.spacing.xs,
  },
  label: {
    fontSize: theme.fontSize.sm + 1,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm + 4,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  textArea: {
    minHeight: 110,
    paddingTop: theme.spacing.sm + 4,
  },
  btn: {
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.xs,
  },
  buttonRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
    justifyContent: "space-between",
    marginTop: theme.spacing.md,
  },
  halfBtn: {
    flex: 1,
  },
  updateBtn: {
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  updateBtnText: {
    color: theme.colors.secondary,
    fontSize: theme.fontSize.md,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  cancelBtn: {
    backgroundColor: theme.colors.backgroundHeader,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cancelBtnText: {
    color: theme.colors.textHeader,
    fontSize: theme.fontSize.md,
    fontWeight: "600",
  },
});