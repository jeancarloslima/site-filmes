import axios from 'axios';

export const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER_TOKEN}`,
  },
});

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
}

interface TMDBResponse<T> {
  page: number;
  results: T[];
}

export const getPopularMovies = async (): Promise<Movie[]> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>('/movie/popular', {
    params: {
      language: 'pt-BR',
      page: 1,
    },
  });
  return data.results;
};
