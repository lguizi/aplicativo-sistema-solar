import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const planetas = [
  {
    id: 1,
    nome: 'Mercurio',
    tipo: 'Planeta rochoso',
    distancia: '57,9 milhoes de km do Sol',
    descricao: 'Mercurio e o planeta mais proximo do Sol e tambem um dos menores do Sistema Solar.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
  },
  {
    id: 2,
    nome: 'Venus',
    tipo: 'Planeta rochoso',
    distancia: '108,2 milhoes de km do Sol',
    descricao: 'Venus possui temperatura muito alta e uma atmosfera bastante densa.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
  },
  {
    id: 3,
    nome: 'Terra',
    tipo: 'Planeta rochoso',
    distancia: '149,6 milhoes de km do Sol',
    descricao: 'A Terra e o planeta onde vivemos e possui agua em estado liquido.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
  },
  {
    id: 4,
    nome: 'Marte',
    tipo: 'Planeta rochoso',
    distancia: '227,9 milhoes de km do Sol',
    descricao: 'Marte e conhecido como planeta vermelho por causa da cor de sua superficie.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
  },
  {
    id: 5,
    nome: 'Jupiter',
    tipo: 'Gigante gasoso',
    distancia: '778,5 milhoes de km do Sol',
    descricao: 'Jupiter e o maior planeta do Sistema Solar e possui a famosa Grande Mancha Vermelha.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
  },
];

export default function App() {
  const [planetaSelecionado, setPlanetaSelecionado] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  function abrirDetalhes(planeta) {
    setPlanetaSelecionado(planeta);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setPlanetaSelecionado(null);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.areaScroll}>
        <Text style={styles.titulo}>Sistema Solar</Text>
        <Text style={styles.subtitulo}>Toque em um planeta para ver mais informacoes.</Text>

        {planetas.map((planeta) => (
          <TouchableOpacity
            key={planeta.id}
            style={styles.card}
            onPress={() => abrirDetalhes(planeta)}
            activeOpacity={0.8}
          >
            <Image source={{ uri: planeta.imagem }} style={styles.imagem} />

            <View style={styles.textos}>
              <Text style={styles.nome}>{planeta.nome}</Text>
              <Text style={styles.info}>{planeta.tipo}</Text>
              <Text style={styles.info}>{planeta.distancia}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={modalVisivel} transparent animationType="slide">
        <View style={styles.modalFundo}>
          <View style={styles.modalBox}>
            {planetaSelecionado && (
              <>
                <Image source={{ uri: planetaSelecionado.imagem }} style={styles.imagemModal} />
                <Text style={styles.modalTitulo}>{planetaSelecionado.nome}</Text>
                <Text style={styles.modalTexto}>{planetaSelecionado.tipo}</Text>
                <Text style={styles.modalTexto}>{planetaSelecionado.distancia}</Text>
                <Text style={styles.modalDescricao}>{planetaSelecionado.descricao}</Text>
              </>
            )}

            <TouchableOpacity style={styles.botao} onPress={fecharModal}>
              <Text style={styles.botaoTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081120',
  },
  areaScroll: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#c4d4f0',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#11213b',
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagem: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 14,
  },
  textos: {
    flex: 1,
  },
  nome: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
  },
  info: {
    fontSize: 14,
    color: '#d8e4ff',
    marginBottom: 4,
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalBox: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
  },
  imagemModal: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 16,
  },
  modalTitulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#14213d',
    marginBottom: 10,
  },
  modalTexto: {
    fontSize: 16,
    color: '#33415c',
    marginBottom: 6,
    textAlign: 'center',
  },
  modalDescricao: {
    fontSize: 15,
    color: '#33415c',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 18,
  },
  botao: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  botaoTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
