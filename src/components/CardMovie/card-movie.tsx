import { useNavigate } from "react-router-dom";
import type { Movie } from "@/types/movie-types";
import { translateGenre } from "@/utils/translate-enums";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();
  
  const formatGenres = (genres: string[]) => {
    return genres
      .slice(0, 3)
      .map((genre) => translateGenre(genre))
      .join(", ");
  };

  const handleCardClick = () => {
    if (movie.id) {
      navigate(`/detalhe-filme/${movie.id}`);
    }
  };

  return (
    <div
      className="relative w-full aspect-235/355 rounded-[4px] overflow-hidden group cursor-pointer"
      style={{
        backgroundImage: `url(${movie.imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      onClick={handleCardClick}
    >
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="w-[120px] h-[120px] lg:w-[160px] lg:h-[160px] rounded-full bg-transparent backdrop-blur-xs border-4 lg:border-5 border-yellow-400" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="text-yellow-400 font-bold text-xl lg:text-3xl">
                {movie.vote.toLocaleString()}
              </span>
              <div className="text-white text-xs lg:text-sm font-normal">
                votos
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4 z-20">
        <h3 className="text-white font-bold text-xs lg:text-sm mb-1 leading-tight transform translate-y-5 group-hover:translate-y-0 transition-transform duration-300">
          {movie.title.toUpperCase()}
        </h3>
        <p className="text-white text-[10px] lg:text-xs opacity-0 group-hover:opacity-90 transition-opacity duration-300">
          {formatGenres(movie.genres)}
        </p>
      </div>

      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 z-10" />
    </div>
  );
}
