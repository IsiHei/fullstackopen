import { StyleSheet, View } from 'react-native';
import { format } from 'date-fns';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  review: {
    flexDirection: 'row',
  },
  rating: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  content: {
    flex: 1,
    gap: 5,
  },
});

// children is used for the buttons in the my reviews view
const ReviewItem = ({ review, title, children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.review}>
        <View style={styles.rating}>
          <Text color="primary" fontWeight="bold">
            {review.rating}
          </Text>
        </View>
        <View style={styles.content}>
          <Text fontWeight="bold" fontSize="subheading">
            {title}
          </Text>
          <Text color="textSecondary">
            {format(new Date(review.createdAt), 'dd MMM yyyy')}
          </Text>
          <Text>{review.text}</Text>
        </View>
      </View>
      {children}
    </View>
  );
};

export default ReviewItem;
