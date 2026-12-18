import { FlatList, Pressable } from 'react-native';
import ItemSeparator from './ItemSeparator';
import RepositoryItem from './RepositoryItem';

const RepositoryListContainer = ({ repositories, onSelect, header }) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={header}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => onSelect(item.id)}>
          <RepositoryItem repository={item} />
        </Pressable>
      )}
    />
  );
};

export default RepositoryListContainer;
