import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Dimensions
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const logoImage = require("../../../assets/images/logo.png");

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true); // Estado para alternar as telas
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  // Estados dos Campos
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleAuth = () => {
    if (!email || !senha || (!isLogin && !nome)) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    setCarregando(true);

    // Simulação de autenticação
    setTimeout(() => {
      setCarregando(false);
      if (isLogin) {
        // Se for login, vai direto pro perfil
        router.replace("/(drawer)/(tabs)/perfil");
      } else {
        // Se for cadastro, avisa e muda para o login
        Alert.alert("Sucesso", "Conta criada! Agora faça seu login.", [
          { text: "OK", onPress: () => setIsLogin(true) }
        ]);
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <Image source={logoImage} style={styles.logo} resizeMode="contain" />

          <View style={styles.card}>
            <View style={styles.tabContainer}>
              <TouchableOpacity 
                style={[styles.tab, isLogin && styles.activeTab]} 
                onPress={() => setIsLogin(true)}
              >
                <Text style={[styles.tabText, isLogin && styles.activeTabText]}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.tab, !isLogin && styles.activeTab]} 
                onPress={() => setIsLogin(false)}
              >
                <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>Cadastro</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>{isLogin ? "Bem-vindo!" : "Criar Conta"}</Text>

            {!isLogin && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nome Completo</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Seu nome" 
                  value={nome} 
                  onChangeText={setNome} 
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput 
                style={styles.input} 
                placeholder="seu@email.com" 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.passwordWrapper}>
                <TextInput 
                  style={styles.passwordInput} 
                  placeholder="••••••••" 
                  value={senha} 
                  onChangeText={setSenha} 
                  secureTextEntry={!mostrarSenha}
                />
                <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
                  <Ionicons name={mostrarSenha ? "eye-off" : "eye"} size={20} color="#999" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.mainButton, carregando && { opacity: 0.7 }]} 
              onPress={handleAuth}
              disabled={carregando}
            >
              <Text style={styles.mainButtonText}>
                {carregando ? "Aguarde..." : (isLogin ? "Entrar" : "Cadastrar")}
              </Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.line} /><Text style={styles.dividerText}>ou</Text><View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.googleButton}>
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleText}>Continuar com Google</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDEAE0" },
  scrollContent: { padding: 24, alignItems: "center", justifyContent: "center", flexGrow: 1 },
  logo: { width: 180, height: 60, marginBottom: 30 },
  card: { backgroundColor: "#FFF", width: "100%", borderRadius: 20, padding: 20, elevation: 4, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10 },
  tabContainer: { flexDirection: "row", marginBottom: 25, backgroundColor: "#F5F5F5", borderRadius: 10, padding: 5 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
  activeTab: { backgroundColor: "#584128" },
  tabText: { color: "#666", fontWeight: "600" },
  activeTabText: { color: "#FFF" },
  title: { fontSize: 22, fontWeight: "bold", color: "#584128", marginBottom: 20, textAlign: "center" },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 5 },
  input: { backgroundColor: "#F9F9F9", borderWidth: 1, borderColor: "#DDD", borderRadius: 10, padding: 12 },
  passwordWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#F9F9F9", borderWidth: 1, borderColor: "#DDD", borderRadius: 10, paddingHorizontal: 12 },
  passwordInput: { flex: 1, paddingVertical: 12 },
  mainButton: { backgroundColor: "#584128", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 },
  mainButtonText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
  dividerContainer: { flexDirection: "row", alignItems: "center", marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: "#DDD" },
  dividerText: { marginHorizontal: 10, color: "#999" },
  googleButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#DDD", padding: 12, borderRadius: 10, gap: 10 },
  googleIcon: { color: "#DB4437", fontWeight: "bold", fontSize: 18 },
  googleText: { color: "#333", fontWeight: "500" }
});