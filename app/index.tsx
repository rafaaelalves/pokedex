import { CaretRight, Gear, MagnifyingGlass } from "phosphor-react-native";
import { useEffect, useState } from "react";
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Modal from "react-native-modal";
import Pokemon from "./pokemon/[id]";
import { fetchPokemon } from "./services/api";
import { PokemonListItem } from "./types/pokemon";

const {height} = Dimensions.get('window');

export default function Index() {

  const [pokemons, setPokemon] = useState<PokemonListItem[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const toggleModal = (pokemonName? : string) => {
    if (pokemonName) {
      setSelectedPokemon(pokemonName);
    }
    setIsModalVisible(!isModalVisible);
  };

  useEffect(() => {
    const loadPokemon = async () => {
      const data = await fetchPokemon();
      const fetchPokemonData: PokemonListItem[] = await Promise.all(
        data.map(async (item: { name: string; url: string }) => {
          const response = await fetch(item.url);
          const details = await response.json();
          return {
            name: item.name,
            image: details.sprites.front_default,
            id: details.id.toString(),
          };
        })
      );

      setPokemon(fetchPokemonData);

    };
    loadPokemon();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Pokedex</Text>
        <Gear size={32} color="#FFF" />
      </View>
      <Text style={styles.info}>
        Encontre seu pokémon pesquisando por nome ou ID Pokedex.
      </Text>
      <View style={styles.inputContainer}>
        <MagnifyingGlass size={32} color="#FFF"/>
        <TextInput placeholder="Pesquisar" placeholderTextColor="#FFF"/>
      </View>
      <View style={styles.content}>
        <Text style={styles.contentText}>Todos os Pokémon</Text>


        <FlatList
         data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
          <Pressable onPress={() => toggleModal(item.name)} style={styles.card}>
          <View style={styles.cardInfo}>
            <Image width={60} height={60} source={{uri: item.image}} />
            <View>
              <Text>#{item.id}</Text>
              <Text>{item.name}</Text>
            </View>
          </View>
              <CaretRight size={32} color="#000"/>
        </Pressable>
        )}
        />
      </View>
      
      <View style={styles.footer}>
        <Pressable style={styles.buttonFooter}>
          <Text style={styles.buttonText}>Conheça um Pokémon!</Text>
        </Pressable>
      </View>
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => toggleModal()}
        swipeDirection="down"
        onSwipeComplete={() => toggleModal()}
        animationIn="slideInUp"
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <Pokemon name={selectedPokemon}/>
        </View>
      </Modal>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7776A"
  },
  header: {
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop:40,
    flexDirection: "row",
  },
  logo: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  info: {
    color: "#FFF",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  inputContainer: {
    backgroundColor: "#F98E80",
    margin: 20,
    borderRadius: 4,
    flexDirection: "row",
    padding: 10,
    gap: 15,
    alignItems: "center",
  },
  input: {
    flex: 1,
  },
  content: {
    backgroundColor: "#FFF",
    flex: 1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 15,
  },
  footer: {
    backgroundColor: "#FFF",
    borderColor: "#F2F2F2",
    padding: 15,
  },
  buttonFooter: {
    backgroundColor: "#F7776A",
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFF",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    alignItems: "center",
    padding: 15,
    justifyContent: "space-between",
    borderRadius: 4,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F2F2F2",
  },
  cardInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  contentText: {
    fontSize: 16,
    fontWeight: "bold",
    paddingBottom: 20,
  },
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  modalContent: {
    height: height * 0.8,
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
});