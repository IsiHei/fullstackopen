import { FlatList } from 'react-native';
import { useParams } from 'react-router-native';
import ItemSeparator from './ItemSeparator';
import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import Text from './Text';
import useRepository from '../hooks/useRepository';

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, error, fetchMore } = useRepository({ id, first: 8 });

  if (!repository) {
    return <Text>{error ? 'Could not load the repository' : 'Loading...'}</Text>;
  }

  const reviews = repository.reviews.edges.map((edge) => edge.node);

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.user.username} />
      )}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <>
          <RepositoryItem repository={repository} showGithubButton />
          <ItemSeparator />
        </>
      }
      onEndReached={fetchMore}
      onEndReachedThreshold={0.5}
    />
  );
};

export default SingleRepository;
