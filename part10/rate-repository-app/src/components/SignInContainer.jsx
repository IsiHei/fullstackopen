import { View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import Button from './Button';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import formStyles from './formStyles';

const initialValues = {
  username: '',
  password: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const SignInContainer = ({ onSubmit, error }) => {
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
          <Button title="Sign in" onPress={handleSubmit} />
        </View>
      )}
    </Formik>
  );
};

export default SignInContainer;
