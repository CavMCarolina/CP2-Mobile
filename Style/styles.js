import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    marginTop: '40%',
    marginBottom: 25,
    alignItems: 'center',
    gap: 20
  },
  imagem: {
    width: 213,
    height: 140,
    objectFit: 'contain',
    borderRadius: 20
  },
  titulo: {
    fontSize: 20,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 3
  },
  texto: {
    fontSize: 16,
    textAlign: 'center'
  },
  operacao: {
    flex: 1,
    alignItems: 'left',
    marginHorizontal: 80,
    gap: 10
  },
  select: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },
  calculo: {
    gap: 20
  },
  sinal: {
    fontSize: 20,
    fontStyle: 'bold',
    color: '#2296F3',
    textAlign: 'center'
  },
  resultado_container: {
    marginTop: 20,
    backgroundColor: '#73cc70',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center'
  },
  resultado: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#347c31ff'
  },
});

export default styles