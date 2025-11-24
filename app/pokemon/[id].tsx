import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import {
  evolutionChain,
  loadPokemon,
  loadSpecies,
} from "../../src/services/api";

interface props {
  name: string;
}

export default function Pokemon({ name }: props) {
  const [pokemon, setPokemon] = useState<any>(null);
  const [specie, setSpecie] = useState<any>(null);
  const [chain, setChain] = useState<any>(null);
  const [evolutionNames, setEvolutionNames] = useState<string[]>([]);
  const [evolutions, setEvolutions] = useState<
    { name: string; sprite: string | null }[]
  >([]);

  // Função para buscar os dados do Pokémon
  const fetchData = async () => {
    if (!name) {
      return;
    }

    const data = await loadPokemon(name);

    if (data && data.id) {
      setPokemon(data);
      await getSpecie(data.id);
    }
  };

  // Função para buscar os dados da espécie do Pokémon
  const getSpecie = async (id: string | number) => {
    const data = await loadSpecies(String(id));
    if (data && data.evolution_chain && data.evolution_chain.url) {
      setSpecie(data);
      await getEvoChain(data.evolution_chain.url);
    }
  };

  // Função para buscar a cadeia de evolução
  const getEvoChain = async (url: string) => {
    const data = await evolutionChain(url);
    if (data && data.chain) {
      // console.log(JSON.stringify(data, null, 2));
      setChain(data.chain);
    }
  };

  // Função para extrair os nomes dos Pokémon na cadeia de evolução
  const extractEvolutionNames = (node: any): string[] => {
    //Se o nó for nulo, retorna array vazio
    if (!node || !node.species) return [];

    //Começa com o nome do Pokémon atual
    const names = [node.species.name];

    //Se não houver evoluções, retorna só ele
    if (!node.evolves_to || node.evolves_to.length === 0) {
      return names;
    }

    //Se há evoluções, pega a primeira
    const nextNode = node.evolves_to[0];

    //Junta o nome atual com os nomes das evoluções seguintes
    return names.concat(extractEvolutionNames(nextNode));
  };

  // Carrega os dados quando o componente monta
  useEffect(() => {
    fetchData().then();
  }, []);

  // Extrai os nomes das evoluções quando a cadeia é carregada
  useEffect(() => {
    if (chain) {
      const names = extractEvolutionNames(chain);
      setEvolutionNames(names);
      // console.log("Nomes da cadeia:", names);
    }
  }, [chain]);

  // Carrega os sprites das evoluções
  useEffect(() => {
    const loadEvolutionSprites = async () => {
      try {
        const results = await Promise.all(
          evolutionNames.map(async (evoName) => {
            const data = await loadPokemon(evoName);
            return {
              name: evoName,
              sprite: data?.sprites?.front_default || null,
            };
          })
        );
        setEvolutions(results);
      } catch (error) {
        console.log("Erro ao carregar sprites das evoluções:", error);
      }
    };

    if (evolutionNames.length > 0) {
      loadEvolutionSprites();
    } else {
      setEvolutions([]);
    }
  }, [evolutionNames]);

  if (!pokemon) {
    return <Text>Carregando...</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          style={{ width: 100, height: 100 }}
          source={{ uri: pokemon.sprites.front_default }}
        />
      </View>
      <Text style={styles.namePokemon}>{name}</Text>
      <View style={styles.infoPokemon}>
        <View style={styles.info}>
          <Text style={styles.infoText1}>{pokemon.weight / 10} kg</Text>
          <Text>Peso</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoText1}>{pokemon.height / 10} m</Text>
          <Text>Altura</Text>
        </View>
      </View>
      <Text style={styles.namePokemon}>Evoluções</Text>
      <View
        style={[
          styles.footer,
          evolutions.length === 1 && { justifyContent: "center" },
        ]}
      >
        {evolutions.map((evo) => (
          <View key={evo.name} style={styles.footerCardContainer}>
            <View style={styles.footerCard}>
              {evo.sprite ? (
                <Image
                  style={{ width: 60, height: 60 }}
                  source={{ uri: evo.sprite }}
                />
              ) : (
                <Text>Sem imagem</Text>
              )}
            </View>
            <Text>{evo.name}</Text>
          </View>
        ))}

        {evolutionNames.length === 0 && (
          <Text>Esse Pokémon não possui evoluções.</Text>
        )}
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 25,
  },
  header: {
    backgroundColor: "#F6F6F6",
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    borderRadius: 5,
  },
  namePokemon: {
    fontSize: 24,
    marginVertical: 20,
    fontWeight: "bold",
  },
  infoPokemon: {
    flexDirection: "row",
    gap: 15,
  },
  info: {
    padding: 25,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: "#F2F2F2",
  },
  infoText1: {
    fontSize: 18,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
    justifyContent: "space-evenly",
    flexWrap: "wrap",
  },
  footerCardContainer: {
    width: 88,
    height: 88,
  },
  footerCard: {
    backgroundColor: "#F6F6F6",
    padding: 15,
    borderWidth: 1,
    borderColor: "#F2F2F2",
    borderRadius: 4,
  },
});
