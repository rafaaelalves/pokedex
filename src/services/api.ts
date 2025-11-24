import axios from "axios";

export const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const fetchPokemon = async (limit = 20, offset = 0) => {
  try {
    const response = await api.get(`/pokemon?limit=${limit}&offset=${offset}`);
    return response.data.results;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const loadPokemon = async (name: string) => {
  try {
    const response = await api.get(`/pokemon/${name}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return {};
  }
};

export const loadSpecies = async (id: string) => {
  try {
    const response = await api.get(`/pokemon-species/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return {};
  }
};

export const evolutionChain = async (url: string) => {
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
    return {};
  }
};
