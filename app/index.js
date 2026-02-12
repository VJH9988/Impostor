import React, { useState } from 'react';
import {View,Text,TouchableOpacity,StyleSheet,ImageBackground,Image,StatusBar,Modal,ScrollView} from 'react-native';
import { useRouter } from 'expo-router';
import i18n from '../app/translations.js';

const bgImage = require('../assets/images/backgroundimposter.jpg');
const logoIcon = require('../assets/images/icon.png');

export default function HomeScreen() {
  const router = useRouter();

  const [locale, setLocale] = useState(i18n.locale);
  const [modalVisible, setModalVisible] = useState(false);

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
  ];

  const changeLanguage = (lang) => {
    i18n.locale = lang;
    setLocale(lang);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground source={bgImage} style={styles.background} resizeMode="cover">
        <View style={styles.overlay}>

          <TouchableOpacity
            style={styles.langButtonTop}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.langButtonText}>
              {languages.find(l => l.code === locale)?.flag} {locale.toUpperCase()} ▾
            </Text>
          </TouchableOpacity>

          <View style={styles.headerContainer}>
            <Image source={logoIcon} style={styles.logo} />
            <Text style={styles.title}>{i18n.t('impostor')}</Text>
            <Text style={styles.subtitle}>{i18n.t('whoIs')}</Text>
          </View>

          <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={styles.startButton}
              activeOpacity={0.8}
              onPress={() => router.push('/players')}
            >
              <Text style={styles.startButtonText}>{i18n.t('newGame')}</Text>
            </TouchableOpacity>

            <Text style={styles.versionText}>v1.0</Text>
          </View>

          {/* -------- MODAL IDIOMAS -------- */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <TouchableOpacity
              style={styles.modalOverlay}
              activeOpacity={1}
              onPress={() => setModalVisible(false)}
            >
              {/* Evita que se cierre al tocar dentro */}
              <TouchableOpacity
                activeOpacity={1}
                style={styles.modalContent}
                onPress={() => {}}
              >
                <Text style={styles.modalTitle}>Idioma / Language</Text>

                <ScrollView
                  style={styles.scrollContainer}
                  contentContainerStyle={{ paddingBottom: 10 }}
                  showsVerticalScrollIndicator={true}
                >
                  {languages.map((lang) => (
                    <TouchableOpacity
                      key={lang.code}
                      style={[
                        styles.languageOption,
                        locale === lang.code && styles.languageOptionActive
                      ]}
                      onPress={() => changeLanguage(lang.code)}
                    >
                      <Text style={styles.flag}>{lang.flag}</Text>

                      <Text
                        style={[
                          styles.langName,
                          locale === lang.code && styles.langNameActive
                        ]}
                      >
                        {lang.label}
                      </Text>

                      {locale === lang.code && (
                        <Text style={styles.checkMark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>Cancelar</Text>
                </TouchableOpacity>

              </TouchableOpacity>
            </TouchableOpacity>
          </Modal>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(19, 27, 46, 0.85)',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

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
    zIndex: 10,
  },
  langButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  headerContainer: { alignItems: 'center', marginTop: 60 },

  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  title: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 4,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },

  subtitle: {
    color: '#4cd137',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
    letterSpacing: 1.5,
    textAlign: 'center',
    textTransform: 'uppercase',
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },

  startButton: {
    backgroundColor: '#1e90ff',
    paddingVertical: 18,
    width: '100%',
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#1e90ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },

  startButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },

  versionText: {
    color: '#555',
    marginTop: 20,
    fontSize: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    width: '85%',
    backgroundColor: '#2d3436',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#4cd137',
    elevation: 20,
    maxHeight: '70%', // 🔥 IMPORTANTE para activar el scroll
  },

  scrollContainer: {
    marginVertical: 10,
  },

  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  languageOptionActive: {
    backgroundColor: 'rgba(76, 209, 55, 0.2)',
    borderColor: '#4cd137',
    borderWidth: 1,
  },

  flag: {
    fontSize: 24,
    marginRight: 15,
  },

  langName: {
    color: '#ccc',
    fontSize: 16,
    flex: 1,
  },

  langNameActive: {
    color: '#fff',
    fontWeight: 'bold',
  },

  checkMark: {
    color: '#4cd137',
    fontWeight: 'bold',
    fontSize: 18,
  },

  closeButton: {
    marginTop: 10,
    alignItems: 'center',
    padding: 10,
  },

  closeButtonText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '600',
  },
});
