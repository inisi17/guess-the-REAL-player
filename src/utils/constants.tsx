import { Image } from 'react-native';

export const playersData = [
  {
    id: 1,
    name: 'Asllani',
    image: Image.resolveAssetSource(require('../assets/asllani.png')),
    property: ['center', 'mid', '<75', 'right-footed', '23-25'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 2,
    name: 'Bajrami',
    image: Image.resolveAssetSource(require('../assets/bajrami.png')),
    property: ['center', 'mid', '<75', 'right-footed', '26-28'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 3,
    name: 'Balliu',
    image: Image.resolveAssetSource(require('../assets/balliu.png')),
    property: ['right', 'def', '>=75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 4,
    name: 'Berisha',
    image: Image.resolveAssetSource(require('../assets/berisha.png')),
    property: ['gk', '<=72', 'left-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 5,
    name: 'Broja',
    image: Image.resolveAssetSource(require('../assets/broja.png')),
    property: ['center', 'att', '<=72', 'right-footed', '23-25'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 6,
    name: 'Djimshiti',
    image: Image.resolveAssetSource(require('../assets/djimshiti.png')),
    property: ['center', 'def', '>=75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 7,
    name: 'Hoxha',
    image: Image.resolveAssetSource(require('../assets/hoxha.png')),
    property: ['left', 'att', '<=72', 'right-footed', '26-28'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 8,
    name: 'Ismajli',
    image: Image.resolveAssetSource(require('../assets/ismajli.png')),
    property: ['center', 'def', '<75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 9,
    name: 'Kumbulla',
    image: Image.resolveAssetSource(require('../assets/kumbulla.png')),
    property: ['center', 'def', '>=75', 'right-footed', '23-25'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 10,
    name: 'Laçi',
    image: Image.resolveAssetSource(require('../assets/laci.png')),
    property: ['center', 'mid', '<75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 11,
    name: 'Mihaj',
    image: Image.resolveAssetSource(require('../assets/mihaj.png')),
    property: ['center', 'def', '<=72', 'right-footed', '26-28'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 12,
    name: 'Muçi',
    image: Image.resolveAssetSource(require('../assets/muci.png')),
    property: ['left', 'mid', '>=75', 'right-footed', '23-25'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 13,
    name: 'Muja',
    image: Image.resolveAssetSource(require('../assets/muja.png')),
    property: ['left', 'mid', '<=72', 'right-footed', '26-28'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 14,
    name: 'Strakosha',
    image: Image.resolveAssetSource(require('../assets/strakosha.png')),
    property: ['gk', '<75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
  {
    id: 15,
    name: 'Uzuni',
    image: Image.resolveAssetSource(require('../assets/uzuni.png')),
    property: ['center', 'att', '>=75', 'right-footed', '29+'],
    isSelected: false,
    isTurned: false,
  },
];

export const questionsData = [
  {
    hasQuestionOfGroupBeenMade: false,
    questions: [
      {
        key: 'left',
        label: 'Left Positioned',
        fullQuestion: 'in the left positioned',
        answer: null,
      },
      {
        key: 'right',
        label: 'Right Positioned',
        fullQuestion: 'in the right positioned',
        answer: null,
      },
      {
        key: 'center',
        label: 'Center Positioned',
        fullQuestion: 'in the center positioned',

        answer: null,
      },
    ],
  },
  {
    hasQuestionOfGroupBeenMade: false,
    questions: [
      { key: 'gk', label: 'GK', fullQuestion: 'a goalkeeper', answer: null },
      { key: 'def', label: 'DEF', fullQuestion: 'a defender', answer: null },
      { key: 'mid', label: 'MID', fullQuestion: 'a midfielder', answer: null },
      { key: 'att', label: 'ATT', fullQuestion: 'an attacker', answer: null },
    ],
  },
  {
    hasQuestionOfGroupBeenMade: false,
    questions: [
      {
        key: '>=75',
        label: '75+',
        fullQuestion: '75+ rated',
        answer: null,
      },
      {
        key: '<75',
        label: '73-74',
        fullQuestion: '73-74 rated',
        answer: null,
      },
      {
        key: '<=72',
        label: '68-72',
        fullQuestion: '68-72 rated',
        answer: null,
      },
    ],
  },
  {
    hasQuestionOfGroupBeenMade: false,
    questions: [
      {
        key: 'left-footed',
        label: 'Left Footed',
        fullQuestion: 'left footed',
        answer: null,
      },
      {
        key: 'right-footed',
        label: 'Right Footed',
        fullQuestion: 'right footed',
        answer: null,
      },
    ],
  },
  {
    hasQuestionOfGroupBeenMade: false,
    questions: [
      {
        key: '23-25',
        label: 'Age 23-25',
        fullQuestion: 'aged 23-25',
        answer: null,
      },
      {
        key: '26-28',
        label: 'Age 26-28',
        fullQuestion: 'aged 26-28',
        answer: null,
      },
      {
        key: '29+',
        label: 'Age 29+',
        fullQuestion: 'aged 29+',
        answer: null,
      },
    ],
  },
];

const LS_PLAYERS_DATA = 'playersData';
const LS_NUM_OF_ROUNDS = 'numberOfRounds';
const LS_GAME_QUESTIONS = 'gameQuestions';
const LS_SELECTED_PLAYER = 'selectedPlayer';

export {
  LS_PLAYERS_DATA,
  LS_NUM_OF_ROUNDS,
  LS_GAME_QUESTIONS,
  LS_SELECTED_PLAYER,
};
