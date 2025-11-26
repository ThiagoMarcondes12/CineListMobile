import axios from 'axios';

const TMDB_API_KEY = 'df48d600b5bc8d9fb7e92e7acdb6de75'; // Chave da API do TMDB fornecida pelo usuário
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: 'pt-BR', // Ou a língua de sua preferência
  },
});

export default tmdbApi;