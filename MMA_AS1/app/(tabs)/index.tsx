/*
PURPOSE:
Trang chính hiển thị toàn bộ Todo.

Chức năng:

- Hiển thị FlatList
- Edit task
- Delete task
- Mark completed
- Mở Add Task screen

UI tương ứng:

TODO PAGE
*/
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { DashboardCard } from "../../components/DashboardCard";
import { EmptyState } from "../../components/EmptyState";
import { FAB } from "../../components/FAB";
import ScreenHeader from "../../components/ScreenHeader";
import { TodoCard } from "../../components/TodoCard";
import { theme } from "../../constants/theme";
import { useTodo } from "../../hooks/useTodo";
import { Todo } from "../../types/todo";

export default function IndexScreen() {
  const router = useRouter();
  const { todos, deleteTodo, toggleComplete } = useTodo();

  const incompleteTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  const handleEdit = (todo: Todo) => {
    router.push(`/edit/${todo.id}` as any);
  };

  const handleAdd = () => {
    router.push("/add-task" as any);
  };

  const ListHeader = (
    <>
      <ScreenHeader
        title="TODO APP"
        subtitle={`${incompleteTodos.length} task${
          incompleteTodos.length !== 1 ? "s" : ""
        } remaining`}
      />
      <DashboardCard
        total={todos.length}
        completed={completedTodos.length}
        pending={incompleteTodos.length}
      />
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Pending Tasks</Text>
        <Text style={styles.sectionCount}>{incompleteTodos.length}</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          data={incompleteTodos}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ListHeader}
          renderItem={({ item }) => (
            <TodoCard
              todo={item}
              onEdit={handleEdit}
              onDelete={deleteTodo}
              onToggleComplete={toggleComplete}
            />
          )}
          contentContainerStyle={[
            styles.listContent,
            incompleteTodos.length === 0 && styles.listContentEmpty,
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState message="Tap the + button to add your first task." />
          }
        />

        <FAB onPress={handleAdd} />
      </View>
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
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xs,
  },
  sectionTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: "700",
    color: theme.colors.text,
  },
  sectionCount: {
    fontSize: theme.fontSize.sm,
    fontWeight: "700",
    color: theme.colors.primary,
    backgroundColor: theme.colors.primary + "18",
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.radius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.primary + "44",
  },
  listContent: {
    paddingBottom: 100,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
});