import { useApolloClient } from '@apollo/client/react';
import useAuthStorage from './useAuthStorage';

const useSignOut = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();

  const signOut = async () => {
    await authStorage.removeAccessToken();
    // wait for the reset so that the queries are not stopped in the middle
    await apolloClient.resetStore();
  };

  return signOut;
};

export default useSignOut;
