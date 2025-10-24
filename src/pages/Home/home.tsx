import { BackgroundWrapper } from "@/components/BackgroundWrapper/background-wrapper";
import { Input } from "@/components/ui/input";
import { Loader2, Search } from "lucide-react";
import { CreateMovieDrawer } from "@/components/CreateMovieDrawer/create-movie-drawer";
import type { Movie, CreateMovieFormData } from "@/types/movie-types";
import { api } from "@/services/api";
import { toast } from "sonner";
import { MovieCard } from "@/components/CardMovie/card-movie";
import { Pagination } from "@/components/Pagination/pagination";
import { FiltersModal } from "@/components/FiltersModal/filters-modal";
import { useState, useEffect } from "react";

interface IMovieFilter {
  page?: number;
  pageSize?: number;
  title?: string;
  genre?: string;
  originalLanguage?: string;
  vote?: number;
  releaseDate?: string;
  duration?: number;
  startDate?: string;
  endDate?: string;
}

interface MoviesResponse {
  movies: Movie[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export function Home() {
  const [searchTitle, setSearchTitle] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [paginationData, setPaginationData] = useState({
    totalPages: 0,
    currentPage: 1,
    totalItems: 0,
  });
  const [filters, setFilters] = useState<IMovieFilter>({
    page: 1,
    pageSize: 10,
  });
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const getAllMovies = async (currentFilters: IMovieFilter) => {
    try {
      setIsFetching(true);
      setIsLoading(true);
      const cleanFilters = Object.fromEntries(
        Object.entries(currentFilters).filter(
          ([_, value]) => value !== undefined && value !== ""
        )
      );

      const response = await api.get<MoviesResponse>("/api/movies/getMovies", {
        params: cleanFilters,
      });
      await new Promise(resolve => setTimeout(resolve, 1000));
      const responseData = response.data;
      if (responseData && responseData.movies) {
        setMovies(responseData.movies);
        setPaginationData({
          totalPages: responseData.totalPages || 0,
          currentPage: responseData.currentPage || 1,
          totalItems: responseData.total || 0,
        });
      } else {
        setMovies([]);
        setPaginationData({ totalPages: 0, currentPage: 1, totalItems: 0 });
      }
    } catch (error: any) {
      console.error("Erro ao buscar filmes:", error);
      toast.error("Erro ao carregar filmes");
      setMovies([]);
      setPaginationData({ totalPages: 0, currentPage: 1, totalItems: 0 });
    } finally {
      setIsFetching(false);
      setIsLoading(false);
    }
  };

  const handleCreateMovie = async (movieData: CreateMovieFormData) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      
      formData.append("title", movieData.title);
      formData.append("popularity", movieData.popularity.toString());
      formData.append("duration", movieData.duration.toString());
      formData.append("releaseDate", movieData.releaseDate);
      formData.append("synopsis", movieData.synopsis);
      formData.append("budget", movieData.budget.toString());
      formData.append("originalLanguage", movieData.originalLanguage);
      formData.append("vote", movieData.vote.toString());
      formData.append("revenue", movieData.revenue.toString());
      formData.append("genres", JSON.stringify(movieData.genres));
      formData.append("trailerUrl", movieData.trailerUrl || "");
      
      if (movieData.imageFile) {
        formData.append("image", movieData.imageFile);
      }
      
      const response = await api.post("/api/movies/createMovie", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success(response.data.message || "Filme adicionado com sucesso");
      getAllMovies({ page: 1, pageSize: 10 });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erro ao adicionar filme";
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllMovies(filters);
  }, [filters]);

  const handleApplyFilters = (newFilters: IMovieFilter) => {
    setIsFetching(true);
    try {
    const updatedFilters = {
      ...newFilters,
      page: 1,
      pageSize: 10,
      title: searchTitle,
    };

    setFilters(updatedFilters);
    setPage(1);
    } catch (error) {
      console.error("Erro ao aplicar filtros:", error);
      toast.error("Erro ao aplicar filtros");
    } finally {
      setIsFetching(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    try {
    const newFilters = {
      ...filters,
      page: 1,
      pageSize: 10,
      title: searchTitle,
    };

    setFilters(newFilters);
    setPage(1);
    } catch (error) {
      console.error("Erro ao pesquisar filmes:", error);
      toast.error("Erro ao pesquisar filmes");
    } finally {
      setIsSearching(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setFilters((prev) => ({ ...prev, page: newPage }));
  };

  if (isLoading || isFetching || isSearching) {
    return (
      <div className="min-h-screen bg-mauve-dark-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-900" />
      </div>
    );
  }

  return (
    <BackgroundWrapper className="items-start justify-center">
      <div className="flex-1 flex flex-col gap-6 lg:gap-8 p-4 lg:p-6 max-w-[1322px] mx-auto">
        <div className="flex items-center justify-end gap-2.5 md:flex-row flex-col">
          <div className="flex max-w-[640px] relative justify-end items-center w-full">
            <form
              onSubmit={handleSearch}
              className="relative w-full max-w-[600px]"
            >
              <Input
                placeholder="Pesquise por filmes"
                className="w-full px-4 py-2.5 border-mauve-dark-600 border-2 rounded-md"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />
            </form>
            <Search
              fill="#B5B2BC"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              onClick={handleSearch}
            />
          </div>
          <div className="flex gap-3 w-full md:w-fit">
            <FiltersModal
              open={isFiltersModalOpen}
              onOpenChange={setIsFiltersModalOpen}
              onApplyFilters={handleApplyFilters}
              initialFilters={filters}
            />
            <CreateMovieDrawer onCreateMovie={handleCreateMovie} />
          </div>
        </div>

        {!movies || movies.length === 0 ? (
          <div className="text-center flex justify-center items-center">
            <p className="text-mauve-dark-1100 text-2xl font-bold">
              Nenhum filme encontrado.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 bg-[#EBEAF8]/8 backdrop-blur-sm p-4 lg:p-6 rounded">
              {movies &&
                movies.map((movie: Movie) => (
                  <div key={movie.id} className="w-full">
                    <MovieCard movie={movie} />
                  </div>
                ))}
            </div>

            <Pagination
              currentPage={page}
              totalPages={paginationData.totalPages || 0}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </BackgroundWrapper>
  );
}
