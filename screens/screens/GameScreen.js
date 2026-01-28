import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import Title from '../../components/ui/Title';
import NumberContainer from '../../components/game/NumberContainer';
import PrimaryButton from '../../components/ui/PrimaryButton';
import Card from '../../components/ui/Card';
import InstructionText from '../../components/ui/InstructionText';
import GuessLogItem from '../../components/game/GuessLogItems';

/* ---------- Helper Function ---------- */
function generateRandomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;

  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude);
  }
  return rndNum;
}

/* ---------- Boundaries ---------- */
let minBoundary = 1;
let maxBoundary = 100;

/* ---------- Component ---------- */
function GameScreen({ userNumber, onGameOver }) {
  const initialGuess = generateRandomBetween(1, 100, userNumber);

  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  const { width } = useWindowDimensions();

  /* ---------- Game Over Check ---------- */
  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessRounds.length);
    }
  }, [currentGuess, userNumber, onGameOver]);

  /* ---------- Reset Boundaries ---------- */
  useEffect(() => {
    minBoundary = 1;
    maxBoundary = 100;
  }, []);

  /* ---------- Guess Handler ---------- */
  function nextGuessHandler(direction) {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'greater' && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", 'You know that this is wrong...', [
        { text: 'Sorry!', style: 'cancel' },
      ]);
      return;
    }

    if (direction === 'lower') {
      maxBoundary = currentGuess -1;
    } else {
      minBoundary = currentGuess + 1;
    }

    const newGuess = generateRandomBetween(
      minBoundary,
      maxBoundary,
      currentGuess
    );

    setCurrentGuess(newGuess);
    setGuessRounds((prevRounds) => [newGuess, ...prevRounds]);
  }

  /* ---------- Responsive Content ---------- */
  let content = (
    <Card>
      <InstructionText style={styles.instructionText}>
        Higher or lower?
      </InstructionText>

      <View style={styles.buttonsContainer}>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={() => nextGuessHandler('lower')}>
            <Ionicons name="remove-sharp" size={24} color="white" />
          </PrimaryButton>
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={() => nextGuessHandler('greater')}>
            <Ionicons name="add-sharp" size={24} color="white" />
          </PrimaryButton>
        </View>
      </View>
    </Card>
  );

  if (width > 500) {
    content = (
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={() => nextGuessHandler('lower')}>
            <Ionicons name="remove-sharp" size={24} color="white" />
          </PrimaryButton>
        </View>

        <NumberContainer>{currentGuess}</NumberContainer>

        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={() => nextGuessHandler('greater')}>
            <Ionicons name="add-sharp" size={24} color="white" />
          </PrimaryButton>
        </View>
      </View>
    );
  }

  /* ---------- Render ---------- */
  return (
    <SafeAreaView style={styles.screen}>
      <Title>Opponent's Guess</Title>

      {width <= 500 && <NumberContainer>{currentGuess}</NumberContainer>}

      {content}

      <View style={styles.listContainer}>
        <FlatList
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem
              roundNumber={guessRounds.length - itemData.index}
              guess={itemData.item}
            />
          )}
          keyExtractor={(item) => item.toString()}
        />
      </View>
    </SafeAreaView>
  );
}

export default GameScreen;

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
  },
  instructionText: {
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
});
