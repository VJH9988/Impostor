import React, { useState, useEffect, useContext, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ImageBackground, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import gameData from './gameData';
import { PlayersContext } from '../PlayersContext';
import i18n from '../app/translations';


const bgImage = require('../assets/images/backgroundimposter.jpg');

export default function GameScreen() {
  const router = useRouter();

  const { players, impostors, isRandomImpostors, selectedCategories, customWords, useCustomWords } = useContext(PlayersContext); 

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [impostorIndices, setImpostorIndices] = useState([]);
  const [word, setWord] = useState('');
  const [showWord, setShowWord] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const flipAnimation = useRef(new Animated.Value(0)).current;
  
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

      const localeData = gameData[i18n.locale] || gameData.es;

      if (useCustomWords && customWords.length > 0) {
        availableWords = customWords;
      } else {
        if (selectedCategories.includes('Todas')) {
           availableWords = localeData['Palabras']; 
        } else {
           selectedCategories.forEach(cat => {
             if (cat !== 'Palabras' && localeData[cat]) {
               availableWords = [...availableWords, ...localeData[cat]];
             }
           });
        }
      }

      if (availableWords && availableWords.length > 0) {
        const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];
        setWord(randomWord);
      } else {
        setWord('ERROR');
        Alert.alert(i18n.t('error'), i18n.t('gameNoWords'));
        router.back();
      }
    }
  }, []);

  useEffect(() => {
    Animated.timing(flipAnimation, {
      toValue: showWord ? 180 : 0,
      duration: 500,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [flipAnimation, showWord]);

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

  if (!players.length) return <View style={styles.container}><Text style={styles.title}>{i18n.t('gameNoPlayers')}</Text></View>;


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
          <Text style={styles.subTitle}>{i18n.t('gamePlayerStarts')}</Text>
          <Text style={styles.bigName}>{players[firstPlayerIndex]}</Text>
          
          {isRandomImpostors && (
             <Text style={{color: '#aaa', marginTop: 20, fontStyle: 'italic'}}>
               {i18n.t('gameUnknownImpostors')}
             </Text>
          )}

          <View style={{ height: 50 }} />
          <TouchableOpacity style={styles.revealAllButton} onPress={() => setSolutionRevealed(true)}>
            <Text style={styles.buttonText}>{i18n.t('gameRevealImpostorWord')}</Text>
          </TouchableOpacity>
        </GameLayout>
      );
    }

    return (
      <GameLayout>
        <Text style={styles.subTitle}>{i18n.t('gameWordWas')}</Text>
        <Text style={styles.wordResult}>{word}</Text>

        <Text style={[styles.subTitle, { marginTop: 30 }]}>
            {isRandomImpostors
              ? i18n.t('gameImpostorCount', { count: finalImpostorCount })
              : i18n.t('gameImpostorsWere')}
        </Text>
        
        <View style={styles.impostorList}>
            {impostorIndices.map((idx) => (
                <Text key={idx} style={styles.impostorName}> {players[idx]}</Text>
            ))}
        </View>

        <TouchableOpacity style={styles.exitButton} onPress={backToPlayers}>
          <Text style={styles.buttonText}>{i18n.t('gameBackToPlayers')}</Text>
        </TouchableOpacity>
      </GameLayout>
    );
  }

  return (
    <GameLayout>
      <Text style={styles.title}>{i18n.t('gameTurn', { player: currentPlayer })}</Text>

      <TouchableOpacity
        style={styles.revealAreaWrapper}
        activeOpacity={1}
        onPressIn={revealIndividualWord}
        onPressOut={() => setShowWord(false)}
      >
        <Animated.View
          style={[
            styles.revealArea,
            {
              transform: [
                { perspective: 1000 },
                {
                  rotateY: flipAnimation.interpolate({
                    inputRange: [0, 180],
                    outputRange: ['0deg', '180deg'],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.cardFace}>
            <Text style={styles.word}>{i18n.t('gameHoldToSeeWord')}</Text>
          </View>
          <View style={[styles.cardFace, styles.cardBack]}>
            <Text style={styles.word}>
              {isImpostor ? i18n.t('gameYouAreImpostor') : word}
            </Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      {revealed && (
        <TouchableOpacity style={styles.button} onPress={nextPlayer}>
          <Text style={styles.buttonText}>{i18n.t('gameNextPlayer')}</Text>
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
  
  word: { color: '#fff', fontSize: 32, fontWeight: 'bold', textAlign: 'center' },
  wordResult: { color: '#1e90ff', fontSize: 38, fontWeight: 'bold', textAlign: 'center' },
  

  revealAreaWrapper: {
    width: '100%',
    marginBottom: 20,
  },
  revealArea: {
    width: '100%',
    minHeight: 160,
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#777',
    borderRadius: 14,
    backgroundColor: 'rgba(30, 30, 30, 0.7)',
    shadowColor: '#1e90ff',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    paddingHorizontal: 12,
  },
  cardBack: {
    transform: [{ rotateY: '180deg' }],
  },

  button: { backgroundColor: '#1e90ff', padding: 15, borderRadius: 10, marginTop: 10, width: '80%', alignItems: 'center' },
  revealAllButton: { backgroundColor: '#e67e22', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
  exitButton: { backgroundColor: '#c0392b', padding: 15, borderRadius: 10, marginTop: 40, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  
  impostorList: { marginVertical: 10, alignItems: 'center' },
  impostorName: { color: '#e74c3c', fontSize: 28, fontWeight: 'bold', marginVertical: 5 },
});
