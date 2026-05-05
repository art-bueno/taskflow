import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { FilterOption } from '../hooks/useTasks';
import { useTheme } from '../context/ThemeContext';

interface FilterBarProps {
  current: FilterOption;
  onChange: (filter: FilterOption) => void;
  counts: { todos: number; pendente: number; em_andamento: number; concluida: number };
}

const filters: { key: FilterOption; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'pendente', label: 'Pendente' },
  { key: 'em_andamento', label: 'Em andamento' },
  { key: 'concluida', label: 'Concluida' },
];

export function FilterBar({ current, onChange, counts }: FilterBarProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {filters.map((f) => {
        const isActive = current === f.key;
        const count = counts[f.key];
        return (
          <TouchableOpacity
            key={f.key}
            onPress={() => onChange(f.key)}
            style={[
              styles.chip,
              {
                backgroundColor: isActive ? colors.primary : colors.surface,
                borderColor: isActive ? colors.primary : colors.border,
              },
            ]}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, { color: isActive ? '#FFF' : colors.textSecondary }]}>
              {f.label}
            </Text>
            <View style={[styles.countBadge, { backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : colors.surfaceAlt }]}>
              <Text style={[styles.count, { color: isActive ? '#FFF' : colors.textMuted }]}>{count}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 6,
  },
  label: { fontSize: 13, fontWeight: '600' },
  countBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 10 },
  count: { fontSize: 11, fontWeight: '700' },
});
