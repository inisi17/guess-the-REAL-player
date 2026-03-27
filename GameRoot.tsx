import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createStackNavigator,
  StackNavigationProp,
} from '@react-navigation/stack';

import HomeScreen from './src/screens/HomeScreen';
import GameContainer from './src/screens/GameContainer';
import EndGameScreen from './src/screens/EndGameScreen';

export type GameStackParamList = {
  home?: { onClose?: () => void };
  gameContainer?: { onClose?: () => void };
  endGame?: { isSuccessScreen: boolean; onClose?: () => void };
};

export type StackScreenProps<T extends keyof GameStackParamList> =
  StackNavigationProp<GameStackParamList, T>;

const Stack = createStackNavigator<GameStackParamList>();

interface GameRootProps {
  embedded?: boolean;
  onClose?: () => void;
}

export function GameRoot({ embedded = false, onClose }: GameRootProps) {
  const Navigator = (
    <Stack.Navigator
      initialRouteName="home"
      screenOptions={{ headerShown: false, gestureEnabled: false }}>
      <Stack.Screen
        name="home"
        component={HomeScreen}
        initialParams={{ onClose }}
      />
      <Stack.Screen
        name="gameContainer"
        component={GameContainer}
        initialParams={{ onClose }}
      />
      <Stack.Screen
        name="endGame"
        component={EndGameScreen}
        initialParams={{ onClose }}
      />
    </Stack.Navigator>
  );

  if (embedded) {
    return Navigator;
  }

  return <NavigationContainer>{Navigator}</NavigationContainer>;
}
