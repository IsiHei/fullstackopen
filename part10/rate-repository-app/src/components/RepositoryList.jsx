import { useState } from 'react';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';
import RepositoryListContainer from './RepositoryListContainer';
import RepositoryListHeader from './RepositoryListHeader';
import useRepositories from '../hooks/useRepositories';

const orders = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const RepositoryList = () => {
  const [order, setOrder] = useState('latest');
  const [keyword, setKeyword] = useState('');
  // waits until the user has stopped typing
  const [searchKeyword] = useDebounce(keyword, 500);
  const navigate = useNavigate();

  const { repositories } = useRepositories({ ...orders[order], searchKeyword });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onSelect={(id) => navigate(`/repositories/${id}`)}
      header={
        <RepositoryListHeader
          order={order}
          setOrder={setOrder}
          keyword={keyword}
          setKeyword={setKeyword}
        />
      }
    />
  );
};

export default RepositoryList;
