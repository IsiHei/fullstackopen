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
import { CREATE_REVIEW } from '../graphql/mutations';

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .min(0, 'Rating must be at least 0')
    .max(100, 'Rating can be at most 100')
    .required('Rating is required'),
  text: yup.string(),
});

const CreateReview = () => {
  const [error, setError] = useState(null);
  const [createReview] = useMutation(CREATE_REVIEW);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const { data } = await createReview({
        variables: { review: { ...values, rating: Number(values.rating) } },
      });
      navigate(`/repositories/${data.createReview.repositoryId}`);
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
            name="ownerName"
            placeholder="Repository owner name"
            autoCapitalize="none"
          />
          <FormikTextInput
            name="repositoryName"
            placeholder="Repository name"
            autoCapitalize="none"
          />
          <FormikTextInput
            name="rating"
            placeholder="Rating between 0 and 100"
            keyboardType="numeric"
          />
          <FormikTextInput name="text" placeholder="Review" multiline />
          <Button title="Create a review" onPress={handleSubmit} />
        </View>
      )}
    </Formik>
  );
};

export default CreateReview;
