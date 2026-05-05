import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/task';
import { useTheme } from '../context/ThemeContext';
import { StatusBadge } from './StatusBadge';
import { formatDateShort } from '../utils/formatDate';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
}

export function TaskCard({ task, onPress }: TaskCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.border }]}
    >
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.iconText, { color: colors.primary }]}>{task.categoryIcon}</Text>
        </View>
        <View style={styles.badges}>
          <StatusBadge status={task.status} />
          <StatusBadge priority={task.priority} />
        </View>
      </View>
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
        {task.title}
      </Text>
      {task.description ? (
        <Text style={[styles.description, { color: colors.textMuted }]} numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}
      <View style={styles.footer}>
        <View style={[styles.categoryChip, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.categoryText, { color: colors.primary }]}>{task.category}</Text>
        </View>
        <Text style={[styles.date, { color: colors.textMuted }]}>
          {formatDateShort(task.updatedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: { fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4, lineHeight: 22 },
  description: { fontSize: 13, lineHeight: 18, marginBottom: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  categoryChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  categoryText: { fontSize: 11, fontWeight: '600' },
  date: { fontSize: 11 },
});
