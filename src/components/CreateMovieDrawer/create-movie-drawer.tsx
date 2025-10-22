import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { Upload } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createMovieSchema,
  initialValuesCreateMovie,
} from "@/schemas/create-movie.schema";
import { GENRES } from "@/types/movie-types";
import { translateGenre } from "@/utils/translate-enums";
import { durationOptions, languageOptions } from "@/utils/movie-options";
import type { Movie } from "@/types/movie-types";
import { toast } from "sonner";

interface CreateMovieDrawerProps {
  onCreateMovie?: (formData: FormData) => void;
  isOpen?: boolean;
  onClose?: () => void;
  movie?: Movie;
  isEdit?: boolean;
}

export function CreateMovieDrawer({
  onCreateMovie,
  isOpen = false,
  onClose,
  movie,
  isEdit = false,
}: CreateMovieDrawerProps) {
  const [open, setOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (isEdit && movie) {
      const editValues = {
        title: movie.title,
        synopsis: movie.synopsis,
        imageFile: movie.imageUrl,
        trailerUrl: movie.trailerUrl || "",
        releaseDate: movie.releaseDate,
        duration: movie.duration,
        originalLanguage: movie.originalLanguage,
        budget: movie.budget,
        revenue: movie.revenue,
        popularity: movie.popularity,
        vote: movie.vote,
        genres: movie.genres || [],
      };
      createMovieFormFormik.setValues(editValues as any);
      setSelectedGenre(movie.genres?.[0] || "");
      setSelectedDuration(movie.duration.toString());
      setSelectedLanguage(movie.originalLanguage);
    }
  }, [isEdit, movie]);

  const createMovieFormFormik = useFormik({
    initialValues: initialValuesCreateMovie,
    validationSchema: createMovieSchema,
    onSubmit: async (values) => {
      if (!isEdit && !values.imageFile) {
        createMovieFormFormik.setFieldError(
          "imageFile",
          "Imagem é obrigatória"
        );
        return;
      }

      setIsUploading(true);

      try {
        const formData = new FormData();

        formData.append("title", values.title);
        formData.append("popularity", values.popularity.toString());
        formData.append(
          "duration",
          (selectedDuration
            ? parseInt(selectedDuration, 10)
            : values.duration
          ).toString()
        );
        formData.append("releaseDate", values.releaseDate);
        formData.append("synopsis", values.synopsis);
        formData.append("budget", values.budget.toString());
        formData.append(
          "originalLanguage",
          selectedLanguage || values.originalLanguage
        );
        formData.append("vote", values.vote.toString());
        formData.append("revenue", values.revenue.toString());
        formData.append(
          "genres",
          JSON.stringify(selectedGenre ? [selectedGenre] : [])
        );
        formData.append("trailerUrl", values.trailerUrl || "");

        if (values.imageFile) {
          formData.append("image", values.imageFile);
        }

        onCreateMovie?.(formData);
        createMovieFormFormik.resetForm();
        setSelectedGenre("");
        setSelectedDuration("");
        setSelectedLanguage("");
        setOpen(false);
        onClose?.();
      } catch (error) {
        toast.error("Erro ao criar filme");
        createMovieFormFormik.setFieldError(
          "imageFile",
          "Erro ao processar dados"
        );
      } finally {
        setIsUploading(false);
      }
    },
  });

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
    createMovieFormFormik.setFieldValue("genres", [genre]);
  };

  const handleDurationChange = (duration: string) => {
    setSelectedDuration(duration);
    createMovieFormFormik.setFieldValue("duration", parseInt(duration, 10));
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    createMovieFormFormik.setFieldValue("originalLanguage", language);
  };

  return (
    <Sheet
      open={isEdit ? isOpen : open}
      onOpenChange={isEdit ? onClose : setOpen}
    >
      {!isEdit && (
        <SheetTrigger asChild>
          <button className="bg-purple-dark-900 hover:bg-purple-dark-1000 text-white px-5 py-2.5 rounded-[2px] cursor-pointer w-full md:w-fit">
            Adicionar Filme
          </button>
        </SheetTrigger>
      )}
      <SheetContent className="w-full h-full sm:w-[540px] sm:h-auto overflow-y-auto">
        <SheetHeader className="space-y-3 sm:space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <SheetTitle className="text-xl sm:text-2xl text-white mb-2">
                {isEdit ? "Editar Filme" : "Adicionar Filme"}
              </SheetTitle>
              <SheetDescription className="text-gray-400 mt-2 text-sm sm:text-base">
                {isEdit
                  ? "Edite os detalhes do filme selecionado."
                  : "Adicione um novo filme à sua coleção. Preencha os detalhes do filme que você deseja incluir."}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <form
          onSubmit={createMovieFormFormik.handleSubmit}
          className="space-y-4 sm:space-y-6 mt-4 sm:mt-6"
        >
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-white">
                Título *
              </Label>
              <Input
                id="title"
                name="title"
                value={createMovieFormFormik.values.title}
                onChange={createMovieFormFormik.handleChange}
                onBlur={createMovieFormFormik.handleBlur}
                placeholder="Digite o título do filme"
                className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              />
              {createMovieFormFormik.touched.title &&
                createMovieFormFormik.errors.title && (
                  <span className="text-red-500 text-sm">
                    {createMovieFormFormik.errors.title}
                  </span>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="popularity" className="text-white">
                  Popularidade (0-10) *
                </Label>
                <Input
                  id="popularity"
                  name="popularity"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={createMovieFormFormik.values.popularity}
                  onChange={createMovieFormFormik.handleChange}
                  onBlur={createMovieFormFormik.handleBlur}
                  className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
                />
                {createMovieFormFormik.touched.popularity &&
                  createMovieFormFormik.errors.popularity && (
                    <span className="text-red-500 text-sm">
                      {createMovieFormFormik.errors.popularity}
                    </span>
                  )}
              </div>
              <div>
                <Label htmlFor="duration" className="text-white">
                  Duração *
                </Label>
                <Select
                  onValueChange={handleDurationChange}
                  value={selectedDuration}
                >
                  <SelectTrigger className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white">
                    <SelectValue placeholder="Selecione duração" />
                  </SelectTrigger>
                  <SelectContent className="bg-mauve-dark-500 border-mauve-dark-600">
                    {durationOptions?.map(
                      (option: { value: string; label: string }) => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className="text-white hover:bg-mauve-dark-600"
                        >
                          {option.label}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
                {createMovieFormFormik.touched.duration &&
                  createMovieFormFormik.errors.duration && (
                    <span className="text-red-500 text-sm">
                      {createMovieFormFormik.errors.duration}
                    </span>
                  )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="releaseDate" className="text-white">
                  Data de Lançamento *
                </Label>
                <Input
                  id="releaseDate"
                  name="releaseDate"
                  type="date"
                  value={createMovieFormFormik.values.releaseDate}
                  onChange={createMovieFormFormik.handleChange}
                  onBlur={createMovieFormFormik.handleBlur}
                  className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
                />
                {createMovieFormFormik.touched.releaseDate &&
                  createMovieFormFormik.errors.releaseDate && (
                    <span className="text-red-500 text-sm">
                      {createMovieFormFormik.errors.releaseDate}
                    </span>
                  )}
              </div>
              <div>
                <Label htmlFor="vote" className="text-white">
                  Avaliação (0-10) *
                </Label>
                <Input
                  id="vote"
                  name="vote"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={createMovieFormFormik.values.vote}
                  onChange={createMovieFormFormik.handleChange}
                  onBlur={createMovieFormFormik.handleBlur}
                  className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
                />
                {createMovieFormFormik.touched.vote &&
                  createMovieFormFormik.errors.vote && (
                    <span className="text-red-500 text-sm">
                      {createMovieFormFormik.errors.vote}
                    </span>
                  )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="budget" className="text-white">
                    Orçamento (USD) *
                  </Label>
                  <Input
                    id="budget"
                    name="budget"
                    type="number"
                    min="0"
                    value={createMovieFormFormik.values.budget}
                    onChange={createMovieFormFormik.handleChange}
                    onBlur={createMovieFormFormik.handleBlur}
                    className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
                  />
                  {createMovieFormFormik.touched.budget &&
                    createMovieFormFormik.errors.budget && (
                      <span className="text-red-500 text-sm">
                        {createMovieFormFormik.errors.budget}
                      </span>
                    )}
                </div>
                <div>
                  <Label htmlFor="revenue" className="text-white">
                    Receita (USD) *
                  </Label>
                  <Input
                    id="revenue"
                    name="revenue"
                    type="number"
                    min="0"
                    value={createMovieFormFormik.values.revenue}
                    onChange={createMovieFormFormik.handleChange}
                    onBlur={createMovieFormFormik.handleBlur}
                    className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
                  />
                  {createMovieFormFormik.touched.revenue &&
                    createMovieFormFormik.errors.revenue && (
                      <span className="text-red-500 text-sm">
                        {createMovieFormFormik.errors.revenue}
                      </span>
                    )}
                </div>
              </div>
            </div>
            <div className="w-full">
              <Label htmlFor="originalLanguage" className="text-white w-full">
                Idioma Original *
              </Label>
              <Select
                onValueChange={handleLanguageChange}
                value={selectedLanguage}
              >
                <SelectTrigger className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white w-full">
                  <SelectValue placeholder="Selecione um idioma" />
                </SelectTrigger>
                <SelectContent className="bg-mauve-dark-500 border-mauve-dark-600">
                  {languageOptions?.map(
                    (option: { value: string; label: string }) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-white hover:bg-mauve-dark-600"
                      >
                        {option.label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              {createMovieFormFormik.touched.originalLanguage &&
                createMovieFormFormik.errors.originalLanguage && (
                  <span className="text-red-500 text-sm">
                    {createMovieFormFormik.errors.originalLanguage}
                  </span>
                )}
            </div>

            <div>
              <Label htmlFor="imageFile" className="text-white">
                Imagem do Filme {!isEdit ? "*" : "(opcional)"}
              </Label>
              <div className="mt-2 relative">
                <Input
                  id="imageFile"
                  name="imageFile"
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0] || null;
                    createMovieFormFormik.setFieldValue("imageFile", file);
                  }}
                  onBlur={createMovieFormFormik.handleBlur}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="bg-mauve-dark-500 border border-mauve-dark-600 rounded-md p-4 flex items-center justify-center gap-3 hover:bg-mauve-dark-400 transition-colors cursor-pointer">
                  <Upload className="h-5 w-5 text-purple-dark-900" />
                  <span className="text-white font-medium">
                    {createMovieFormFormik.values.imageFile 
                      ? createMovieFormFormik.values.imageFile.name 
                      : "Escolher arquivo"}
                  </span>
                </div>
              </div>
              {createMovieFormFormik.touched.imageFile &&
                createMovieFormFormik.errors.imageFile && (
                  <span className="text-red-500 text-sm">
                    {createMovieFormFormik.errors.imageFile}
                  </span>
                )}
              {(createMovieFormFormik.values.imageFile || (isEdit && movie?.imageUrl)) && (
                <div className="mt-2">
                  <img
                    src={
                      createMovieFormFormik.values.imageFile && createMovieFormFormik.values.imageFile instanceof File
                        ? URL.createObjectURL(createMovieFormFormik.values.imageFile)
                        : movie?.imageUrl
                    }
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded border border-mauve-dark-600"
                  />
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="trailerUrl" className="text-white">
                URL do Trailer *
              </Label>
              <Input
                id="trailerUrl"
                name="trailerUrl"
                type="url"
                value={createMovieFormFormik.values.trailerUrl || ""}
                onChange={createMovieFormFormik.handleChange}
                onBlur={createMovieFormFormik.handleBlur}
                placeholder="https://youtube.com/trailer."
                className="mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              />
              {createMovieFormFormik.touched.trailerUrl &&
                createMovieFormFormik.errors.trailerUrl && (
                  <span className="text-red-500 text-sm">
                    {createMovieFormFormik.errors.trailerUrl}
                  </span>
                )}
            </div>
            <div>
              <Label htmlFor="synopsis" className="text-white">
                Sinopse *
              </Label>
              <Textarea
                id="synopsis"
                name="synopsis"
                value={createMovieFormFormik.values.synopsis}
                onChange={createMovieFormFormik.handleChange}
                onBlur={createMovieFormFormik.handleBlur}
                placeholder="Digite a sinopse do filme..."
                rows={3}
                className={`mt-2 bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900 ${
                  createMovieFormFormik.touched.synopsis &&
                  createMovieFormFormik.errors.synopsis
                    ? "border-red-500"
                    : ""
                }`}
              />
              {createMovieFormFormik.touched.synopsis &&
                createMovieFormFormik.errors.synopsis && (
                  <span className="text-red-500 text-sm">
                    {createMovieFormFormik.errors.synopsis}
                  </span>
                )}
            </div>

            <div className="space-y-4">
              <div className="w-full">
                <Label className="text-white">Gênero *</Label>
                <div className="space-y-3 mt-2">
                  <Select
                    onValueChange={handleGenreChange}
                    value={selectedGenre}
                  >
                    <SelectTrigger className="bg-mauve-dark-500 border-mauve-dark-600 text-white w-full">
                      <SelectValue placeholder="Selecione um gênero" />
                    </SelectTrigger>
                    <SelectContent className="bg-mauve-dark-500 border-mauve-dark-600">
                      {GENRES.map((genre) => (
                        <SelectItem
                          key={genre}
                          value={genre}
                          className="text-white hover:bg-mauve-dark-600"
                        >
                          {translateGenre(genre)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {createMovieFormFormik.touched.genres &&
                    createMovieFormFormik.errors.genres && (
                      <span className="text-red-500 text-sm">
                        {createMovieFormFormik.errors.genres}
                      </span>
                    )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-6">
            <Button
              type="button"
              variant="outline"
              className="flex-1 bg-mauve-dark-500 border-mauve-dark-600 text-white hover:bg-mauve-dark-600 py-2.5"
              onClick={() => (isEdit ? onClose?.() : setOpen(false))}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isUploading}
              className="flex-1 bg-purple-dark-900 hover:bg-purple-dark-1000 text-white py-2.5 disabled:opacity-50"
            >
              {isUploading
                ? "Enviando..."
                : isEdit
                ? "Salvar Alterações"
                : "Adicionar filme"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
