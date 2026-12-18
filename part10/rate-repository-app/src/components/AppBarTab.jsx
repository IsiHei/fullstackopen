import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: {
    padding: 15,
  },
});

const AppBarTab = ({ title, to, onPress }) => {
  const text = (
    <Text color="white" fontSize="subheading" fontWeight="bold">
      {title}
    </Text>
  );

  if (to) {
    return (
      <Link to={to} style={styles.tab} underlayColor="transparent">
        {text}
      </Link>
    );
  }

  return (
    <Pressable onPress={onPress} style={styles.tab}>
      {text}
    </Pressable>
  );
};

export default AppBarTab;
