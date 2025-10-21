import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteMovieModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  movieTitle: string;
  isLoading?: boolean;
}

export function DeleteMovieModal({
  isOpen,
  onClose,
  onConfirm,
  movieTitle,
  isLoading = false,
}: DeleteMovieModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-purple-dark-900">
            Confirmar Exclusão
          </DialogTitle>
          <DialogDescription className="text-mauve-dark-900">
            Tem certeza que deseja excluir o filme{" "}
            <span className="font-semibold text-mauve-dark-1200">
              "{movieTitle}"
            </span>
            ? Esta ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-2 sm:gap-5">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="bg-mauve-dark-500 text-mauve-dark-1200 border-mauve-dark-600 hover:bg-mauve-dark-600 cursor-pointer"
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white cursor-pointer"
          >
            {isLoading ? "Excluindo..." : "Excluir"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
