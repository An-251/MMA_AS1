/*
PURPOSE:
Hiển thị các task đã hoàn thành.

Dữ liệu:

todos.filter(
    task.completed===true
)

Lý do tạo:
Tách riêng completed task khỏi trang chính.
*/
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { EmptyState } from "../../components/EmptyState";
import ScreenHeader from "../../components/ScreenHeader";
import { TodoCard } from "../../components/TodoCard";
import { theme } from "../../constants/theme";
import { useTodo } from "../../hooks/useTodo";
import { Todo } from "../../types/todo";

export default function CompletedScreen() {
  const router = useRouter();
  const { todos, deleteTodo, toggleComplete } = useTodo();

  const completedTodos = todos.filter((todo) => todo.completed);

  const handleEdit = (todo: Todo) => {
    router.push(`/edit/${todo.id}` as any);
  };
  const ListHeader = (
    <ScreenHeader
      title="Completed Task"
      subtitle={`${completedTodos.length} task${
        completedTodos.length !== 1 ? "s" : ""
      } completed`}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          data={completedTodos}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ListHeader}
          ListHeaderComponentStyle={styles.listHeader}
          renderItem={({ item }) => (
            <TodoCard
              todo={item}
              onDelete={deleteTodo}
            />
          )}
          contentContainerStyle={[
            styles.listContent,
            completedTodos.length === 0 && styles.listContentEmpty,
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState message="Tasks you complete will appear here." />
          }
        />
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
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  listHeader: {
    marginBottom: theme.spacing.md,
  },
  listContentEmpty: {
    flex: 1,
  },
});