import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  title?: string;
}

export function Header({ title }: HeaderProps) {
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.left}>
        {title ? (
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        ) : (
          <>
            <Text style={[styles.greeting, { color: colors.textMuted }]}>Ola,</Text>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {user?.treatmentPreference ? `${user.treatmentPreference} ` : ''}
              {user?.name}
            </Text>
          </>
        )}
      </View>
      <View style={styles.right}>
        <View style={[styles.roleBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.roleText, { color: colors.primary }]}>
            {user?.role === 'admin' ? 'Admin' : 'User'}
          </Text>
        </View>
        <TouchableOpacity onPress={logout} style={[styles.logoutBtn, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.logoutText, { color: colors.textSecondary }]}>Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  left: { flex: 1, marginRight: 12 },
  greeting: { fontSize: 12 },
  name: { fontSize: 16, fontWeight: '700' },
  title: { fontSize: 18, fontWeight: '700' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  roleBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  roleText: { fontSize: 11, fontWeight: '700' },
  logoutBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  logoutText: { fontSize: 13, fontWeight: '600' },
});
