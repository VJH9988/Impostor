import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Image, StatusBar, Modal, ScrollView, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import i18n from '../app/translations.js';

const bgImage = require('../assets/images/backgroundimposter.jpg');
const logoIcon = require('../assets/images/icon.png');

// --- IMÁGENES DEL TUTORIAL ---
const imgPlayers = require('../assets/images/players.jpeg');  
const imgNumImp = require('../assets/images/numImp.jpeg');     
const imgCats = require('../assets/images/cats.jpeg');         
const imgAction = require('../assets/images/action.jpeg');
const imgCrew = require('../assets/images/crew.jpeg');
const imgImposter = require('../assets/images/imposter.jpeg');
const imgVote = require('../assets/images/votacion.jpeg');      

const { width, height } = Dimensions.get('window');

const languages = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'es_mx', label: 'Español Latino', flag: '🇲🇽' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'sr', label: 'Српски', flag: '🇷🇸' },
];

export default function HomeScreen() {
  const router = useRouter();

  const [locale, setLocale] = useState(i18n.locale);
  const [modalVisible, setModalVisible] = useState(false);
  

  const [showTutorialSlides, setShowTutorialSlides] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0); 
  
  const flatListRef = useRef(null); 

  const tutorialSlides = [
    { 
      id: '1', 
      title: i18n.t('tutorial1Title') || 'Introducción', 
      desc: i18n.t('tutoraial1Desc') + '\n\n' + i18n.t('tutorail2Desc'), 
      image: imgPlayers 
    },
    { 
      id: '2', 
      title: i18n.t('tutorial2Title') || 'Configuración',
      desc: i18n.t('tutorial3Desc') ? i18n.t('tutorial3Desc').split('.')[0] + '.' : 'Elige la cantidad de impostores.', 
      image: imgNumImp 
    },
    { 
      id: '3', 
      title: i18n.t('tutorial3Title') || 'Categorías',
      desc: i18n.t('tutorial10Desc') ,
      image: imgCats 
    },
    { 
      id: '4', 
      title: i18n.t('tutorial4Title') || 'Roles', 
      desc: i18n.t('tutorial4Desc'), 
      image: imgAction 
    },
    { 
      id: '5', 
      title: i18n.t('tutorial5Title') || 'La Palabra', 
      desc: i18n.t('tutorial5Desc'), 
      image: imgCrew 
    },
    { 
      id: '6', 
      title: i18n.t('tutorial6Title') || 'El Impostor', 
      desc: i18n.t('tutorial6Desc'), 
      image: imgImposter 
    },
    {
      id: '7',
      title: i18n.t('tutorial7Title') || 'Votación',
      desc: i18n.t('tutorial7Desc')+'\n\n'+i18n.t('tutorial8Desc')+'\n\n'+i18n.t('tutorial9Desc'),
      image: imgVote 
    }
  ];

  const changeLanguage = (lang) => {
    i18n.locale = lang;
    setLocale(lang);
    setModalVisible(false);
  };

  const finishTutorial = () => {
    setShowTutorialSlides(false);

  };

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const renderTutorialItem = ({ item }) => (
    <View style={styles.slideContainer}>
      <Text style={styles.slideTitle}>{item.title}</Text>
      
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.gameplayImage} resizeMode="contain" /> 
      </View>
      
      <View style={styles.textWrapper}>
        <ScrollView showsVerticalScrollIndicator={true}>
            <Text style={styles.slideDesc}>{item.desc}</Text>
            <View style={{height: 50}} /> 
        </ScrollView>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground source={bgImage} style={styles.background} resizeMode="cover">
        <View style={styles.overlay}>
          

          <TouchableOpacity style={styles.langButtonTop} onPress={() => setModalVisible(true)}>
            <Text style={styles.langButtonText}>
              {languages.find(l => l.code === locale)?.flag} {locale.toUpperCase()} ▾
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tutorialButtonTop} onPress={() => setShowTutorialSlides(true)}>
             <Text style={styles.langButtonText}>{i18n.t('tutorial')}</Text>
          </TouchableOpacity>

          <View style={styles.headerContainer}>
            <Image source={logoIcon} style={styles.logo} />
            <Text style={styles.title}>{i18n.t('impostor')}</Text>
            <Text style={styles.subtitle}>{i18n.t('whoIs')}</Text>
          </View>

          <View style={styles.bottomContainer}>
            <TouchableOpacity style={styles.startButton} onPress={() => router.push('/players')}>
              <Text style={styles.startButtonText}>{i18n.t('newGame')}</Text>
            </TouchableOpacity>

            <Text style={styles.versionText}>v1.1</Text>
          </View>

          <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setModalVisible(false)}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{i18n.t('selectLanguage')}</Text>
                <ScrollView style={styles.scrollContainer}>
                  {languages.map((lang) => (
                    <TouchableOpacity
                      key={lang.code}
                      style={[styles.languageOption, locale === lang.code && styles.languageOptionActive]}
                      onPress={() => changeLanguage(lang.code)}
                    >
                      <Text style={styles.flag}>{lang.flag}</Text>
                      <Text style={[styles.langName, locale === lang.code && styles.langNameActive]}>{lang.label}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableOpacity>
          </Modal>

          <Modal animationType="slide" transparent={false} visible={showTutorialSlides} onRequestClose={finishTutorial}>
            <View style={styles.tutorialFullScreen}>
               
              <TouchableOpacity style={styles.closeTutorialBtn} onPress={finishTutorial}>
                <Text style={styles.closeTutorialText}>✕</Text>
              </TouchableOpacity>

              <FlatList
                ref={flatListRef}
                data={tutorialSlides}
                renderItem={renderTutorialItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
              />


              <View style={styles.paginationContainer}>
                {tutorialSlides.map((_, index) => (
                  <View key={index} style={[styles.dot, currentIndex === index ? styles.activeDot : null]} />
                ))}
              </View>


              {currentIndex === tutorialSlides.length - 1 && (
                <TouchableOpacity style={styles.finishTutorialBtn} onPress={finishTutorial}>
                  <Text style={styles.finishTutorialText}>OK</Text>
                </TouchableOpacity>
              )}
            </View>
          </Modal>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(19, 27, 46, 0.85)', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 60, paddingHorizontal: 20 },
  

  langButtonTop: { 
    position: 'absolute', 
    top: 50, 
    right: 20, 
    backgroundColor: 'rgba(255,255,255,0.1)', 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)', 
    zIndex: 10 
  },
  

  tutorialButtonTop: { 
    position: 'absolute', 
    top: 100, 
    right: 20, 
    backgroundColor: 'rgba(255,255,255,0.1)', 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)', 
    zIndex: 10 
  },

  langButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  
  headerContainer: { alignItems: 'center', marginTop: 60 },
  logo: { width: 140, height: 140, marginBottom: 20, borderRadius: 25, borderWidth: 2, borderColor: 'rgba(255,255,255,0.1)' },
  title: { color: '#fff', fontSize: 42, fontWeight: '900', letterSpacing: 4, textAlign: 'center', textShadowColor: 'rgba(0, 0, 0, 0.75)' },
  subtitle: { color: '#4cd137', fontSize: 16, fontWeight: '600', marginTop: 5, letterSpacing: 1.5, textAlign: 'center', textTransform: 'uppercase' },
  bottomContainer: { width: '100%', alignItems: 'center', marginBottom: 20 },
  startButton: { backgroundColor: '#1e90ff', paddingVertical: 18, width: '100%', borderRadius: 15, alignItems: 'center', shadowColor: '#1e90ff', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, elevation: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  startButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 2 },
  versionText: { color: '#555', marginTop: 20, fontSize: 12 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#2d3436', borderRadius: 20, padding: 24, borderWidth: 1, borderColor: '#4cd137', maxHeight: '70%' },
  modalTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  scrollContainer: { marginVertical: 10 },
  languageOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 15, borderRadius: 12, marginBottom: 8, backgroundColor: 'rgba(255,255,255,0.05)' },
  languageOptionActive: { backgroundColor: 'rgba(76, 209, 55, 0.2)', borderColor: '#4cd137', borderWidth: 1 },
  flag: { fontSize: 24, marginRight: 15 },
  langName: { color: '#ccc', fontSize: 16, flex: 1 },
  langNameActive: { color: '#fff', fontWeight: 'bold' },

  // --- ESTILOS DEL TUTORIAL (Slide) ---
  tutorialFullScreen: { flex: 1, backgroundColor: '#131b2e' }, 
  closeTutorialBtn: { position: 'absolute', top: 50, right: 20, zIndex: 20, padding: 10, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 20 },
  closeTutorialText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },

  slideContainer: { 
    width: width, 
    height: height, 
    alignItems: 'center', 
    justifyContent: 'flex-start', 
    paddingTop: 80, 
    paddingHorizontal: 20 
  },
  
  slideTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginBottom: 20, 
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  
  imageContainer: {
    width: width * 0.7, 
    height: height * 0.35, 
    backgroundColor: '#000',
    borderRadius: 15,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: '#4cd137', 
    overflow: 'hidden',
    elevation: 10,
  },
  gameplayImage: { width: '100%', height: '100%', backgroundColor: '#000' },
  
  textWrapper: {
    flex: 1, 
    width: '100%',
    marginBottom: 80, 
  },
  slideDesc: { 
    fontSize: 16, 
    color: '#ddd', 
    textAlign: 'center', 
    lineHeight: 24,
    paddingHorizontal: 10 
  },

  paginationContainer: { flexDirection: 'row', position: 'absolute', bottom: 50, width: '100%', justifyContent: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 6 },
  activeDot: { backgroundColor: '#4cd137', width: 12, height: 12 },

  finishTutorialBtn: { position: 'absolute', bottom: 30, right: 20, backgroundColor: '#4cd137', paddingVertical: 10, paddingHorizontal: 30, borderRadius: 30 },
  finishTutorialText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
});
