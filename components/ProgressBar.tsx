import { View, StyleSheet } from 'react-native';

type Props = {
  progresso: number;
};

export default function ProgressBar({
  progresso,
}: Props) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.fill,
          {
            width: `${progresso}%`,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 20,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },

  fill: {
    height: '100%',
    backgroundColor: '#E10600',
  },
});