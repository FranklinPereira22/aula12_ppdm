import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';

// ESTE É O CONTEÚDO DO MENU (O QUE APARECE NA PARTE BRANCA)
function CustomDrawerContent(props: any) {
  const router = useRouter();

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      {/* CABEÇALHO DO PERFIL */}
      <View style={styles.headerContainer}>
        <View style={styles.profileIcon}>
          <Ionicons name="person" size={40} color="#FF385C" />
        </View>
        <Text style={styles.userName}>Olá, Viajante!</Text>
        <Text style={styles.userSub}>Acesse sua conta</Text>
      </View>

      <View style={styles.divider} />

      {/* LINKS DO MENU - Aqui você adiciona quantas linhas quiser */}
      <View style={styles.menuItemsContainer}>
        
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(drawer)/(tabs)/')}>
          <Ionicons name="home-outline" size={22} color="#222" />
          <Text style={styles.menuItemText}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(drawer)/(tabs)/perfil')}>
          <Ionicons name="person-circle-outline" size={22} color="#222" />
          <Text style={styles.menuItemText}>Meu Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(drawer)/(tabs)/about')}>
          <Ionicons name="heart-outline" size={22} color="#222" />
          <Text style={styles.menuItemText}>Favoritos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(drawer)/(tabs)/config')}>
          <Ionicons name="settings-outline" size={22} color="#222" />
          <Text style={styles.menuItemText}>Configurações</Text>
        </TouchableOpacity>

      </View>

      {/* RODAPÉ DO MENU */}
      <View style={styles.footer}>
        <Text style={styles.versionText}>Immersia v1.0.0</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerShown: true,
          headerTitle: "Immersia",
          headerTintColor: "#222",
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* ESCONDE O BOTÃO "(tabs)" AUTOMÁTICO QUE DÁ ERRO */}
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerItemStyle: { display: 'none' }, // Isso some com o erro rosa
            title: 'Home'
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    padding: 20,
    paddingTop: 40,
    alignItems: 'flex-start',
  },
  profileIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EBEBEB'
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  userSub: {
    fontSize: 14,
    color: '#717171',
  },
  divider: {
    height: 1,
    backgroundColor: '#EBEBEB',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  menuItemsContainer: {
    padding: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  menuItemText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#222',
    fontWeight: '500',
  },
  footer: {
    marginTop: 'auto',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
  },
  versionText: {
    color: '#B0B0B0',
    fontSize: 12,
  }
});