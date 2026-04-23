import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, 
        tabBarActiveTintColor: '#FF385C',
        tabBarInactiveTintColor: '#717171',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
          height: 65, 
          elevation: 0, 
          shadowOpacity: 0, 
        },
      }}
    >
      {/* 1. EXPLORAR */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'compass' : 'compass-outline'} size={28} color={color} />
          ),
        }}
      />

      {/* 2. PESQUISA (se o arquivo for search.tsx) */}
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'search' : 'search-outline'} size={28} color={color} />
          ),
        }}
      />

      {/* 3. PERFIL (O ícone de usuário agora abre esta tela) */}
      <Tabs.Screen
        name="perfil" 
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={28} color={color} />
          ),
        }}
      />

      {/* --- OCULTANDO AS SETINHAS DOS OUTROS ARQUIVOS --- */}

      <Tabs.Screen name="auth" options={{ href: null }} />
      <Tabs.Screen name="about" options={{ href: null }} />
      <Tabs.Screen name="config" options={{ href: null }} />
      <Tabs.Screen name="login" options={{ href: null }} />
      <Tabs.Screen name="cadastro" options={{ href: null }} />

    </Tabs>
  );
}