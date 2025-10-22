import { Separator } from "@/components/ui/separator";
import HeaderCubosLogo from "@/assets/header-cubos.png";
import HeaderCubosLogoMobile from "@/assets/header-cubos-mobile.png";
import { useNavigate } from "react-router";
import { api } from "@/services/api";
import { toast } from "sonner";
import { useState } from "react";
export function Header() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const isAuthenticated = localStorage.getItem("token") !== null;

  const handleLogout = async () => {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/logout");
      localStorage.removeItem("token");
      navigate("/");
      toast.success(response.data.message || "Logout realizado com sucesso");
    } catch (error: any) {
      toast.error(error.response.data.message || "Erro ao fazer logout");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="relative z-10 flex items-center justify-between px-6 py-4 ">
        <div className="flex items-center gap-2">
          <div>
            <img
              src={HeaderCubosLogo}
              alt="Logomarca da Cubos Tecnologia"
              className="hidden md:block"
            />
            <img
              src={HeaderCubosLogoMobile}
              alt="Logomarca da Cubos Tecnologia"
              className="block md:hidden"
            />
          </div>
        </div>

        {isAuthenticated && (
          <div className="flex items-center gap-4">
            <button
              className="px-4 py-2 bg-purple-dark-900 text-white rounded hover:bg-purple-dark-800 transition-colors cursor-pointer"
              onClick={handleLogout}
              disabled={loading}
            >
              {loading ? "Saindo..." : "Logout"}
            </button>
          </div>
        )}
      </header>
      <Separator className="bg-mauve-dark-600" />
    </>
  );
}
