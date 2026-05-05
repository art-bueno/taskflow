import { useState, useMemo } from 'react';
import { Task, TaskStatus } from '../types/task';
import { useTaskContext } from '../context/TaskContext';
import { generateId } from '../utils/generateId';

export type FilterOption = 'todos' | TaskStatus;

export function useTasks() {
  const { tasks, isLoading, addTask, updateTask, removeTask, getTask } = useTaskContext();
  const [filter, setFilter] = useState<FilterOption>('todos');

  const filteredTasks = useMemo(() => {
    if (filter === 'todos') return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  const createTask = async (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const task: Task = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    await addTask(task);
    return task;
  };

  const editTask = async (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    const existing = getTask(id);
    if (!existing) return;
    const updated: Task = {
      ...existing,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await updateTask(updated);
    return updated;
  };

  const deleteTask = async (id: string) => {
    await removeTask(id);
  };

  const stats = useMemo(() => ({
    total: tasks.length,
    pendente: tasks.filter((t) => t.status === 'pendente').length,
    em_andamento: tasks.filter((t) => t.status === 'em_andamento').length,
    concluida: tasks.filter((t) => t.status === 'concluida').length,
  }), [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    isLoading,
    filter,
    setFilter,
    createTask,
    editTask,
    deleteTask,
    getTask,
    stats,
  };
}
