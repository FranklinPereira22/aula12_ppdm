import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  useWindowDimensions,
  FlatList,
  Platform,
  Animated,
  ImageBackground,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

// Assets (Mantidos conforme seu original)
const ASSETS = {
  LOGO: require("../../../assets/images/logo.png"),
  BANNERS: [
    require("../../../assets/images/imagemsite.png"),
    require("../../../assets/images/banner2.webp"),
    require("../../../assets/images/banner3.webp"),
  ],
  CATEGORIES: [
    require("../../../assets/images/exp.jpg"),
    require("../../../assets/images/hosp.webp"),
    require("../../../assets/images/pacotes.jpg"),
    require("../../../assets/images/brasil.jpg"),
  ],
};

const BANNERS_DATA = [
  { id: "1", title: "Encontre a sua próxima aventura", subtitle: "Destinos exclusivos com até 30% OFF", buttonText: "Explorar agora", image: ASSETS.BANNERS[0], accent: "#FF385C" },
  { id: "2", title: "Viagens em Família", subtitle: "Hospedagens completas para todos", buttonText: "Ver pacotes", image: ASSETS.BANNERS[1], accent: "#00A699" },
  { id: "3", title: "Experiências Únicas", subtitle: "Conecte-se com a cultura local", buttonText: "Descobrir", image: ASSETS.BANNERS[2], accent: "#FC642D" },
];

const CATEGORIES_DATA = [
  { id: "1", title: "Experiências", icon: "map-outline" },
  { id: "2", title: "Hospedagens", icon: "bed-outline" },
  { id: "3", title: "Pacotes", icon: "gift-outline" },
  { id: "4", title: "Grupos", icon: "people-outline" },
];

const PACOTES_DATA = [
  { id: "1", nome: "Sertões do Brasil", local: "Piauí, Brasil", preco: "3.200", rating: "4.9", imagem: require("../../../assets/images/sertao.webp") },
  { id: "2", nome: "Fazenda Café Especial", local: "Minas Gerais, Brasil", preco: "1.800", rating: "4.8", imagem: require("../../../assets/images/img2.webp") },
  { id: "3", nome: "Chalé na Montanha", local: "Gramado, RS", preco: "2.500", rating: "5.0", imagem: require("../../../assets/images/img3.jpg") },
  { id: "4", nome: "Praia do Forte", local: "Bahia, Brasil", preco: "3.500", rating: "4.7", imagem: require("../../../assets/images/img4.jpg") },
];

export default function App() {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // LÓGICA DE RESPONSIVIDADE
  const isWeb = Platform.OS === 'web';
  const isLargeScreen = windowWidth >= 1024;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isMobile = windowWidth < 768;

  const contentMaxWidth = 1200;
  const horizontalPadding = isLargeScreen ? (windowWidth - contentMaxWidth) / 2 + 24 : 24;

  const heroHeight = isLargeScreen ? 600 : isTablet ? 500 : 450;
  const fontScale = isLargeScreen ? 1.2 : 1;

  // Header Animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const renderBannerItem = useCallback(({ item }: any) => (
    <View style={{ width: windowWidth, height: heroHeight }}>
      <ImageBackground source={item.image} style={styles.heroImage} resizeMode="cover">
        <View style={[styles.heroOverlay, { paddingHorizontal: horizontalPadding }]}>
          <View style={[styles.heroContent, { maxWidth: isLargeScreen ? 600 : '100%' }]}>
            <Text style={[styles.heroTitle, { fontSize: isLargeScreen ? 56 : 36 }]}>{item.title}</Text>
            <Text style={[styles.heroSubtitle, { fontSize: 18 }]}>{item.subtitle}</Text>
            <TouchableOpacity style={[styles.heroCTA, { backgroundColor: item.accent }]}>
              <Text style={styles.heroCTAText}>{item.buttonText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  ), [windowWidth, heroHeight, horizontalPadding, isLargeScreen]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* HEADER DINÂMICO (Surge ao scrollar) */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <View style={[styles.headerInner, { paddingHorizontal: horizontalPadding }]}>
          <Image source={ASSETS.LOGO} style={styles.logo} resizeMode="contain" />
          <TouchableOpacity style={styles.searchIconBtn}>
            <Ionicons name="search" size={20} color="#222" />
          </TouchableOpacity>
        </View>
      </Animated.View>

      

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* HERO CAROUSEL */}
        <View style={{ height: heroHeight }}>
          <FlatList
            ref={flatListRef}
            data={BANNERS_DATA}
            renderItem={renderBannerItem}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / windowWidth));
            }}
          />
        </View>

        <View style={styles.mainContent}>
          
          {/* CATEGORIES - Centralizado */}
          <View style={[styles.categoryContainer, { paddingHorizontal: horizontalPadding }]}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CATEGORIES_DATA.map((item) => (
                <TouchableOpacity key={item.id} style={styles.categoryBtn}>
                  <View style={styles.categoryIconCircle}>
                    <Ionicons name={item.icon as any} size={24} color="#222" />
                  </View>
                  <Text style={styles.categoryLabel}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* SECTION PROMOÇÕES - Grid no Desktop / Scroll no Mobile */}
          <View style={[styles.sectionHeader, { paddingHorizontal: horizontalPadding }]}>
            <View>
              <Text style={[styles.sectionTitle, { fontSize: isLargeScreen ? 32 : 24 }]}>Promoções imperdíveis</Text>
              <Text style={styles.sectionSub}>As melhores ofertas selecionadas para você</Text>
            </View>
          </View>

          {isLargeScreen ? (
            <View style={[styles.gridContainer, { paddingHorizontal: horizontalPadding }]}>
               {PACOTES_DATA.map((item) => (
                 <View key={item.id} style={styles.gridItem}>
                    <ListingCard item={item} />
                 </View>
               ))}
            </View>
          ) : (
            <FlatList
                data={PACOTES_DATA}
                renderItem={({ item }) => <ListingCard item={item} />}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingLeft: horizontalPadding, paddingRight: 20 }}
            />
          )}

          {/* EXPERIENCE BANNER - Responsivo */}
          <View style={{ paddingHorizontal: horizontalPadding, marginTop: 40 }}>
            <ImageBackground
              source={ASSETS.CATEGORIES[3]}
              style={[styles.expBanner, { height: isLargeScreen ? 500 : 350 }]}
              imageStyle={{ borderRadius: 24 }}
            >
              <View style={styles.expOverlay}>
                <Text style={[styles.expTitle, { fontSize: isLargeScreen ? 42 : 28 }]}>Viva como um local</Text>
                <Text style={styles.expSub}>Temos guias especializados em todas as regiões do país.</Text>
                <TouchableOpacity style={styles.expBtn}>
                  <Text style={styles.expBtnText}>Conhecer roteiros</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>

          {/* FOOTER */}
          <View style={[styles.footer, { paddingHorizontal: horizontalPadding }]}>
            <Text style={styles.footerText}>© 2026 Immersia Viagens. Todos os direitos reservados.</Text>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

