import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  texto: string;
  onPress: () => void;
};

export default function AnswerButton({
  texto,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {texto}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    marginVertical: 5,
    borderRadius: 8,
  },

  text: {
    fontSize: 16,
  },
});