import { useState } from 'react';
import { View } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useMutation } from '@apollo/client/react';
import { Formik } from 'formik';
import * as yup from 'yup';
import Button from './Button';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import formStyles from './formStyles';
import { CREATE_USER } from '../graphql/mutations';
import useSignIn from '../hooks/useSignIn';

const initialValues = {
  username: '',
  password: '',
  passwordConfirmation: '',
};

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be at least 5 characters long')
    .max(30, 'Username can be at most 30 characters long')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be at least 5 characters long')
    .max(50, 'Password can be at most 50 characters long')
    .required('Password is required'),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Password confirmation is required'),
});

const SignUp = () => {
  const [error, setError] = useState(null);
  const [createUser] = useMutation(CREATE_USER);
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    try {
      await createUser({ variables: { user: { username, password } } });
      await signIn({ username, password });
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {({ handleSubmit }) => (
        <View style={formStyles.container}>
          {error && (
            <Text color="error" style={formStyles.error}>
              {error}
            </Text>
          )}
          <FormikTextInput
            name="username"
            placeholder="Username"
            autoCapitalize="none"
          />
          <FormikTextInput name="password" placeholder="Password" secureTextEntry />
          <FormikTextInput
            name="passwordConfirmation"
            placeholder="Password confirmation"
            secureTextEntry
          />
          <Button title="Sign up" onPress={handleSubmit} />
        </View>
      )}
    </Formik>
  );
};

export default SignUp;