// Componente Interno de Card para reuso
const ListingCard = ({ item }: any) => {
    const { width } = useWindowDimensions();
    const isLarge = width >= 1024;
    return (
        <Pressable style={[styles.listingWrapper, { width: isLarge ? '100%' : 280, marginRight: isLarge ? 0 : 20 }]}>
            <Image source={item.imagem} style={styles.listingImage} />
            <View style={styles.listingInfo}>
                <View style={styles.listingHeader}>
                    <Text style={styles.listingTitle}>{item.nome}</Text>
                    <View style={styles.ratingBox}>
                        <Ionicons name="star" size={14} color="#222" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                </View>
                <Text style={styles.listingSub}>{item.local}</Text>
                <Text style={styles.listingPrice}>R$ {item.preco} <Text style={{fontWeight: '400'}}>/ noite</Text></Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    position: "absolute", top: 0, left: 0, right: 0, zIndex: 100,
    backgroundColor: "#FFF", height: 80, justifyContent: 'center',
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0'
  },
  headerInner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerFixed: {
    position: "absolute", top: 40, left: 0, right: 0, zIndex: 110,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  logo: { width: 120, height: 40 },
  searchIconBtn: {
    width: 45, height: 45, borderRadius: 25, backgroundColor: "#FFF",
    justifyContent: "center", alignItems: "center", elevation: 5, shadowOpacity: 0.1
  },
  heroImage: { width: "100%", height: "100%" },
  heroOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "center" },
  heroTitle: { color: "#FFF", fontWeight: "900", marginBottom: 10 },
  heroSubtitle: { color: "#FFF", marginBottom: 25, opacity: 0.9 },
  heroCTA: { paddingHorizontal: 30, paddingVertical: 15, borderRadius: 12, alignSelf: "flex-start" },
  heroCTAText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
  mainContent: { backgroundColor: "#FFF", borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, paddingTop: 30 },
  categoryContainer: { marginBottom: 30 },
  categoryBtn: { alignItems: "center", marginRight: 35 },
  categoryIconCircle: { width: 65, height: 65, borderRadius: 35, backgroundColor: "#F9F9F9", justifyContent: "center", alignItems: "center", marginBottom: 8, borderWidth: 1, borderColor: '#EEE' },
  categoryLabel: { fontSize: 13, fontWeight: "600", color: "#444" },
  sectionHeader: { marginBottom: 20 },
  sectionTitle: { fontWeight: "800", color: "#222" },
  sectionSub: { color: "#717171", marginTop: 5 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  gridItem: { width: '25%', padding: 10 }, // 4 colunas no desktop
  listingWrapper: { marginBottom: 20 },
  listingImage: { width: "100%", height: 250, borderRadius: 15, backgroundColor: '#F0F0F0' },
  listingInfo: { marginTop: 10 },
  listingHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  listingTitle: { fontWeight: "700", fontSize: 16, flex: 1 },
  ratingBox: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { marginLeft: 5, fontWeight: '600' },
  listingSub: { color: "#717171" },
  listingPrice: { fontWeight: "800", marginTop: 5, fontSize: 16 },
  expBanner: { width: "100%", justifyContent: "flex-end", overflow: "hidden" },
  expOverlay: { padding: 40, backgroundColor: "rgba(0,0,0,0.4)", height: '100%', justifyContent: 'center' },
  expTitle: { color: "#FFF", fontWeight: "800" },
  expSub: { color: "#FFF", marginTop: 10, marginBottom: 25, maxWidth: 400 },
  expBtn: { backgroundColor: "#FFF", paddingHorizontal: 25, paddingVertical: 12, borderRadius: 10, alignSelf: "flex-start" },
  expBtnText: { fontWeight: "bold" },
  footer: { paddingVertical: 50, alignItems: "center", borderTopWidth: 1, borderTopColor: "#EEE", marginTop: 50 },
  footerText: { color: "#717171" }
});