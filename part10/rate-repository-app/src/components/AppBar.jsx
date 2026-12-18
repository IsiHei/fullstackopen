import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-native';
import Constants from 'expo-constants';
import AppBarTab from './AppBarTab';
import useCurrentUser from '../hooks/useCurrentUser';
import useSignOut from '../hooks/useSignOut';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBar,
  },
});

const AppBar = () => {
  const { currentUser } = useCurrentUser();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <AppBarTab title="Repositories" to="/" />
        {currentUser ? (
          <>
            <AppBarTab title="Create a review" to="/create-review" />
            <AppBarTab title="My reviews" to="/my-reviews" />
            <AppBarTab title="Sign out" onPress={handleSignOut} />
          </>
        ) : (
          <>
            <AppBarTab title="Sign in" to="/sign-in" />
            <AppBarTab title="Sign up" to="/sign-up" />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
