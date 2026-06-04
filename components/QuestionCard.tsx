import { View, Text, StyleSheet } from 'react-native';

type Props = {
  pergunta: string;
};

export default function QuestionCard({
  pergunta,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {pergunta}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  question: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});