import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Header } from '../../components/Header';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { TreatmentPreference } from '../../types/user';

const TREATMENTS: TreatmentPreference[] = ['Sr.', 'Sra.', 'Srta.'];

export function SettingsScreen() {
  const { colors, mode, toggleTheme } = useTheme();
  const { user, updateTreatment } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Configuracoes" />
      <ScrollView contentContainerStyle={styles.scroll}>

        <Text style={[styles.section, { color: colors.textMuted }]}>PERFIL</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatarCircle, { backgroundColor: colors.primaryLight }]}>
            <Text style={[styles.avatarLabel, { color: colors.primary }]}>
              {user?.role === 'admin' ? 'ADM' : 'USR'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.text }]}>{user?.name}</Text>
            <Text style={[styles.profileUsername, { color: colors.textMuted }]}>@{user?.username}</Text>
          </View>
          <View style={[styles.rolePill, { backgroundColor: colors.primaryLight }]}>
            <Text style={[styles.roleText, { color: colors.primary }]}>{user?.role}</Text>
          </View>
        </View>

        <Text style={[styles.section, { color: colors.textMuted }]}>PREFERENCIA DE TRATAMENTO</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.treatmentRow}>
            {TREATMENTS.map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => updateTreatment(t)}
                style={[
                  styles.treatmentChip,
                  {
                    backgroundColor: user?.treatmentPreference === t ? colors.primary : colors.surfaceAlt,
                    borderColor: user?.treatmentPreference === t ? colors.primary : colors.border,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text style={{ color: user?.treatmentPreference === t ? '#FFF' : colors.textSecondary, fontWeight: '700' }}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.treatmentHint, { color: colors.textMuted }]}>
            Previa: Ola, {user?.treatmentPreference ?? ''} {user?.name}!
          </Text>
        </View>

        <Text style={[styles.section, { color: colors.textMuted }]}>APARENCIA</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.themeRow}>
            <View style={styles.themeLabel}>
              <View style={[styles.themeIconBox, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.themeIconText, { color: colors.primary }]}>
                  {mode === 'dark' ? 'ESC' : 'CLR'}
                </Text>
              </View>
              <View>
                <Text style={[styles.themeTitle, { color: colors.text }]}>Tema {mode === 'dark' ? 'Escuro' : 'Claro'}</Text>
                <Text style={[styles.themeSubtitle, { color: colors.textMuted }]}>
                  {mode === 'dark' ? 'Modo noturno ativo' : 'Modo claro ativo'}
                </Text>
              </View>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 60 },
  section: { fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 8, marginTop: 8 },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  avatarCircle: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  avatarLabel: { fontSize: 13, fontWeight: '800' },
  profileInfo: { flex: 1, marginLeft: 12 },
  profileName: { fontSize: 16, fontWeight: '700' },
  profileUsername: { fontSize: 13, marginTop: 2 },
  rolePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  roleText: { fontSize: 12, fontWeight: '700' },
  treatmentRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  treatmentChip: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center', borderWidth: 1.5 },
  treatmentHint: { fontSize: 13, textAlign: 'center' },
  themeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  themeLabel: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  themeIconBox: { width: 44, height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  themeIconText: { fontSize: 12, fontWeight: '800' },
  themeTitle: { fontSize: 15, fontWeight: '600' },
  themeSubtitle: { fontSize: 12, marginTop: 2 },
});
