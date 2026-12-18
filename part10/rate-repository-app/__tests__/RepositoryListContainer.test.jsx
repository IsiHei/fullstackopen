import { render, screen } from '@testing-library/react-native';
import RepositoryListContainer from '../src/components/RepositoryListContainer';

const repositories = {
  edges: [
    {
      node: {
        id: 'anna.todo-app',
        fullName: 'anna/todo-app',
        description: 'A small todo app',
        language: 'TypeScript',
        forksCount: 1619,
        stargazersCount: 21856,
        ratingAverage: 88,
        reviewCount: 3,
        ownerAvatarUrl: 'https://example.com/anna.png',
      },
    },
    {
      node: {
        id: 'bob.weather',
        fullName: 'bob/weather',
        description: 'Shows the weather',
        language: 'JavaScript',
        forksCount: 69,
        stargazersCount: 1760,
        ratingAverage: 72,
        reviewCount: 4,
        ownerAvatarUrl: 'https://example.com/bob.png',
      },
    },
  ],
};

describe('RepositoryListContainer', () => {
  it('renders repository information correctly', () => {
    render(<RepositoryListContainer repositories={repositories} />);

    const [first, second] = screen.getAllByTestId('repositoryItem');

    expect(first).toHaveTextContent(/anna\/todo-app/);
    expect(first).toHaveTextContent(/A small todo app/);
    expect(first).toHaveTextContent(/TypeScript/);
    expect(first).toHaveTextContent(/21.9kStars/);
    expect(first).toHaveTextContent(/1.6kForks/);
    expect(first).toHaveTextContent(/3Reviews/);
    expect(first).toHaveTextContent(/88Rating/);

    expect(second).toHaveTextContent(/bob\/weather/);
    expect(second).toHaveTextContent(/Shows the weather/);
    expect(second).toHaveTextContent(/JavaScript/);
    expect(second).toHaveTextContent(/1.8kStars/);
    expect(second).toHaveTextContent(/69Forks/);
    expect(second).toHaveTextContent(/4Reviews/);
    expect(second).toHaveTextContent(/72Rating/);
  });
});
