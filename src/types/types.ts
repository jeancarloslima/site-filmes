export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
}