import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { Header } from '../../components/Header';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { api, Quote } from '../../services/api';
import { useTasks } from '../../hooks/useTasks';
import { TabParamList } from '../../types/navigation';

export function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { stats } = useTasks();
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchQuote = async () => {
    setQuoteLoading(true);
    setQuoteError('');
    try {
      const q = await api.getRandomQuote();
      setQuote(q);
    } catch {
      setQuoteError('Nao foi possivel carregar a frase do dia.');
    } finally {
      setQuoteLoading(false);
    }
  };

  useEffect(() => { fetchQuote(); }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchQuote();
    setRefreshing(false);
  };

  const statCards = [
    { label: 'Total', value: stats.total, color: colors.primary },
    { label: 'Pendentes', value: stats.pendente, color: colors.warning },
    { label: 'Em andamento', value: stats.em_andamento, color: colors.info },
    { label: 'Concluidas', value: stats.concluida, color: colors.success },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Frase do dia</Text>
        <View style={[styles.quoteCard, { backgroundColor: colors.primary }]}>
          {quoteLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : quoteError ? (
            <View>
              <Text style={styles.quoteErrorText}>{quoteError}</Text>
              <TouchableOpacity onPress={fetchQuote} style={styles.retryBtn}>
                <Text style={styles.retryText}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.quoteText}>"{quote?.quote}"</Text>
              <Text style={styles.quoteAuthor}>— {quote?.author}</Text>
            </>
          )}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Suas tarefas</Text>
        <View style={styles.statsGrid}>
          {statCards.map((s) => (
            <TouchableOpacity
              key={s.label}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => navigation.navigate('Tasks')}
              activeOpacity={0.8}
            >
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.welcomeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.welcomeTitle, { color: colors.text }]}>
            Bem-vindo ao TaskFlow!
          </Text>
          <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>
            {user?.role === 'admin'
              ? 'Como administrador, voce tem acesso completo ao sistema.'
              : 'Gerencie suas tarefas e aumente sua produtividade.'}
          </Text>
          <TouchableOpacity
            style={[styles.ctaBtn, { backgroundColor: colors.primaryLight }]}
            onPress={() => navigation.navigate('Tasks')}
            activeOpacity={0.8}
          >
            <Text style={[styles.ctaText, { color: colors.primary }]}>Ver minhas tarefas</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  quoteCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    minHeight: 100,
    justifyContent: 'center',
  },
  quoteText: { color: '#FFF', fontSize: 15, fontStyle: 'italic', lineHeight: 22, marginBottom: 8 },
  quoteAuthor: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600', textAlign: 'right' },
  quoteErrorText: { color: '#FFF', fontSize: 13, textAlign: 'center', marginBottom: 8 },
  retryBtn: { alignSelf: 'center', padding: 8 },
  retryText: { color: '#FFF', fontWeight: '700', textDecorationLine: 'underline' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1,
    minWidth: '44%',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  statValue: { fontSize: 28, fontWeight: '800' },
  statLabel: { fontSize: 12, marginTop: 2 },
  welcomeCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
  },
  welcomeTitle: { fontSize: 17, fontWeight: '700', marginBottom: 8 },
  welcomeText: { fontSize: 14, lineHeight: 20, marginBottom: 16 },
  ctaBtn: { padding: 12, borderRadius: 10, alignItems: 'center' },
  ctaText: { fontWeight: '700', fontSize: 14 },
});
