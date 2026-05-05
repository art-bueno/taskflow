import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskStatus, TaskPriority } from '../types/task';
import { useTheme } from '../context/ThemeContext';

interface StatusBadgeProps {
  status?: TaskStatus;
  priority?: TaskPriority;
}

export function StatusBadge({ status, priority }: StatusBadgeProps) {
  const { colors } = useTheme();

  if (status) {
    const config: Record<TaskStatus, { label: string; color: string; bg: string }> = {
      pendente: { label: 'Pendente', color: colors.warning, bg: '#FEF3C7' },
      em_andamento: { label: 'Em andamento', color: colors.info, bg: '#DBEAFE' },
      concluida: { label: 'Concluída', color: colors.success, bg: '#D1FAE5' },
    };
    const { label, color, bg } = config[status];
    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <Text style={[styles.text, { color }]}>{label}</Text>
      </View>
    );
  }

  if (priority) {
    const config: Record<TaskPriority, { label: string; color: string; bg: string }> = {
      baixa: { label: '↓ Baixa', color: colors.success, bg: '#D1FAE5' },
      media: { label: '→ Média', color: colors.warning, bg: '#FEF3C7' },
      alta: { label: '↑ Alta', color: colors.error, bg: '#FEE2E2' },
    };
    const { label, color, bg } = config[priority];
    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <Text style={[styles.text, { color }]}>{label}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
});
