import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GENRES } from "@/types/movie-types";
import { translateGenre } from "@/utils/translate-enums";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { durationOptions, languageOptions } from "@/utils/movie-options";

interface MovieFilterDto {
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

interface FiltersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApplyFilters: (filters: MovieFilterDto) => void;
  initialFilters: MovieFilterDto;
}

export function FiltersModal({
  open,
  onOpenChange,
  onApplyFilters,
  initialFilters,
}: FiltersModalProps) {
  const [filters, setFilters] = useState<MovieFilterDto>(initialFilters);
  const [selectedGenre, setSelectedGenre] = useState<string | undefined>(
    filters.genre
  );
  const [selectedDuration, setSelectedDuration] = useState<number | undefined>(
    filters.duration
  );
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(
    filters.originalLanguage
  );

  const handleApply = () => {
    const filtersToApply = {
      ...filters,
      genre: selectedGenre || undefined,
      duration: selectedDuration || undefined,
      originalLanguage: selectedLanguage || undefined,
    };
    onApplyFilters(filtersToApply);
    onOpenChange(false);
  };

  const handleReset = () => {
    const resetFilters = { page: 1, pageSize: 10 };
    setFilters(resetFilters);
    setSelectedGenre(undefined);
    setSelectedDuration(undefined);
    setSelectedLanguage(undefined);
    onApplyFilters(resetFilters);
    onOpenChange(false);
  };

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
  };

  const handleDurationChange = (duration: string) => {
    setSelectedDuration(duration ? parseInt(duration, 10) : undefined);
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button className="bg-purple-dark-a200 px-5 py-2.5 rounded-[2px] text-mauve-dark-1200 cursor-pointer w-full md:w-fit">
          Filtros
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filtros de Filmes</DialogTitle>
          <DialogDescription>
            Selecione os filtros desejados para encontrar filmes específicos.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="genre">Gênero</Label>
            <Select
              onValueChange={handleGenreChange}
              value={selectedGenre || ""}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um gênero" />
              </SelectTrigger>
              <SelectContent>
                {GENRES.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {translateGenre(genre)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="duration">Duração</Label>
            <Select
              onValueChange={handleDurationChange}
              value={selectedDuration?.toString() || ""}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma duração" />
              </SelectTrigger>
              <SelectContent>
                {durationOptions?.map((option: { value: string; label: string }) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="originalLanguage">Idioma Original</Label>
            <Select
              onValueChange={handleLanguageChange}
              value={selectedLanguage || ""}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um idioma" />
              </SelectTrigger>
              <SelectContent>
                {languageOptions?.map((option: { value: string; label: string }) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="vote">Avaliação (0-10)</Label>
            <Input
              id="vote"
              type="number"
              min="0"
              max="10"
              step="0.1"
              placeholder="Ex: 7.5"
              value={filters.vote || ""}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  vote: e.target.value ? parseFloat(e.target.value) : undefined,
                })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="releaseDate">Data de Lançamento</Label>
            <Input
              id="releaseDate"
              type="date"
              value={filters.releaseDate || ""}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  releaseDate: e.target.value || undefined,
                })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="startDate">Data de Início</Label>
            <Input
              id="startDate"
              type="date"
              value={filters.startDate || ""}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  startDate: e.target.value || undefined,
                })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="endDate">Data de Fim</Label>
            <Input
              id="endDate"
              type="date"
              value={filters.endDate || ""}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  endDate: e.target.value || undefined,
                })
              }
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleReset}>
            Limpar
          </Button>
          <Button onClick={handleApply}>Aplicar Filtros</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
