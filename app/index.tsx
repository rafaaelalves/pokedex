import { CaretRight, Gear, MagnifyingGlass } from "phosphor-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { fetchPokemon } from "../src/services/api";
import { PokemonListItem } from "../src/types/pokemon";
import Pokemon from "./pokemon/[id]";

const { height } = Dimensions.get("window");
const LIMIT = 20; // quantos pokémon por página

export default function Index() {
  const [pokemons, setPokemon] = useState<PokemonListItem[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filteredPokemons, setFilteredPokemons] = useState<PokemonListItem[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true); // carregamento inicial
  const [isLoadingMore, setIsLoadingMore] = useState(false); // carregando mais
  const [hasMore, setHasMore] = useState(true); // ainda tem mais pra buscar?

  // Abrir/fecha o modal e define o Pokémon selecionado
  const toggleModal = (pokemonName?: string) => {
    if (pokemonName) {
      setSelectedPokemon(pokemonName);
    }
    setIsModalVisible(!isModalVisible);
  };

  // Seleciona um Pokémon aleatório da lista
  const handleRandomPokemon = () => {
    if (!pokemons.length) return;

    const randomIndex = Math.floor(Math.random() * pokemons.length);
    const randomPokemon = pokemons[randomIndex];

    toggleModal(randomPokemon.name);
  };

  // Carrega a lista de Pokémon ao montar o componente
  const loadPokemonPage = async (initial = false) => {
    //se já estiver carregando mais, não faz nada
    if (isLoadingMore || (!initial && !hasMore)) return;

    try {
      if (initial) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }

      const offset = initial ? 0 : pokemons.length;
      const data = await fetchPokemon(LIMIT, offset);

      if (!data || data.length === 0) {
        // se não veio dados, não tem mais o que buscar
        setHasMore(false);
      } else {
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
        const newPokemonList = initial
          ? fetchPokemonData
          : [...pokemons, ...fetchPokemonData];

        setPokemon(newPokemonList); // atualiza a lista completa
        setFilteredPokemons(newPokemonList); // atualiza a lista filtrada também
      }
    } catch (error) {
      console.log("Erro ao carregar pokémons:", error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  // Carrega a lista inicial ao abrir o app
  useEffect(() => {
    loadPokemonPage(true);
  }, []);

  // Filtra a lista de Pokémon com base na pesquisa
  useEffect(() => {
    if (!search) {
      setFilteredPokemons(pokemons);
      return;
    }

    const query = search.toLowerCase();

    const filtered = pokemons.filter((p) => {
      const nameMatch = p.name.toLowerCase().includes(query);
      const idMatch = p.id.includes(query);
      return nameMatch || idMatch;
    });

    setFilteredPokemons(filtered);
  }, [search, pokemons]);

  // Carrega mais pokémons quando chega no fim da lista
  const handleEndReached = () => {
    if (!search && hasMore && !isLoadingMore) {
      loadPokemonPage(false);
    }
  };

  // Tela de loading inicial
  if (isLoading && pokemons.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <ActivityIndicator size="large" color="#FFF" />
        <Text style={{ color: "#FFF", marginTop: 10 }}>
          Carregando pokémons...
        </Text>
      </View>
    );
  }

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
        <MagnifyingGlass size={32} color="#FFF" />
        <TextInput
          style={styles.input}
          placeholder="Pesquisar por nome ou ID"
          placeholderTextColor="#FFF"
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => {
            if (!search) return;
            // envia o texto em minúsculo pro componente Pokemon
            toggleModal(search.toLowerCase());
          }}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.contentText}>Todos os Pokémon</Text>

        <FlatList
          data={filteredPokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => toggleModal(item.name)}
              style={styles.card}
            >
              <View style={styles.cardInfo}>
                <Image width={60} height={60} source={{ uri: item.image }} />
                <View>
                  <Text>#{item.id}</Text>
                  <Text>{item.name}</Text>
                </View>
              </View>
              <CaretRight size={32} color="#000" />
            </Pressable>
          )}
          onEndReachedThreshold={0.5}
          onEndReached={handleEndReached}
          ListEmptyComponent={
            search ? (
              <View style={{ padding: 16, gap: 8 }}>
                <Text>Nenhum Pokémon dessa lista corresponde à busca.</Text>
                <Pressable
                  style={styles.buttonFooter}
                  onPress={() => toggleModal(search.toLowerCase())}
                >
                  <Text style={styles.buttonText}>
                    Buscar "{search}" na PokéAPI
                  </Text>
                </Pressable>
              </View>
            ) : (
              <Text style={{ padding: 16 }}>Nenhum Pokémon encontrado.</Text>
            )
          }
          ListFooterComponent={
            isLoadingMore ? (
              <View style={{ paddingVertical: 16 }}>
                <ActivityIndicator size="small" />
              </View>
            ) : null
          }
        />
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.buttonFooter} onPress={handleRandomPokemon}>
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
          {selectedPokemon && <Pokemon name={selectedPokemon} />}
        </View>
      </Modal>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7776A",
  },
  header: {
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 40,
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
    color: "#FFF",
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
