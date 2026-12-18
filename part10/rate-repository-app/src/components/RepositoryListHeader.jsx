import { StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import TextInput from './TextInput';

const styles = StyleSheet.create({
  container: {
    padding: 15,
    gap: 10,
  },
});

const RepositoryListHeader = ({ order, setOrder, keyword, setKeyword }) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search repositories"
        value={keyword}
        onChangeText={setKeyword}
      />
      <Picker selectedValue={order} onValueChange={(value) => setOrder(value)}>
        <Picker.Item label="Latest repositories" value="latest" />
        <Picker.Item label="Highest rated repositories" value="highest" />
        <Picker.Item label="Lowest rated repositories" value="lowest" />
      </Picker>
    </View>
  );
};

export default RepositoryListHeader;
