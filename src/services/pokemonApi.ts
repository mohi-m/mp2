import axios from 'axios';
import { Pokemon, PokemonListResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonApi = {
  // Get list of pokemon (with limit and offset for pagination)
  getPokemonList: async (limit: number = 151, offset: number = 0): Promise<PokemonListResponse> => {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    return response.data;
  },

  // Get detailed info for a specific pokemon
  getPokemonByName: async (name: string): Promise<Pokemon> => {
    const response = await axios.get(`${BASE_URL}/pokemon/${name}`);
    return response.data;
  },

  // Get pokemon by ID
  getPokemonById: async (id: number): Promise<Pokemon> => {
    const response = await axios.get(`${BASE_URL}/pokemon/${id}`);
    return response.data;
  },

  // Get all types
  getTypes: async () => {
    const response = await axios.get(`${BASE_URL}/type`);
    return response.data;
  },

  // Get pokemon by type
  getPokemonByType: async (type: string) => {
    const response = await axios.get(`${BASE_URL}/type/${type}`);
    return response.data;
  }
};
