import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TaskStackParamList } from '../../types/navigation';
import { Header } from '../../components/Header';
import { TaskCard } from '../../components/TaskCard';
import { FilterBar } from '../../components/FilterBar';
import { EmptyState } from '../../components/EmptyState';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../hooks/useTasks';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskList'>;
};

export function TaskListScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { tasks, filter, setFilter, stats, isLoading } = useTasks();

  const counts = {
    todos: stats.total,
    pendente: stats.pendente,
    em_andamento: stats.em_andamento,
    concluida: stats.concluida,
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Tarefas" />
      <FilterBar current={filter} onChange={setFilter} counts={counts} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          />
        )}
        ListEmptyComponent={
          isLoading ? null : (
            <EmptyState
              title="Nenhuma tarefa aqui"
              subtitle={filter === 'todos' ? 'Crie sua primeira tarefa!' : 'Sem tarefas com esse filtro.'}
              actionLabel={filter === 'todos' ? 'Criar tarefa' : undefined}
              onAction={filter === 'todos' ? () => navigation.navigate('TaskForm', {}) : undefined}
            />
          )
        }
        contentContainerStyle={tasks.length === 0 ? styles.emptyContent : styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('TaskForm', {})}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { paddingVertical: 8, paddingBottom: 100 },
  emptyContent: { flex: 1 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: { color: '#FFF', fontSize: 30, lineHeight: 34 },
});
