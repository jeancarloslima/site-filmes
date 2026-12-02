import axios from "axios";
import type { Movie, TMDBResponse } from "../types/types";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER_TOKEN}`,
  },
  params: {
    language: "pt-BR",
  },
});

export const getPopularMovies = async (): Promise<Movie[]> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>("/movie/popular", {
    params: {
      page: 1,
    },
  });
  
  return data.results;
};
