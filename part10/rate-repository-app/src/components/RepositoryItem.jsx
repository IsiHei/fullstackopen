import { Image, StyleSheet, View } from 'react-native';
import * as Linking from 'expo-linking';
import Button from './Button';
import Text from './Text';
import formatCount from '../utils/formatCount';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  top: {
    flexDirection: 'row',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 4,
    marginRight: 15,
  },
  info: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 5,
  },
  language: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    padding: 5,
  },
  counts: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  count: {
    alignItems: 'center',
  },
  button: {
    marginTop: 15,
  },
});

const Count = ({ label, value }) => {
  return (
    <View style={styles.count}>
      <Text fontWeight="bold">{formatCount(value)}</Text>
      <Text color="textSecondary">{label}</Text>
    </View>
  );
};

const RepositoryItem = ({ repository, showGithubButton }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.top}>
        <Image style={styles.avatar} source={{ uri: repository.ownerAvatarUrl }} />
        <View style={styles.info}>
          <Text fontWeight="bold" fontSize="subheading">
            {repository.fullName}
          </Text>
          <Text color="textSecondary">{repository.description}</Text>
          {repository.language && (
            <View style={styles.language}>
              <Text color="white">{repository.language}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.counts}>
        <Count label="Stars" value={repository.stargazersCount} />
        <Count label="Forks" value={repository.forksCount} />
        <Count label="Reviews" value={repository.reviewCount} />
        <Count label="Rating" value={repository.ratingAverage} />
      </View>
      {showGithubButton && (
        <Button
          title="Open in GitHub"
          onPress={() => Linking.openURL(repository.url)}
          style={styles.button}
        />
      )}
    </View>
  );
};

export default RepositoryItem;
