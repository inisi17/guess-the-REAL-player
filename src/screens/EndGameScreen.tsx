import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image } from 'react-native';
import Button, { ButtonType } from '../components/Button';
import { useGameStorageHook } from '../hooks/useGameStorageHook';
import { RouteProp } from '@react-navigation/native';
import { GameStackParamList, StackScreenProps } from 'GameRoot';

export interface EndGameScreenProps {
  navigation: StackScreenProps<'endGame'>;
  route: RouteProp<GameStackParamList, 'endGame'>;
}

const { width, height } = Dimensions.get('window');

const EndGameScreen = ({ route, navigation }: EndGameScreenProps) => {
  const { isSuccessScreen } = route.params ?? {};

  const { removeDataFromLS, getDataToStartGame } = useGameStorageHook();

  const handleExit = () => {
    removeDataFromLS();

    navigation.navigate('home');
  };

  const handleRestartGame = () => {
    getDataToStartGame();

    navigation.navigate('gameContainer');
  };

  const buttons = [
    {
      icon: 'refresh',
      onPress: handleRestartGame,
      label: 'Restart Game',
    },
    {
      icon: 'logout',
      type: 'ternitary',
      onPress: handleExit,
      label: 'Exit',
    },
  ];

  const renderContent = () => {
    return (
      <View style={styles.container}>
        <Image style={styles.image} source={require('../assets/ball.png')} />
        <Text style={[styles.text]}>
          {isSuccessScreen
            ? 'Great job, you guessed the REAL player!'
            : 'Incorrect answer, Game Over!'}
        </Text>
        <Text style={styles.desc}>
          {isSuccessScreen
            ? 'Ready for another one?'
            : 'Better luck next time! Try again to guess the real player.'}
        </Text>

        <View style={styles.buttonContainer}>
          {buttons.map((button, index) => (
            <View key={index}>
              <Button
                type={button.type as ButtonType}
                buttonWidth={350}
                icon={button.icon}
                label={button.label}
                onPress={button.onPress}
              />
            </View>
          ))}
        </View>
      </View>
    );
  };

  return <>{renderContent()}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: '#18181b',
  },
  image: { width: 150, height: 150, resizeMode: 'contain' },
  text: {
    fontSize: 22,
    paddingTop: 20,
    color: 'white',
    fontWeight: '400',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  desc: {
    fontSize: 20,
    paddingTop: 10,
    color: 'white',
    fontWeight: '400',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    gap: 10,
    bottom: 40,
    position: 'absolute',
  },
  confetti: { position: 'absolute', width, height },
});

export default EndGameScreen;
