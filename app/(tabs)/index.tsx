import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import AnswerButton from '../../components/AnswerButton';
import QuestionCard from '../../components/QuestionCard';
import ProgressBar from '../../components/ProgressBar';

import { perguntas } from '../../data/perguntas';

export default function HomeScreen() {
  const [iniciouQuiz, setIniciouQuiz] = useState(false);
  const [indicePergunta, setIndicePergunta] = useState(0);
  const [pontuacao, setPontuacao] = useState(0);
  const [quizFinalizado, setQuizFinalizado] = useState(false);
  const [respostaSelecionada, setRespostaSelecionada] = useState<string | null>(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const perguntaAtual = perguntas[indicePergunta];

  const progresso =
    ((indicePergunta + 1) / perguntas.length) * 100;

  setTimeout(() => {
    console.log('Passou 1 segundo');
  }, 1000);

  function responder(opcaoEscolhida: string) {
    if (opcaoEscolhida === perguntaAtual.resposta) {
      setPontuacao(pontuacao + 10);
    }

    if (indicePergunta < perguntas.length - 1) {
      setIndicePergunta(indicePergunta + 1);
    } else {
      setQuizFinalizado(true);
    }
  }

  if (quizFinalizado) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          🏁 Quiz Finalizado!
        </Text>

        <Text style={styles.subtitle}>
          Sua pontuação foi:
        </Text>

        <Text style={styles.score}>
          {pontuacao} pontos
        </Text>
      </View>
    );
  }

  if (iniciouQuiz) {
    return (
      <View style={styles.container}>

        <Text style={styles.progressText}>
          Pergunta {indicePergunta + 1} de {perguntas.length}
        </Text>

        <ProgressBar progresso={progresso} />

        <QuestionCard
          pergunta={perguntaAtual.pergunta}
        />

        {perguntaAtual.opcoes.map((opcao) => (
          <AnswerButton
            key={opcao}
            texto={opcao}
            onPress={() => responder(opcao)}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🏎️ Formula 1 Quiz
      </Text>

      <Text style={styles.subtitle}>
        Teste seus conhecimentos sobre Fórmula 1
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setIniciouQuiz(true)}
      >
        <Text style={styles.buttonText}>
          Iniciar Quiz
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#E10600',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  option: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    marginVertical: 5,
    borderRadius: 8,
  },

  score: {
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 20,
  },

  progressText: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
});