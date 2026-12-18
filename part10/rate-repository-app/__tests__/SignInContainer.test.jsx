import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import SignInContainer from '../src/components/SignInContainer';

describe('SignInContainer', () => {
  it('calls onSubmit with correct arguments when a valid form is submitted', async () => {
    const onSubmit = jest.fn();
    render(<SignInContainer onSubmit={onSubmit} />);

    fireEvent.changeText(screen.getByPlaceholderText('Username'), 'kalle');
    fireEvent.changeText(screen.getByPlaceholderText('Password'), 'password');
    fireEvent.press(screen.getByText('Sign in'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit.mock.calls[0][0]).toEqual({
      username: 'kalle',
      password: 'password',
    });
  });

  it('does not call onSubmit when the fields are empty', async () => {
    const onSubmit = jest.fn();
    render(<SignInContainer onSubmit={onSubmit} />);

    fireEvent.press(screen.getByText('Sign in'));

    expect(await screen.findByText('Username is required')).toBeDefined();
    expect(screen.getByText('Password is required')).toBeDefined();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
