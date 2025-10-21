export const Genres = {
  ACTION: "ACTION",
  ADVENTURE: "ADVENTURE", 
  COMEDY: "COMEDY",
  DRAMA: "DRAMA",
  HORROR: "HORROR",
  SCIENCE_FICTION: "SCIENCE_FICTION"
} as const;

export const translateGenre = (genre: string): string => {
  const genreTranslations: Record<string, string> = {
    [Genres.ACTION]: "Ação",
    [Genres.ADVENTURE]: "Aventura", 
    [Genres.COMEDY]: "Comédia",
    [Genres.DRAMA]: "Drama",
    [Genres.HORROR]: "Terror",
    [Genres.SCIENCE_FICTION]: "Ficção científica"
  };
  
  return genreTranslations[genre] || genre;
};

export const AVAILABLE_GENRES = [
  Genres.ACTION,
  Genres.ADVENTURE,
  Genres.COMEDY,
  Genres.DRAMA,
  Genres.HORROR,
  Genres.SCIENCE_FICTION
];