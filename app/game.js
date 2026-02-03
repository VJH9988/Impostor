import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import wordsData from './words.json';
import { PlayersContext } from '../PlayersContext';


const bgImage = require('../assets/images/backgroundimposter.jpg');

export default function GameScreen() {
  const router = useRouter();

  const { players, impostors, isRandomImpostors, selectedCategories, customWords, useCustomWords } = useContext(PlayersContext); 

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [impostorIndices, setImpostorIndices] = useState([]);
  const [word, setWord] = useState('');
  const [showWord, setShowWord] = useState(false);
  const [revealed, setRevealed] = useState(false);
  
  const [gameStarted, setGameStarted] = useState(false);
  const [firstPlayerIndex, setFirstPlayerIndex] = useState(null);
  const [solutionRevealed, setSolutionRevealed] = useState(false);
  
  const [finalImpostorCount, setFinalImpostorCount] = useState(0);

  useEffect(() => {
    if (players.length > 0) {

      let countToSelect = impostors;
      if (isRandomImpostors) {
        const maxImpostors = Math.max(1, Math.floor(players.length / 2) - 1);
        countToSelect = Math.floor(Math.random() * maxImpostors) + 1;
      }
      setFinalImpostorCount(countToSelect);
      
      const indices = [];
      const safeCount = Math.min(countToSelect, players.length - 1);
      
      while (indices.length < safeCount) {
        const rand = Math.floor(Math.random() * players.length);
        if (!indices.includes(rand)) indices.push(rand);
      }
      setImpostorIndices(indices);


      let availableWords = [];

      if (useCustomWords && customWords.length > 0) {
        availableWords = customWords;
      } else {
        if (selectedCategories.includes('Todas')) {
           availableWords = wordsData['Palabras']; 
        } else {
           selectedCategories.forEach(cat => {
             if (cat !== 'Palabras' && wordsData[cat]) {
               availableWords = [...availableWords, ...wordsData[cat]];
             }
           });
        }
      }

      if (availableWords && availableWords.length > 0) {
        const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];
        setWord(randomWord);
      } else {
        setWord('ERROR');
        Alert.alert("Error", "No se encontraron palabras.");
        router.back();
      }
    }
  }, []);

  const currentPlayer = players[currentPlayerIndex];
  const isImpostor = impostorIndices.includes(currentPlayerIndex);

  const nextPlayer = () => {
    if (currentPlayerIndex + 1 < players.length) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
      setShowWord(false);
      setRevealed(false);
    } else {
      const randomFirst = Math.floor(Math.random() * players.length);
      setFirstPlayerIndex(randomFirst);
      setGameStarted(true);
    }
  };

  const revealIndividualWord = () => {
    if (!gameStarted) {
      setShowWord(true);
      setRevealed(true);
    }
  };

  const backToPlayers = () => {
    router.back(); 
  };

  if (!players.length) return <View style={styles.container}><Text style={styles.title}>Error: Sin jugadores</Text></View>;


  const GameLayout = ({ children }) => (
    <ImageBackground source={bgImage} style={styles.container} resizeMode="cover">
        <View style={styles.overlay}>
            {children}
        </View>
    </ImageBackground>
  );

  if (gameStarted) {
    if (!solutionRevealed) {
      return (
        <GameLayout>
          <Text style={styles.subTitle}>El jugador que empieza es:</Text>
          <Text style={styles.bigName}>{players[firstPlayerIndex]}</Text>
          
          {isRandomImpostors && (
             <Text style={{color: '#aaa', marginTop: 20, fontStyle: 'italic'}}>
               (Nº de impostores desconocido...)
             </Text>
          )}

          <View style={{ height: 50 }} />
          <TouchableOpacity style={styles.revealAllButton} onPress={() => setSolutionRevealed(true)}>
            <Text style={styles.buttonText}>Revelar impostor y palabra</Text>
          </TouchableOpacity>
        </GameLayout>
      );
    }

    return (
      <GameLayout>
        <Text style={styles.subTitle}>La palabra era:</Text>
        <Text style={styles.wordResult}>{word}</Text>

        <Text style={[styles.subTitle, { marginTop: 30 }]}>
            {isRandomImpostors ? `Había ${finalImpostorCount} impostor(es):` : 'Los impostores eran:'}
        </Text>
        
        <View style={styles.impostorList}>
            {impostorIndices.map((idx) => (
                <Text key={idx} style={styles.impostorName}> {players[idx]}</Text>
            ))}
        </View>

        <TouchableOpacity style={styles.exitButton} onPress={backToPlayers}>
          <Text style={styles.buttonText}>Volver a Jugadores</Text>
        </TouchableOpacity>
      </GameLayout>
    );
  }

  return (
    <GameLayout>
      <Text style={styles.title}>Turno de {currentPlayer}</Text>

      <TouchableOpacity
        style={styles.revealArea}
        activeOpacity={1}
        onPressIn={revealIndividualWord}
        onPressOut={() => setShowWord(false)}
      >
        <Text style={styles.word}>
          {showWord 
            ? (isImpostor ? '¡Eres el impostor!' : word) 
            : 'Mantén pulsado para ver tu palabra'}
        </Text>
      </TouchableOpacity>

      {revealed && (
        <TouchableOpacity style={styles.button} onPress={nextPlayer}>
          <Text style={styles.buttonText}>Siguiente jugador</Text>
        </TouchableOpacity>
      )}
    </GameLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  

  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 20 },

  title: { color: '#fff', fontSize: 28, marginBottom: 30, textAlign: 'center', fontWeight: 'bold' },
  subTitle: { color: '#bbb', fontSize: 20, marginBottom: 10, textAlign: 'center' },
  
  bigName: { color: '#4cd137', fontSize: 40, fontWeight: 'bold', textAlign: 'center' },
  
  word: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginBottom: 40, textAlign: 'center' },
  wordResult: { color: '#1e90ff', fontSize: 38, fontWeight: 'bold', textAlign: 'center' },
  

  revealArea: { 
    width: '100%', 
    paddingVertical: 40, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2, 
    borderColor: '#777', 
    borderRadius: 10, 
    backgroundColor: 'rgba(50, 50, 50, 0.5)', 
    marginBottom: 20 
  },

  button: { backgroundColor: '#1e90ff', padding: 15, borderRadius: 10, marginTop: 10, width: '80%', alignItems: 'center' },
  revealAllButton: { backgroundColor: '#e67e22', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
  exitButton: { backgroundColor: '#c0392b', padding: 15, borderRadius: 10, marginTop: 40, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  
  impostorList: { marginVertical: 10, alignItems: 'center' },
  impostorName: { color: '#e74c3c', fontSize: 28, fontWeight: 'bold', marginVertical: 5 },
});