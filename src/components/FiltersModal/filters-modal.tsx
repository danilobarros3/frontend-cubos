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

interface MovieFilterDto {
  page?: number;
  limit?: number;
  title?: string;
  genre?: string;
  year?: number;
  releaseDate?: string;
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

  const handleApply = () => {
    const filtersToApply = {
      ...filters,
      genre: selectedGenre || undefined,
    };
    onApplyFilters(filtersToApply);
    onOpenChange(false);
  };

  const handleReset = () => {
    const resetFilters = { page: 1, limit: 10 };
    setFilters(resetFilters);
    setSelectedGenre(undefined);
    onApplyFilters(resetFilters);
    onOpenChange(false);
  };

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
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
            <Label htmlFor="releaseDate">Data de Lançamento</Label>
            <Input
              id="releaseDate"
              type="date"
              value={filters.releaseDate || ""}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  releaseDate: e.target.value || undefined,
                })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="year">Ano (alternativo)</Label>
            <Input
              id="year"
              type="number"
              placeholder="Ex: 2023"
              value={filters.year || ""}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  year: e.target.value ? parseInt(e.target.value) : undefined,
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
