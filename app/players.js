import React, { useState, useContext, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Switch, ImageBackground, Image, Animated, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import * as NavigationBar from 'expo-navigation-bar';
import { PlayersContext } from '../PlayersContext';
import gameData from './gameData';
import i18n from '../app/translations';

const bgImage = require('../assets/images/backgroundimposter.jpg'); 
const arrowUp = require('../assets/images/flecha_alta.png');
const arrowDown = require('../assets/images/flecha_baja.png');

const CATEGORY_EMOJIS = {
  "Todas": "❓",
  "Deportes": "⚽",
  "Profesiones": "👮",
  "Comida": "🍕",
  "Animales": "🦁",
  "Transporte": "🚀",
  "Variado": "🎒"
};

const CATEGORY_LABELS = {
  Todas: 'allCategories',
  Deportes: 'categorySports',
  Profesiones: 'categoryProfessions',
  Comida: 'categoryFood',
  Animales: 'categoryAnimals',
  Transporte: 'categoryTransport',
  Variado: 'categoryMixed'
};

export default function PlayersScreen() {
  const router = useRouter();
  
  const { 
    players, setPlayers, 
    impostors, setImpostors, 
    selectedCategories, setSelectedCategories,
    isRandomImpostors, setIsRandomImpostors,
    reorderPlayers,
    customWords, setCustomWords,
    useCustomWords, setUseCustomWords,
    isOracleActive, setIsOracleActive,
    isHunterActive, setIsHunterActive
  } = useContext(PlayersContext);

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [customInput, setCustomInput] = useState(''); 
  const [editingIndex, setEditingIndex] = useState(null);
  const [showRoles, setShowRoles] = useState(false);

  const [infoModalVisible, setInfoModalVisible] = useState(false);
  const [infoModalData, setInfoModalData] = useState({ title: '', desc: '' });

  const [toastMessage, setToastMessage] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    const enableImmersiveMode = async () => {
      try {
        await NavigationBar.setVisibilityAsync('hidden');
        await NavigationBar.setBehaviorAsync('overlay-swipe');
      } catch (error) {
        console.log(error);
      }
    };
    enableImmersiveMode();
  }, []);

  useEffect(() => {
    if (players.length < 4) {
      setShowRoles(false);
      if(setIsOracleActive) setIsOracleActive(false);
      if(setIsHunterActive) setIsHunterActive(false);
    }
  }, [players.length]);

  const showToast = (message) => {
    setToastMessage(message);
    
    Animated.parallel([
      Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.spring(toastTranslateY, { toValue: 0, friction: 5, useNativeDriver: true })
    ]).start();

    setTimeout(() => {
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(toastTranslateY, { toValue: 50, duration: 300, useNativeDriver: true })
      ]).start(() => setToastMessage('')); 
    }, 3000);
  };

  const localeData = gameData[i18n.locale] || gameData.en;
  const availableCategories = Object.keys(localeData).filter(key => key !== 'Palabras');
  const getCategoryLabel = (category) => i18n.t(CATEGORY_LABELS[category] || category);

  const toggleCategory = (cat) => {
    if (cat === 'Todas') {
      setSelectedCategories(['Todas']);
    } else {
      let newSelection = [...selectedCategories];
      if (newSelection.includes('Todas')) newSelection = [];
      if (newSelection.includes(cat)) {
        newSelection = newSelection.filter(c => c !== cat);
      } else {
        newSelection.push(cat);
      }
      if (newSelection.length === 0) {
        setSelectedCategories(['Todas']);
      } else {
        setSelectedCategories(newSelection);
      }
    }
  };

  const handlePlayerAction = () => {
    const trimmedName = name.trim().slice(0,25);
    if (!trimmedName) return;

    const isDuplicate = players.some((p, index) => 
      p.toLowerCase() === trimmedName.toLowerCase() && index !== editingIndex
    );

    if (isDuplicate) {
      showToast("⚠️ " + i18n.t('duplicatePlayer'));
      return;
    }

    if (editingIndex !== null) {
      const updatedPlayers = [...players];
      updatedPlayers[editingIndex] = trimmedName;
      setPlayers(updatedPlayers);
      setEditingIndex(null);
    } else {
      setPlayers([...players, trimmedName]);
    }
    setName('');
  };

  const editPlayer = (index) => {
    setName(players[index]);
    setEditingIndex(index);
  };

  const deletePlayer = (index) => {
    const newPlayers = players.filter((_, i) => i !== index);
    setPlayers(newPlayers);
    if (editingIndex === index) { setName(''); setEditingIndex(null); }
  };

  const addCustomWord = () => {
    if (!customInput.trim()) return;
    setCustomWords([...customWords, customInput.trim().toUpperCase()]);
    setCustomInput('');
  };

  const removeCustomWord = (index) => {
    const newWords = customWords.filter((_, i) => i !== index);
    setCustomWords(newWords);
  };

  const goToStep2 = () => {
    if (players.length < 3) {
      Alert.alert(i18n.t('addPlayerAlert'), i18n.t('minPlayersReq'));
      return;
    }
    if (!isRandomImpostors && impostors >= players.length) {
      Alert.alert(i18n.t('error'), i18n.t('impostorCountError', { count: impostors, players: players.length }));
      return;
    }
    setStep(2);
  };

  const startGame = () => {
    if (useCustomWords && customWords.length < 2) {
        Alert.alert(i18n.t('customWordsAlert'), i18n.t('customWordsMin'));
        return;
    }
    router.push('/game');
  };

  const toggleRolesMenu = () => {
      if (players.length < 4) {
          showToast("⚠️ " + i18n.t('minPlayersForRoles'));
      } else {
          setShowRoles(!showRoles);
      }
  };

  const showRoleInfo = (role) => {
    if (role === 'oraculo') {
      const desc = i18n.t('oracleDesc');
      const finalDesc = desc.includes('oracleDesc') ? 'El Oráculo no conoce la palabra secreta, pero sabe a qué categoría pertenece. Su objetivo es ayudar a los inocentes sin ser demasiado obvio.' : desc;
      setInfoModalData({ title: "🔮 " + i18n.t('oraculo'), desc: finalDesc });
    } else if (role === 'cazador') {
      const desc = i18n.t('hunterDesc');
      const finalDesc = desc.includes('hunterDesc') ? 'Si el Cazador es eliminado en la votación, puede elegir a otro jugador para eliminarlo con él.' : desc;
      setInfoModalData({ title: "🏹 " + i18n.t('cazador'), desc: finalDesc });
    }
    setInfoModalVisible(true);
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.headerTitle}>{i18n.t('playersTitle')}</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={text => setName(text.slice(0,25))}
          placeholder={editingIndex !== null ? i18n.t('editing') : i18n.t('addPlayerPlaceholder')}
          placeholderTextColor="#aaa"
          onSubmitEditing={handlePlayerAction}
        />
        <TouchableOpacity 
            style={[styles.addButton, editingIndex !== null ? styles.saveBtn : styles.addBtn]} 
            onPress={handlePlayerAction}
        >
            <Text style={styles.addButtonText}>{editingIndex !== null ? "✓" : "+"}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.listContainer}>
        {players.map((p, i) => (
          <View key={i} style={styles.playerRow}>
            <Text style={styles.playerText}><Text style={styles.indexText}>{i + 1}. </Text>{p}</Text>
            <View style={styles.rowButtons}>
               <View style={styles.moveButtons}>
                 <TouchableOpacity onPress={() => reorderPlayers(i, i - 1)} disabled={i === 0} style={styles.arrowBtn}>
                    <Image source={arrowUp} style={[styles.arrowIcon, i === 0 && styles.disabledArrow]} resizeMode="contain" />
                 </TouchableOpacity>
                 <TouchableOpacity onPress={() => reorderPlayers(i, i + 1)} disabled={i === players.length - 1} style={styles.arrowBtn}>
                    <Image source={arrowDown} style={[styles.arrowIcon, i === players.length - 1 && styles.disabledArrow]} resizeMode="contain" />
                 </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => editPlayer(i)} style={styles.iconBtn}><Text style={styles.iconText}>✏️</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => deletePlayer(i)} style={styles.iconBtn}><Text style={styles.iconText}>🗑️</Text></TouchableOpacity>
            </View>
          </View>
        ))}
        {players.length === 0 && <Text style={styles.emptyText}>{i18n.t('emptyList')}</Text>}
      </ScrollView>

      <View style={styles.configBox}>
          <Text style={styles.sectionTitle}>{i18n.t('impostors')}</Text>

          <View style={styles.switchRow}>
             <Text style={styles.configLabel}>{i18n.t('randomImpostors')}</Text>
             <Switch 
                 value={isRandomImpostors}
                 onValueChange={setIsRandomImpostors}
                 trackColor={{ false: "#767577", true: "#28a745" }}
                 thumbColor={isRandomImpostors ? "#fff" : "#f4f3f4"}
             />
          </View>
          
          {!isRandomImpostors && (
              <View style={styles.counterRow}>
                  <Text style={styles.configLabel}>{i18n.t('amount')}</Text>
                  <View style={styles.selector}>
                     <TouchableOpacity style={styles.selectorBtn} onPress={() => setImpostors(Math.max(1, impostors - 1))}>
                         <Text style={styles.selectorBtnText}>−</Text>
                     </TouchableOpacity>
                     <Text style={styles.selectorNumber}>{impostors}</Text>
                     <TouchableOpacity style={styles.selectorBtn} onPress={() => setImpostors(Math.min(Math.max(1, players.length - 1), impostors + 1))}>
                         <Text style={styles.selectorBtnText}>+</Text>
                     </TouchableOpacity>
                  </View>
              </View>
          )}

          <View style={styles.divider} />
          
          <TouchableOpacity style={styles.switchRow} onPress={toggleRolesMenu} activeOpacity={0.7}>
             <Text style={[styles.configLabel, players.length < 4 && {opacity: 0.5}]}>{i18n.t('specialRoles')}</Text>
             <Text style={{color: players.length < 4 ? '#777' : '#fff', fontSize: 18}}>
                 {showRoles ? "▲" : "▼"}
             </Text>
          </TouchableOpacity>

          {showRoles && players.length >= 4 && (
              <View style={styles.rolesDropdown}>
                  <View style={[styles.switchRow, {marginBottom: 10}]}>
                     <View style={styles.roleLabelContainer}>
                       <Text style={styles.roleLabel}>🔮 {i18n.t('oraculo')}</Text>
                       <TouchableOpacity onPress={() => showRoleInfo('oraculo')} style={styles.infoTouch}>
                         <Text style={styles.infoIcon}>ℹ️</Text>
                       </TouchableOpacity>
                     </View>
                     <Switch 
                         value={isOracleActive}
                         onValueChange={setIsOracleActive}
                         trackColor={{ false: "#767577", true: "#9b59b6" }}
                         thumbColor={isOracleActive ? "#fff" : "#f4f3f4"}
                     />
                  </View>
                  <View style={styles.switchRow}>
                     <View style={styles.roleLabelContainer}>
                       <Text style={styles.roleLabel}>🏹 {i18n.t('cazador')}</Text>
                       <TouchableOpacity onPress={() => showRoleInfo('cazador')} style={styles.infoTouch}>
                         <Text style={styles.infoIcon}>ℹ️</Text>
                       </TouchableOpacity>
                     </View>
                     <Switch 
                         value={isHunterActive}
                         onValueChange={setIsHunterActive}
                         trackColor={{ false: "#767577", true: "#e74c3c" }}
                         thumbColor={isHunterActive ? "#fff" : "#f4f3f4"}
                     />
                  </View>
              </View>
          )}
      </View>

      <TouchableOpacity style={styles.mainButton} onPress={goToStep2}>
          <Text style={styles.mainButtonText}>{i18n.t('next')}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
        <Text style={styles.headerTitle}>{i18n.t('categoriesTitle')}</Text>
        
        <View style={styles.configBox}>
            <View style={styles.switchRow}>
                <Text style={styles.configLabel}>{i18n.t('useCustomWords')}</Text>
                <Switch 
                    value={useCustomWords}
                    onValueChange={setUseCustomWords}
                    trackColor={{ false: "#767577", true: "#1e90ff" }}
                    thumbColor={useCustomWords ? "#fff" : "#f4f3f4"}
                />
            </View>
        </View>

        <View style={{flex: 1}}>
        {useCustomWords ? (
            <View style={styles.customSection}>
                <Text style={styles.infoText}>{i18n.t('writeSecretWords')}</Text>
                <View style={styles.inputContainer}>
                    <TextInput 
                        style={styles.input}
                        placeholderTextColor="#777"
                        value={customInput}
                        onChangeText={setCustomInput}
                        onSubmitEditing={addCustomWord}
                    />
                    <TouchableOpacity style={[styles.addButton, styles.addBtn]} onPress={addCustomWord}>
                        <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
                
                <ScrollView style={styles.wordsList} contentContainerStyle={styles.wordsListContent}>
                      {customWords.length === 0 && <Text style={styles.emptyText}>{i18n.t('emptyList')}</Text>}
                      {customWords.map((w, index) => (
                          <TouchableOpacity key={index} style={styles.wordChip} onPress={() => removeCustomWord(index)}>
                              <Text style={styles.chipText}>{w} ✕</Text>
                          </TouchableOpacity>
                      ))}
                </ScrollView>
            </View>
        ) : (
            <View style={styles.categoriesSection}>
                <Text style={styles.infoText}>{i18n.t('selectOneOrMore')}</Text>
                <ScrollView style={styles.catVerticalScroll}>
                    <TouchableOpacity
                        style={[styles.catRow, selectedCategories.includes('Todas') && styles.catRowSelected]}
                        onPress={() => toggleCategory('Todas')}
                    >
                        <Text style={[styles.catRowText, selectedCategories.includes('Todas') && styles.catRowTextSelected]}>
                            {CATEGORY_EMOJIS['Todas']}  {getCategoryLabel('Todas')}
                        </Text>
                        {selectedCategories.includes('Todas') && <Text style={styles.checkMark}>✓</Text>}
                    </TouchableOpacity>

                    {availableCategories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.catRow, selectedCategories.includes(cat) && styles.catRowSelected]}
                            onPress={() => toggleCategory(cat)}
                        >
                            <Text style={[styles.catRowText, selectedCategories.includes(cat) && styles.catRowTextSelected]}>
                                {CATEGORY_EMOJIS[cat] || '📁'}  {getCategoryLabel(cat)}
                            </Text>
                            {selectedCategories.includes(cat) && <Text style={styles.checkMark}>✓</Text>}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
        )}
        </View>

        <View style={styles.footerButtons}>
            <TouchableOpacity style={styles.backButton} onPress={() => setStep(1)}>
                <Text style={styles.backButtonText}>{i18n.t('back')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.startButton} onPress={startGame}>
                <Text style={styles.mainButtonText}>{i18n.t('start')}</Text>
            </TouchableOpacity>
        </View>
    </View>
  );

  return (
    <ImageBackground source={bgImage} style={styles.container} resizeMode="cover">
      <View style={styles.overlay}>
        {step === 1 ? renderStep1() : renderStep2()}
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={infoModalVisible}
        onRequestClose={() => setInfoModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{infoModalData.title}</Text>
            <Text style={styles.modalText}>{infoModalData.desc}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setInfoModalVisible(false)}>
              <Text style={styles.modalButtonText}>{i18n.t('understood')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {toastMessage !== '' && (
        <Animated.View style={[
          styles.toastContainer, 
          { 
            opacity: toastOpacity, 
            transform: [{ translateY: toastTranslateY }] 
          }
        ]}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </Animated.View>
      )}

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', padding: 20 },
  
  stepContainer: { flex: 1 },
  headerTitle: { color: '#fff', fontSize: 28, marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  
  sectionTitle: { color: '#fff', fontSize: 20, marginBottom: 15, textAlign: 'center', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 },

  inputContainer: { flexDirection: 'row', marginBottom: 15 },
  input: { flex: 1, backgroundColor: 'rgba(34,34,34,0.9)', color: '#fff', padding: 12, borderTopLeftRadius: 8, borderBottomLeftRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#444' },
  addButton: { width: 80, borderTopRightRadius: 8, borderBottomRightRadius: 8, alignItems: 'center', justifyContent: 'center' },
  addBtn: { backgroundColor: '#1e90ff' },
  saveBtn: { backgroundColor: '#e67e22' },
  addButtonText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },

  listContainer: { flex: 1, marginBottom: 15 },
  playerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(34,34,34,0.9)', padding: 10, borderRadius: 8, marginBottom: 8 },
  playerText: { color: '#fff', fontSize: 18, flex: 1 },
  indexText: { color: '#bbb', fontSize: 14 },
  
  rowButtons: { flexDirection: 'row', alignItems: 'center' },
  moveButtons: { flexDirection: 'row', marginRight: 10 },
  arrowBtn: { padding: 5 },
  arrowIcon: { width: 30, height: 30 }, 
  disabledArrow: { opacity: 0.2 },

  iconBtn: { marginLeft: 10, padding: 5 },
  iconText: { fontSize: 18 },
  emptyText: { color: '#ccc', textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
  infoText: { color: '#ddd', marginBottom: 10, fontSize: 16 },

  configBox: { backgroundColor: 'rgba(26,26,26,0.9)', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#444' },
  
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  counterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  configLabel: { color: '#fff', fontSize: 16, fontWeight: '600' },
  selector: { flexDirection: 'row', alignItems: 'center' },
  selectorBtn: { backgroundColor: '#333', width: 35, height: 35, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  selectorBtnText: { color: '#fff', fontSize: 20, lineHeight: 22 },
  selectorNumber: { color: '#fff', fontSize: 20, marginHorizontal: 15, fontWeight: 'bold' },

  divider: { height: 1, backgroundColor: '#444', marginVertical: 15 },
  rolesDropdown: { marginTop: 15, backgroundColor: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 8 },
  
  roleLabelContainer: { flexDirection: 'row', alignItems: 'center' },
  roleLabel: { color: '#ddd', fontSize: 16 },
  infoTouch: { paddingHorizontal: 10, paddingVertical: 5 },
  infoIcon: { fontSize: 16 },

  customSection: { flex: 1 },
  wordsList: { flex: 1 },
  wordsListContent: { flexDirection: 'row', flexWrap: 'wrap' },
  wordChip: { backgroundColor: 'rgba(51,51,51,0.9)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#555' },
  chipText: { color: '#fff', fontSize: 14 },

  categoriesSection: { flex: 1 },
  catVerticalScroll: { flex: 1 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#444' },
  catRowSelected: { backgroundColor: 'rgba(30, 37, 46, 0.9)' },
  catRowText: { color: '#ccc', fontSize: 16 },
  catRowTextSelected: { color: '#1e90ff', fontWeight: 'bold' },
  checkMark: { color: '#1e90ff', fontWeight: 'bold' },

  mainButton: { backgroundColor: '#1e90ff', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  mainButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  
  footerButtons: { flexDirection: 'row', gap: 10, marginTop: 10 },
  backButton: { flex: 1, backgroundColor: '#333', padding: 16, borderRadius: 10, alignItems: 'center' },
  backButtonText: { color: '#fff', fontSize: 16 },
  startButton: { flex: 2, backgroundColor: '#28a745', padding: 16, borderRadius: 10, alignItems: 'center' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'rgba(34,34,34,0.98)',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: '#555',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    color: '#ddd',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
  },
  modalButton: {
    backgroundColor: '#1e90ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  toastContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(231, 76, 60, 0.95)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 6,
  },
  toastText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});