import React, { useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  Button,
  Alert,
  TouchableOpacity
} from 'react-native';
import styles from './Style/styles';
import { Picker } from '@react-native-picker/picker';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [operacao, setOperacao] = useState('+');

  const operacoes = {
    '+': (a: number, b: number) => a + b,
    '-': (a: number, b: number) => a - b,
    'x': (a: number, b: number) => a * b,
    '÷': (a: number, b: number) => b !== 0 ? a / b : NaN,
  };

  const calcular = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      Alert.alert('Erro', 'Por favor, insira números válidos.');
      setResultado(null);
      return;
    }

    const resultadoOperacao = operacoes[operacao](n1, n2);

    if (isNaN(resultadoOperacao)) {
      Alert.alert('Erro', 'Não é possível dividir por zero.');
      setResultado(null);
      return;
    }

    setResultado(resultadoOperacao);
  };

  return (
    <ScrollView>
      <View>
        <View style={styles.container}>
          <Image
            style={styles.imagem}
            source={require('./image/image.jpg')}
          />
          <Text style={styles.titulo}>Calculadora</Text>
        </View>

        <View style={styles.operacao}>
          <Text style={styles.texto}>Escolha uma operação:</Text>
          <Picker
            selectedValue={operacao}
            style={styles.select}
            onValueChange={(itemValue) => setOperacao(itemValue)}
          >
            <Picker.Item label="Adição" value="+" />
            <Picker.Item label="Subtração" value="-" />
            <Picker.Item label="Multiplicação" value="x" />
            <Picker.Item label="Divisão" value="÷" />
          </Picker>

          <View style={styles.calculo}>
            <TextInput
              style={styles.texto}
              placeholder="Digite o primeiro número"
              keyboardType="numeric"
              value={num1}
              onChangeText={setNum1}
            />
            <Text style={styles.sinal}>{operacao}</Text>
            <TextInput
              style={styles.texto}
              placeholder="Digite o segundo número"
              keyboardType="numeric"
              value={num2}
              onChangeText={setNum2}
            />
            <Button title="Calcular" onPress={calcular} />
          </View>

         {resultado !== null && (
          <TouchableOpacity
          onPress={() => {
            setResultado(null);
            setNum1('');
            setNum2('');
            }}
            style={styles.resultado_container}
          >
            <Text style={styles.resultado}>{resultado}</Text>
            <Text style={styles.texto}>Clique para zerar</Text>
          </TouchableOpacity>
        )}

        </View>
      </View>
    </ScrollView>
  );
}

export default App;
