import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    padding: 15,
    alignItems: 'center',
  },
  error: {
    backgroundColor: theme.colors.error,
  },
});

const Button = ({ title, onPress, color, style }) => {
  return (
    <Pressable
      onPress={onPress}
      role="button"
      style={[styles.button, color === 'error' && styles.error, style]}
    >
      <Text color="white" fontWeight="bold">
        {title}
      </Text>
    </Pressable>
  );
};

export default Button;
