import React, { createContext, useContext, useEffect, useState } from 'react';
import { Task } from '../types/task';
import { taskStorage } from '../services/taskStorage';

interface TaskContextData {
  tasks: Task[];
  isLoading: boolean;
  addTask: (task: Task) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
  getTask: (id: string) => Task | undefined;
  reload: () => Promise<void>;
}

const TaskContext = createContext<TaskContextData>({} as TaskContextData);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const reload = async () => {
    setIsLoading(true);
    const loaded = await taskStorage.getAll();
    setTasks(loaded);
    setIsLoading(false);
  };

  useEffect(() => {
    reload();
  }, []);

  const addTask = async (task: Task) => {
    await taskStorage.add(task);
    setTasks((prev) => [...prev, task]);
  };

  const updateTask = async (updated: Task) => {
    await taskStorage.update(updated);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const removeTask = async (id: string) => {
    await taskStorage.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const getTask = (id: string) => tasks.find((t) => t.id === id);

  return (
    <TaskContext.Provider value={{ tasks, isLoading, addTask, updateTask, removeTask, getTask, reload }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext(): TaskContextData {
  return useContext(TaskContext);
}
