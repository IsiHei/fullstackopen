import { useState } from 'react';
import { useNavigate } from 'react-router-native';
import SignInContainer from './SignInContainer';
import useSignIn from '../hooks/useSignIn';

const SignIn = () => {
  const [error, setError] = useState(null);
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await signIn(values);
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  };

  return <SignInContainer onSubmit={onSubmit} error={error} />;
};

export default SignIn;
