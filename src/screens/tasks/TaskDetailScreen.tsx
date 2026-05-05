import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TaskStackParamList } from '../../types/navigation';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../hooks/useTasks';
import { StatusBadge } from '../../components/StatusBadge';
import { CustomButton } from '../../components/CustomButton';
import { formatDate } from '../../utils/formatDate';

type Props = {
  navigation: NativeStackNavigationProp<TaskStackParamList, 'TaskDetail'>;
  route: RouteProp<TaskStackParamList, 'TaskDetail'>;
};

export function TaskDetailScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const { getTask, deleteTask } = useTasks();
  const task = getTask(route.params.taskId);

  if (!task) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.navBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => navigation.navigate('TaskList')} style={styles.backBtn}>
            <Text style={[styles.backText, { color: colors.primary }]}>{'<'} Voltar</Text>
          </TouchableOpacity>
          <Text style={[styles.navTitle, { color: colors.text }]}>Detalhe</Text>
          <View style={{ width: 60 }} />
        </View>
        <Text style={{ color: colors.text, textAlign: 'center', marginTop: 80 }}>
          Tarefa nao encontrada.
        </Text>
      </View>
    );
  }

  const handleDelete = () => {
    // Captura o id antes de qualquer re-render
    const idToDelete = task.id;
    const titleToDelete = task.title;

    Alert.alert(
      'Excluir tarefa',
      `Deseja excluir "${titleToDelete}"? Esta acao nao pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            // Navega PRIMEIRO — antes do setTasks re-renderizar este componente
            navigation.navigate('TaskList');
            // Deleta depois da navegação estar em andamento
            deleteTask(idToDelete).catch(() => {
              Alert.alert('Erro', 'Nao foi possivel excluir. Tente novamente.');
            });
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.navBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.navigate('TaskList')} style={styles.backBtn}>
          <Text style={[styles.backText, { color: colors.primary }]}>{'<'} Voltar</Text>
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: colors.text }]}>Detalhe</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconRow}>
          <View style={[styles.bigIconBox, { backgroundColor: colors.primaryLight }]}>
            <Text style={[styles.bigIconText, { color: colors.primary }]}>{task.categoryIcon}</Text>
          </View>
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>

        <View style={styles.badgeRow}>
          <StatusBadge status={task.status} />
          <StatusBadge priority={task.priority} />
          <View style={[styles.catBadge, { backgroundColor: colors.primaryLight }]}>
            <Text style={[styles.catText, { color: colors.primary }]}>{task.category}</Text>
          </View>
        </View>

        {task.description ? (
          <View style={[styles.descCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.descLabel, { color: colors.textMuted }]}>Descricao</Text>
            <Text style={[styles.descText, { color: colors.text }]}>{task.description}</Text>
          </View>
        ) : null}

        <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <InfoRow label="Criado em" value={formatDate(task.createdAt)} colors={colors} />
          <InfoRow label="Atualizado em" value={formatDate(task.updatedAt)} colors={colors} />
          <InfoRow label="Categoria" value={`${task.categoryIcon} ${task.category}`} colors={colors} />
        </View>

        <View style={styles.actions}>
          <CustomButton
            title="Editar"
            onPress={() => navigation.navigate('TaskForm', { taskId: task.id })}
            style={styles.actionBtn}
          />
          <CustomButton
            title="Excluir"
            variant="danger"
            onPress={handleDelete}
            style={styles.actionBtn}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function InfoRow({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: { textMuted: string; text: string; border: string };
}) {
  return (
    <View style={[infoStyles.row, { borderBottomColor: colors.border }]}>
      <Text style={[infoStyles.label, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[infoStyles.value, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1 },
  label: { fontSize: 13 },
  value: { fontSize: 13, fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
});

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
  iconRow: { alignItems: 'center', marginBottom: 16 },
  bigIconBox: { width: 80, height: 80, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  bigIconText: { fontSize: 22, fontWeight: '800' },
  title: { fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 16, lineHeight: 30 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 24 },
  catBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  catText: { fontSize: 11, fontWeight: '600' },
  descCard: { borderRadius: 14, padding: 16, borderWidth: 1, marginBottom: 16 },
  descLabel: { fontSize: 11, fontWeight: '700', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  descText: { fontSize: 14, lineHeight: 20 },
  infoCard: { borderRadius: 14, padding: 16, borderWidth: 1, marginBottom: 24 },
  actions: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1 },
});
