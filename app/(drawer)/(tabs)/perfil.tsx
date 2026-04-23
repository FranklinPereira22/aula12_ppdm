import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function Perfil() {
  const handleLogout = () => {
    // Aqui você limparia os dados de login no futuro
    router.replace('/auth');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={60} color="#584128" />
        </View>
        <Text style={styles.userName}>Nome do Usuário</Text>
        <Text style={styles.userEmail}>usuario@email.com</Text>
      </View>

      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={24} color="#584128" />
          <Text style={styles.menuText}>Configurações da Conta</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="notifications-outline" size={24} color="#584128" />
          <Text style={styles.menuText}>Notificações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#FF385C" />
          <Text style={[styles.menuText, {color: '#FF385C'}]}>Sair</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EDEAE0' },
  header: { alignItems: 'center', padding: 40, backgroundColor: '#FFF', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#EDEAE0', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#584128' },
  userEmail: { fontSize: 14, color: '#666' },
  menuSection: { padding: 20, marginTop: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 18, borderRadius: 15, marginBottom: 12 },
  menuText: { marginLeft: 15, fontSize: 16, fontWeight: '500', color: '#333' },
  logoutItem: { marginTop: 20, borderWeight: 1, borderColor: '#FF385C' }
});