import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useMutation } from '@apollo/client/react';
import Button from './Button';
import ItemSeparator from './ItemSeparator';
import ReviewItem from './ReviewItem';
import { DELETE_REVIEW } from '../graphql/mutations';
import useCurrentUser from '../hooks/useCurrentUser';

const styles = StyleSheet.create({
  buttons: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 15,
  },
  button: {
    flex: 1,
  },
});

const MyReviews = () => {
  const { currentUser, refetch } = useCurrentUser(true);
  const [deleteReview] = useMutation(DELETE_REVIEW);
  const navigate = useNavigate();

  const reviews = currentUser?.reviews
    ? currentUser.reviews.edges.map((edge) => edge.node)
    : [];

  const removeReview = async (id) => {
    try {
      await deleteReview({ variables: { id } });
      refetch();
    } catch (e) {
      Alert.alert('Could not delete the review', e.message);
    }
  };

  const confirmDelete = (id) => {
    Alert.alert('Delete review', 'Are you sure you want to delete this review?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => removeReview(id) },
    ]);
  };

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository.fullName}>
          <View style={styles.buttons}>
            <Button
              title="View repository"
              onPress={() => navigate(`/repositories/${item.repositoryId}`)}
              style={styles.button}
            />
            <Button
              title="Delete review"
              color="error"
              onPress={() => confirmDelete(item.id)}
              style={styles.button}
            />
          </View>
        </ReviewItem>
      )}
    />
  );
};

export default MyReviews;
