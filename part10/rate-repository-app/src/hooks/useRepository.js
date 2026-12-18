import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORY } from '../graphql/queries';

const useRepository = (variables) => {
  const { data, loading, error, fetchMore } = useQuery(GET_REPOSITORY, {
    variables,
    fetchPolicy: 'cache-and-network',
  });

  const handleFetchMore = () => {
    const pageInfo = data?.repository?.reviews.pageInfo;

    if (loading || !pageInfo?.hasNextPage) {
      return;
    }

    fetchMore({
      variables: { ...variables, after: pageInfo.endCursor },
    });
  };

  return { repository: data?.repository, loading, error, fetchMore: handleFetchMore };
};

export default useRepository;
