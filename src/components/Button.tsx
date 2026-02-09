import React from 'react';
import {
  Text,
  ViewStyle,
  StyleSheet,
  StyleProp,
  TouchableOpacity,
} from 'react-native';
import Animated from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export type ButtonType = 'primary' | 'secondary' | 'ternitary';

interface ButtonProps {
  icon?: string;
  label: string;
  disabled?: boolean;
  buttonWidth?: number;
  onPress: () => void;
  buttonStyles?: StyleProp<ViewStyle>;
  type?: ButtonType;
}

const Button = ({
  icon,
  label,
  onPress,
  disabled,
  buttonStyles,
  buttonWidth = 250,
  type = 'primary',
}: ButtonProps) => {
  const opacity = disabled ? 0.5 : 1;

  // Style selection
  let buttonTypeStyle;
  let textTypeStyle;

  switch (type) {
    case 'secondary':
      buttonTypeStyle = styles.btnSecondary;

      textTypeStyle = styles.textSecondary;

      break;

    case 'ternitary':
      buttonTypeStyle = styles.btnTernitary;

      textTypeStyle = styles.text;

      break;

    default:
      textTypeStyle = styles.text;

      break;
  }

  return (
    <TouchableOpacity disabled={disabled} activeOpacity={0.8} onPress={onPress}>
      <Animated.View
        style={[
          styles.baseBtn,
          buttonTypeStyle,
          { width: buttonWidth, opacity },
          buttonStyles,
        ]}>
        {icon && (
          <Icon
            name={icon}
            style={styles.icon}
            size={22}
            color={type === 'secondary' ? '#000' : '#f0f9ff'}
          />
        )}
        {label && <Text style={textTypeStyle}>{label}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseBtn: {
    height: 50,
    borderRadius: 8,
    marginBottom: 5,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#E10600',
  },
  btnSecondary: {
    backgroundColor: '#fff',
    borderWidth: 0,
  },
  btnTernitary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#fff',
  },
  text: { color: '#f0f9ff' },
  textSecondary: { color: '#000' },
  icon: { paddingRight: 10 },
});

export default Button;
