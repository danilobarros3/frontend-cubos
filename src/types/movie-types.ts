import { AVAILABLE_GENRES } from "@/utils/translate-enums";

export interface User {
  id: string;
  name: string;
}

export interface Movie {
  id?: string;
  title: string;
  popularity: number;
  duration: number;
  releaseDate: string;
  synopsis: string;
  imageUrl: string;
  budget: number;
  originalLanguage: string;
  vote: number;
  revenue: number;
  genres: string[];
  trailerUrl?: string | null;
  userId?: string;
  createdAt?: string;
  updatedAt?: string;
  user?: User;
}

export interface CreateMovieFormData {
  title: string;
  popularity: number;
  duration: number;
  releaseDate: string;
  synopsis: string;
  imageFile: File | null;
  budget: number;
  originalLanguage: string;
  vote: number;
  revenue: number;
  genres: string[];
  trailerUrl?: string;
}

export interface CreateMovieApiData {
  title: string;
  popularity: number;
  duration: number;
  releaseDate: string;
  synopsis: string;
  imageUrl: string;
  budget: number;
  originalLanguage: string;
  vote: number;
  revenue: number;
  genres: string[];
  trailerUrl?: string;
}

export const GENRES = AVAILABLE_GENRES;

export type Genre = typeof GENRES[number];
