import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TaskStackParamList } from '../../types/navigation';
import { TaskStatus, TaskPriority } from '../../types/task';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../hooks/useTasks';
import { api, Category, getCategoryIcon } from '../../services/api';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskForm'>;
  route: RouteProp<TaskStackParamList, 'TaskForm'>;
};

const STATUSES: { value: TaskStatus; label: string }[] = [
  { value: 'pendente', label: 'Pendente' },
  { value: 'em_andamento', label: 'Em andamento' },
  { value: 'concluida', label: 'Concluida' },
];

const PRIORITIES: { value: TaskPriority; label: string }[] = [
  { value: 'baixa', label: 'Baixa' },
  { value: 'media', label: 'Media' },
  { value: 'alta', label: 'Alta' },
];

export function TaskFormScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const { createTask, editTask, getTask } = useTasks();
  const taskId = route.params?.taskId;
  const isEdit = !!taskId;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pendente');
  const [priority, setPriority] = useState<TaskPriority>('media');
  const [category, setCategory] = useState('');
  const [categoryIcon, setCategoryIcon] = useState('??');
  const [categories, setCategories] = useState<Category[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<{ title?: string }>({});

  useEffect(() => {
    if (isEdit && taskId) {
      const task = getTask(taskId);
      if (task) {
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
        setPriority(task.priority);
        setCategory(task.category);
        setCategoryIcon(task.categoryIcon);
      }
    }
  }, [taskId]);

  useEffect(() => {
    api.getCategories().then((cats) => {
      setCategories(cats);
    }).catch(() => {}).finally(() => setCatLoading(false));
  }, []);

  const validate = () => {
    const newErrors: { title?: string } = {};
    if (!title.trim()) newErrors.title = 'O titulo e obrigatorio.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      if (isEdit && taskId) {
        await editTask(taskId, { title: title.trim(), description, status, priority, category, categoryIcon });
      } else {
        await createTask({ title: title.trim(), description, status, priority, category: category || 'Geral', categoryIcon: categoryIcon || '??' });
      }
      navigation.goBack();
    } catch {
      Alert.alert('Erro', 'Nao foi possivel salvar a tarefa.');
    } finally {
      setSaving(false);
    }
  };

  const selectCategory = (cat: Category) => {
    setCategory(cat.name);
    setCategoryIcon(getCategoryIcon(cat.slug));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.navBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: colors.primary }]}>{'<'} Voltar</Text>
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: colors.text }]}>{isEdit ? 'Editar Tarefa' : 'Nova Tarefa'}</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <CustomInput
          label="Titulo *"
          placeholder="Digite o titulo da tarefa"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
        />
        <CustomInput
          label="Descricao"
          placeholder="Descreva a tarefa (opcional)"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Status</Text>
        <View style={styles.optionRow}>
          {STATUSES.map((s) => (
            <TouchableOpacity
              key={s.value}
              onPress={() => setStatus(s.value)}
              style={[
                styles.optionChip,
                {
                  backgroundColor: status === s.value ? colors.primary : colors.surface,
                  borderColor: status === s.value ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={{ color: status === s.value ? '#FFF' : colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Prioridade</Text>
        <View style={styles.optionRow}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity
              key={p.value}
              onPress={() => setPriority(p.value)}
              style={[
                styles.optionChip,
                {
                  backgroundColor: priority === p.value ? colors.primary : colors.surface,
                  borderColor: priority === p.value ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={{ color: priority === p.value ? '#FFF' : colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
                {p.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Categoria</Text>
        {catLoading ? (
          <ActivityIndicator color={colors.primary} style={{ marginVertical: 12 }} />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.slug}
                onPress={() => selectCategory(cat)}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: category === cat.name ? colors.primary : colors.surface,
                    borderColor: category === cat.name ? colors.primary : colors.border,
                  },
                ]}
              >
                <View style={[styles.catIconBox, { backgroundColor: category === cat.name ? 'rgba(255,255,255,0.2)' : colors.surfaceAlt }]}>
                  <Text style={[styles.catIconText, { color: category === cat.name ? '#FFF' : colors.primary }]}>
                    {getCategoryIcon(cat.slug)}
                  </Text>
                </View>
                <Text style={{ color: category === cat.name ? '#FFF' : colors.textSecondary, fontSize: 11, fontWeight: '600' }}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={styles.actions}>
          <CustomButton title="Cancelar" variant="ghost" onPress={() => navigation.goBack()} style={styles.actionBtn} />
          <CustomButton title={isEdit ? 'Salvar' : 'Criar'} onPress={handleSave} loading={saving} style={styles.actionBtn} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { width: 80 },
  backText: { fontSize: 15, fontWeight: '600' },
  navTitle: { fontSize: 17, fontWeight: '700' },
  scroll: { padding: 20, paddingBottom: 60 },
  sectionLabel: { fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 4 },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  optionChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  catScroll: { marginBottom: 16 },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 8,
    gap: 6,
  },
  catIconBox: { width: 28, height: 28, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  catIconText: { fontSize: 10, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24 },
  actionBtn: { flex: 1 },
});
