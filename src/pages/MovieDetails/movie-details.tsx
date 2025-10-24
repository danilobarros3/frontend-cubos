import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/services/api";
import { translateGenre } from "@/utils/translate-enums";
import type { Movie, CreateMovieFormData } from "@/types/movie-types";
import {
  convertYouTubeUrlToEmbed,
  formatCurrency,
  formatDate,
} from "@/utils/masks";
import { DeleteMovieModal } from "@/components/DeleteMovieModal/delete-movie-modal";
import { CreateMovieDrawer } from "@/components/CreateMovieDrawer/create-movie-drawer";
import { toast } from "sonner";
import { durationOptions, languageOptions } from "@/utils/movie-options";
import { Loader2 } from "lucide-react";
export function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditDrawer, setShowEditDrawer] = useState(false);

  const getMovieDetails = async (movieId: string) => {
    try {
      setLoading(true);
      const response = await api.get(`api/movies/getMoviesById/${movieId}`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setMovie(response.data);
    } catch (err) {
      toast.error("Erro ao carregar detalhes do filme");
      navigate("/home");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getMovieDetails(id);
    }
  }, [id]);

  const handleDeleteMovie = async () => {
    if (!movie?.id) return;

    try {
      setDeleting(true);
      await api.delete(`api/movies/deleteMovie/${movie.id}`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success("Filme excluído com sucesso!");
      navigate("/home");
    } catch (err) {
      toast.error("Erro ao deletar filme");
    } finally {
      setShowDeleteModal(false);
      setDeleting(false);
    }
  };

  const handleEditMovie = async (movieData: CreateMovieFormData) => {
    if (!movie?.id) return;

    try {
      setEditing(true);
      const { imageFile, ...jsonData } = movieData;
      
      const response = await api.put(
        `api/movies/updateMovie/${movie.id}`,
        jsonData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
      if (imageFile) {
        const imageFormData = new FormData();
        imageFormData.append("image", imageFile);
        
        await api.patch(`/api/movies/updateImageByMovieId/${movie.id}`, imageFormData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success(response.data.message || "Filme atualizado com sucesso");
      setShowEditDrawer(false);
      getMovieDetails(movie.id.toString());
    } catch (err) {
      const errorMessage = (err as any).response.data.message;
      toast.error(errorMessage || "Erro ao atualizar filme");
    } finally {
      setEditing(false);
    }
  };

  if (loading || editing || deleting) {
    return (
      <div className="min-h-screen bg-mauve-dark-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-900" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-white text-xl">Filme não encontrado</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-mauve-dark-100 pb-16">
      <div
        className="hidden lg:block h-[603px] w-full bg-cover bg-center"
        style={{
          background: `linear-gradient(
            -45deg,
            rgba(18, 17, 19, 1) 0%,
            rgba(18, 17, 19, 0.46) 49%,
            rgba(18, 17, 19, 1) 100%
          ), url(${movie.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="mx-auto max-w-[1322px] px-8">
        <div className="relative lg:-mt-[600px] flex gap-4 lg:gap-8 flex-col lg:flex-row pt-8 lg:pt-0">
          <div className="lg:flex-col gap-4 items-center lg:items-start flex-row justify-center">
            <div className=" flex-col gap-1 hidden lg:flex">
              <h1 className="font-serrat text-[32px] text-mauve-dark-1200">
                {movie.title}
              </h1>
              <p className="font-serrat text-[16px] font-light text-mauve-dark-1200">
                Título original: {movie.title}
              </p>
            </div>
            <img
              src={movie.imageUrl}
              alt={movie.title}
              className="max-h-[542px] w-full lg:w-[374px] rounded-[4px] object-cover"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-center md:mt-25">
            <div className="flex w-full lg:w-[428px] flex-col gap-6">
              <div className="flex flex-col gap-1  lg:hidden">
                <h1 className="font-serrat text-[32px] text-mauve-dark-1200">
                  {movie.title}
                </h1>
                <p className="font-serrat text-[16px] font-light text-mauve-dark-1200">
                  Título original: {movie.title}
                </p>
              </div>
              <div className="lg:hidden justify-end gap-2 flex">
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="bg-purple-dark-a200 px-5 py-2.5 rounded-[2px] text-mauve-dark-1200 cursor-pointer w-full md:w-fit
                  "
                >
                  Deletar
                </button>
                <button
                  onClick={() => setShowEditDrawer(true)}
                  className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-5 py-2.5 rounded-[2px]  w-full md:w-fit"
                >
                  Editar
                </button>
              </div>

              <div className="rounded-[4px] bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[16px] ">
                  SINOPSE
                </span>
                <p className="max-h-[200px] overflow-auto text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {movie.synopsis}
                </p>
              </div>

              <div className="rounded-[4px] bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  GÊNEROS
                </span>
                <div className="flex gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-[2px] bg-purple-dark-a200 p-2 font-serrat text-[12px] font-normal text-mauve-dark-1200"
                    >
                      {translateGenre(genre)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="justify-end gap-2 absolute right-8 top-8 z-10 hidden lg:flex">
              <button
                onClick={() => setShowDeleteModal(true)}
                className="bg-purple-dark-a200 px-5 py-2.5 rounded-[2px] text-mauve-dark-1200 cursor-pointer w-full md:w-fit"
              >
                Deletar
              </button>
              <button
                onClick={() => setShowEditDrawer(true)}
                className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-5 py-2.5 rounded-[2px] cursor-pointer w-full md:w-fit"
              >
                Editar
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full">
              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  POPULARIDADE
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {movie.popularity.toLocaleString()}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  VOTOS
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {movie.vote.toLocaleString()}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  LANÇAMENTO
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {formatDate(movie.releaseDate)}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  DURAÇÃO
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {
                    durationOptions.find(
                      (option) => option.value === movie.duration.toString()
                    )?.label
                  }
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  SITUAÇÃO
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {new Date() >= new Date(movie.releaseDate)
                    ? "Lançado"
                    : "Em breve"}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  IDIOMA
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {
                    languageOptions.find(
                      (option) => option.value === movie.originalLanguage
                    )?.label
                  }
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm  flex-wrap">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  ORÇAMENTO
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {formatCurrency(movie.budget)}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  RECEITA
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {formatCurrency(movie.revenue)}
                </div>
              </div>

              <div className="rounded-lg bg-mauve-dark-300/60 p-4 backdrop-blur-sm">
                <span className="text-mauve-dark-1100 font-serrat font-semibold text-[12px] ">
                  LUCRO
                </span>
                <div className="text-mauve-dark-1100 font-serrat text-[16px] font-normal">
                  {formatCurrency(movie.revenue - movie.budget)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {movie.trailerUrl && (
          <div className="mb-8 sm:mb-12">
            <h2 className="text-white text-xl mt-14 sm:text-2xl font-semibold mb-4 sm:mb-6">
              Trailer
            </h2>
            <div className="w-full mx-auto aspect-video">
              <iframe
                src={convertYouTubeUrlToEmbed(movie.trailerUrl)}
                title={`Trailer - ${movie.title}`}
                className="w-full h-full rounded-md"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>

      <DeleteMovieModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteMovie}
        movieTitle={movie?.title || ""}
        isLoading={deleting}
      />

      <CreateMovieDrawer
        onCreateMovie={handleEditMovie}
        isOpen={showEditDrawer}
        onClose={() => setShowEditDrawer(false)}
        movie={movie}
        isEdit={true}
      />
    </div>
  );
}
