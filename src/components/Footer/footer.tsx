import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <>
      <Separator className="bg-mauve-dark-600" />
      <footer className="relative z-10 text-mauve-dark-1100 text-sm h-17 flex items-center justify-center">
        <p>
          2025 © Todos os direitos reservados a {" "}
          <span className="font-bold">Cubos Movies</span>
        </p>
      </footer>
    </>
  );
}
